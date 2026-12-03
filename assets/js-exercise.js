/* In-browser JavaScript exercise component.
   Usage:
     JsExercise.mount(element, {
       starter: "function foo() {...}",   // code shown in the editor
       exports: ["foo"],                   // names the learner's code must define
       tests: [{ name, run(api, log) }],   // run returns true or a failure message string; may be async
       demo(api, log) {},                  // optional: prints a transcript before the tests
       success: "html shown when all tests pass"
     })
   log(text, cls) prints a line; cls is one of 'chat' | 'pass' | 'fail'. */
window.JsExercise = {
  mount(root, cfg) {
    root.classList.add('exercise');
    root.innerHTML = `<textarea spellcheck="false"></textarea>
      <div class="bar"><button class="run">Run ▸</button><button class="secondary reset">Reset code</button>
      <span class="muted" style="font-family:var(--sans);font-size:13px">Ctrl/⌘ + Enter runs it too</span></div>
      <div class="out"></div>`;
    const ta = root.querySelector('textarea'), out = root.querySelector('.out');
    const key = 'jsx:' + location.pathname + ':' + (root.id || '');
    ta.value = localStorage.getItem(key) || cfg.starter;
    ta.addEventListener('input', () => localStorage.setItem(key, ta.value));
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('  ', s, ta.selectionEnd, 'end'); }
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) run();
    });
    root.querySelector('.reset').onclick = () => { ta.value = cfg.starter; localStorage.removeItem(key); out.innerHTML = ''; };
    const log = (text, cls = '') => {
      const span = document.createElement('span');
      if (cls) span.className = cls;
      span.textContent = text + '\n';
      out.appendChild(span);
    };
    async function run() {
      out.innerHTML = '';
      let api;
      try {
        api = new Function(`${ta.value}\nreturn { ${cfg.exports.map(n => `${n}: typeof ${n} !== 'undefined' ? ${n} : undefined`).join(', ')} };`)();
      } catch (e) { log('Your code has a syntax error: ' + e.message, 'fail'); return; }
      try { if (cfg.demo) await cfg.demo(api, log); } catch (e) { log('Error while running: ' + e.message, 'fail'); }
      log('');
      let allPass = true;
      for (const t of cfg.tests) {
        let res;
        try { res = await t.run(api, log); } catch (e) { res = 'threw an error: ' + e.message; }
        if (res === true) log('✓ ' + t.name, 'pass');
        else { allPass = false; log('✗ ' + t.name + '\n    ' + res, 'fail'); }
      }
      if (allPass && cfg.success) { const d = document.createElement('span'); d.className = 'done'; d.innerHTML = cfg.success; out.appendChild(d); }
    }
    root.querySelector('.run').onclick = run;
  },
};
