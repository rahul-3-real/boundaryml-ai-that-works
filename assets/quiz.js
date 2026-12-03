/* Quiz component.
   Usage: Quiz.mount(element, [{ q, options: [..], answer: index, explain }])
   Gives immediate feedback per question and a running score. */
window.Quiz = {
  mount(root, questions) {
    let answered = 0, correct = 0;
    const score = document.createElement('p');
    score.className = 'quiz-score';
    const update = () => { score.textContent = `${correct} / ${answered} correct · ${questions.length - answered} left`; };
    questions.forEach((item, qi) => {
      const box = document.createElement('div');
      box.className = 'quiz-q';
      box.innerHTML = `<p class="q">${qi + 1}. ${item.q}</p><div class="opts"></div><div class="explain"></div>`;
      const opts = box.querySelector('.opts');
      item.options.forEach((text, oi) => {
        const b = document.createElement('button');
        b.textContent = text;
        b.onclick = () => {
          answered++;
          const ok = oi === item.answer;
          if (ok) correct++;
          b.classList.add(ok ? 'correct' : 'wrong');
          opts.children[item.answer].classList.add('correct');
          [...opts.children].forEach(x => (x.disabled = true));
          box.classList.add('answered');
          box.querySelector('.explain').innerHTML = (ok ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> ') + item.explain;
          update();
        };
        opts.appendChild(b);
      });
      root.appendChild(box);
    });
    root.appendChild(score);
    update();
  },
};
