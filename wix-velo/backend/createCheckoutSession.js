// ─── Wix Velo Backend: createCheckoutSession ───
// This is the code that needs to be on your Wix site's backend (http-functions.js or a separate module).
// It handles the `two_weeks_free` promoType by adding trial_period_days: 14 to the Stripe subscription.
//
// IMPORTANT: Copy the relevant `two_weeks_free` handling into your existing createCheckoutSession
// function on the live Wix site at https://www.marmaroph.com/_functions/createCheckoutSession

import { ok, serverError } from 'wix-http-functions';
import { getSecret } from 'wix-secrets-backend';

export async function post_createCheckoutSession(request) {
  try {
    const body = await request.body.json();
    const stripeSecretKey = await getSecret("STRIPE_SECRET_KEY");

    const {
      memberId, email, ritual, ritualName,
      addProduct, anchorObject, anchorPrice,
      shipName, birthDate, clientCountry, whatsappNumber,
      isGift, giftEmail, giftName, giftMessage,
      collectionName, customText,
      promoCode, promoType, promoDiscountPercent
    } = body;

    // Build line items
    const lineItems = [];

    // Subscription line item (the ritual)
    lineItems.push({
      price_data: {
        currency: 'usd',
        product_data: {
          name: ritualName || 'Marmaroph Wellness Ritual',
          metadata: { ritual, memberId }
        },
        unit_amount: 2900, // $29.00
        recurring: { interval: 'month' }
      },
      quantity: 1
    });

    // Add anchor product if selected
    if (addProduct && anchorObject && anchorPrice > 0) {
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: anchorObject,
            metadata: { collectionName, customText }
          },
          unit_amount: Math.round(anchorPrice * 100)
        },
        quantity: 1
      });
    }

    // Build subscription_data
    const subscriptionData = {
      metadata: {
        memberId,
        ritual,
        ritualName: ritualName || '',
        promoCode: promoCode || '',
        promoType: promoType || ''
      }
    };

    // ═══ HANDLE PROMO TYPES ═══
    const sessionParams = {
      mode: 'subscription',
      customer_email: email,
      line_items: lineItems,
      subscription_data: subscriptionData,
      success_url: `https://app.marmaroph.com/welcome.html?email=${encodeURIComponent(email || '')}&ritual=${encodeURIComponent(ritual || '')}`,
      cancel_url: `https://app.marmaroph.com/checkout.html?memberId=${memberId}`,
      metadata: { memberId, ritual, shipName, birthDate, clientCountry, whatsappNumber },
      // Always save a card, even when the first invoice is $0 (free month / trial),
      // so a free member can become a paying one when the free period ends.
      payment_method_collection: 'always'
    };

    if (promoType === 'first_month_free') {
      // Founding Sister (code FOUNDINGSISTER): 100% off the first invoice only,
      // max 100 redemptions, set on the Stripe coupon itself.
      sessionParams.discounts = [{ coupon: promoCode }];

    } else if (promoType === 'referral') {
      // Invited by a Sister: the code is a Stripe promotion code (SISTERINVITE coupon, first month free).
      // The webhook reads metadata.referralCode and gives the inviter a free month (backend/sisters.js).
      const pc = await fetch('https://api.stripe.com/v1/promotion_codes?limit=1&code=' + encodeURIComponent(promoCode), {
        headers: { 'Authorization': `Bearer ${stripeSecretKey}` }
      }).then(r => r.json());
      const promo = pc.data && pc.data[0];
      if (!promo || !promo.active) return serverError({ body: { error: 'This Sister code is not valid.' } });
      sessionParams.discounts = [{ promotion_code: promo.id }];
      sessionParams.metadata.referralCode = promoCode;

    } else if (promoType === 'two_weeks_free') {
      // ══════════════════════════════════════════════════
      // FREE 2-WEEK TRIAL: No coupon needed, just trial days
      // The customer gets 14 days free, then billing starts
      // ══════════════════════════════════════════════════
      sessionParams.subscription_data.trial_period_days = 14;

    } else if (promoType === 'forever_free') {
      // Founding member: 100% off forever
      // Apply the coupon to the subscription
      sessionParams.discounts = [{ coupon: promoCode }];

    } else if (promoCode && promoDiscountPercent > 0) {
      // Other promo codes with discount
      sessionParams.discounts = [{ coupon: promoCode }];
    }

    // Gift handling
    if (isGift) {
      sessionParams.metadata.isGift = 'true';
      sessionParams.metadata.giftEmail = giftEmail || '';
      sessionParams.metadata.giftName = giftName || '';
      sessionParams.metadata.giftMessage = giftMessage || '';
    }

    // Create Stripe checkout session
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: buildFormBody(sessionParams)
    });

    const session = await response.json();

    if (session.error) {
      return serverError({ body: { error: session.error.message } });
    }

    return ok({ body: { sessionId: session.id, url: session.url } });

  } catch (err) {
    return serverError({ body: { error: err.message } });
  }
}

// Helper: Convert nested object to Stripe's form-encoded format
function buildFormBody(obj, prefix = '') {
  const parts = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}[${key}]` : key;
    if (value === null || value === undefined) continue;
    if (Array.isArray(value)) {
      value.forEach((item, i) => {
        if (typeof item === 'object') {
          parts.push(buildFormBody(item, `${fullKey}[${i}]`));
        } else {
          parts.push(`${encodeURIComponent(`${fullKey}[${i}]`)}=${encodeURIComponent(item)}`);
        }
      });
    } else if (typeof value === 'object') {
      parts.push(buildFormBody(value, fullKey));
    } else {
      parts.push(`${encodeURIComponent(fullKey)}=${encodeURIComponent(value)}`);
    }
  }
  return parts.filter(Boolean).join('&');
}
