/* Marmaroph · quiz answers
   One place for every quiz: the "Other" answer with a line to write in, the notice she sees, and saving.
   Answers go to the QuizAnswers database without her name, email, account or exact time.
   She can turn it off, and words that sound like danger are never sent: she gets support information instead.
   The couples' quizzes in Sacred Connection are private between two people and do not use this. */
(function () {
  var API = 'https://www.marmaroph.com/_functions', es = window.MM_LANG === 'es';
  var T = es ? { o: 'Otra', d: 'Cuéntanos cuál', p: 'Escríbelo con tus palabras…', n: 'Guardamos tus respuestas sin tu nombre, para entender qué necesitan las mujeres. Si escribes, no incluyas nombres.', off: 'No guardar las mías', no: 'No guardaremos tus respuestas.', on: 'Guardarlas',
      c1: 'Lo que escribiste importa, y mereces apoyo de verdad.', c2: 'Si estás en peligro o podrías hacerte daño, llama ahora al número de emergencias de tu país. En', c3: 'puedes encontrar con quién hablar. Si puedes, cuéntaselo hoy a alguien de confianza.' }
    : { o: 'Other', d: 'Tell us what', p: 'Write it in your own words…', n: 'We save your answers without your name, to understand what women need. If you write something, please leave names out.', off: 'Don’t save mine', no: 'We won’t save your answers.', on: 'Save them',
      c1: 'What you wrote matters, and you deserve real support with it.', c2: 'If you are in danger or might hurt yourself, call your local emergency number now. At', c3: 'you can find people to talk to in your country. If you can, tell someone you trust today.' };
  var CARE = /suicid|kill(ing)? myself|end (my life|it all)|don['’]?t want to (live|be here|exist)|better off (dead|without me)|hurt(ing)? myself|self.?harm|(hits|beats|hurts|threatens) me|afraid of (him|my husband|my partner)|matarme|quitarme la vida|no quiero vivir|me (pega|golpea|amenaza)|hacerme daño/i;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  var st = document.createElement('style');
  st.textContent = '.mmq-ta{display:block;width:100%;box-sizing:border-box;min-height:84px;margin-top:10px;padding:12px 14px;border-radius:14px;border:1.5px solid rgba(140,130,160,.55);background:rgba(140,130,160,.1);color:inherit;font:400 16px/1.5 Montserrat,sans-serif;resize:vertical}.mmq-ta:focus{outline:none;border-color:#c9965f}.mmq-ta::placeholder{color:inherit;opacity:.55}' +
    '.mmq-note{font:400 12px/1.6 Montserrat,sans-serif;color:inherit;opacity:.8;text-align:center;margin:16px auto 0;max-width:420px}.mmq-note button{background:none;border:0;padding:8px 4px;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}' +
    '.mmq-care{font:400 13.5px/1.7 Montserrat,sans-serif;color:inherit;text-align:left;margin:16px 0;padding:14px 16px;border-radius:16px;border:1.5px solid #c9965f;background:rgba(201,150,95,.12)}.mmq-care b{font-weight:600}.mmq-care a{color:inherit}';
  document.head.appendChild(st);
  function noteHTML() { var off = get('mm_quiz_nosave') === '1'; return (off ? T.no : T.n) + ' <button type="button">' + (off ? T.on : T.off) + '</button>'; }
  window.MMQ = {
    other: T.o, tell: T.d, hint: T.p,
    textarea: function (id, v) { var t = document.createElement('textarea'); t.className = 'mmq-ta'; t.id = id; t.maxLength = 300; t.placeholder = T.p; t.setAttribute('aria-label', T.d); t.value = v || ''; return t; },
    /* the notice, with her choice */
    note: function (el) { if (!el || el.querySelector('.mmq-note')) return; var p = document.createElement('p'); p.className = 'mmq-note';
      (function draw() { p.innerHTML = noteHTML(); p.querySelector('button').onclick = function (e) { e.stopPropagation(); set('mm_quiz_nosave', get('mm_quiz_nosave') === '1' ? null : '1'); draw(); }; })(); el.appendChild(p); },
    care: function (t) { return CARE.test(String(t || '')); },
    careHTML: function () { return '<div class="mmq-care"><b>' + T.c1 + '</b><br>' + T.c2 + ' <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a> ' + T.c3 + '</div>'; },
    /* items: [{k:'q1', q:'question', c:['code'], a:['answer she saw'], o:'her own words'}] */
    send: function (quiz, items, result) {
      if (get('mm_quiz_nosave') === '1' || MMQ.care(items.map(function (i) { return i.o || ''; }).join('\n'))) return Promise.resolve(false);
      var again = !!get('mmq_' + quiz); set('mmq_' + quiz, '1');
      return fetch(API + '/quizAnswers', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ quiz: quiz, lang: es ? 'es' : 'en', again: again, result: result || '', items: items }) }).then(function (r) { return r.ok; }).catch(function () { return false; });
    }
  };
})();
