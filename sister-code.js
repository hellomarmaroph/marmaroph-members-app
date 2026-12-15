/* A member's Ritual Sister invite code, made from her subscription email.
   The same formula runs on the Wix backend (backend/sisters.js), where each code is a Stripe promotion code. */
function mmSisterCode(email){
  var s = String(email || '').trim().toLowerCase(); if (!s) return '';
  var h = 0x811c9dc5;
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return 'MARMA-' + ('000000' + h.toString(36).toUpperCase()).slice(-6);
}
