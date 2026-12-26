/* =========================================================
   Aurora Explorer — Interactive quiz
   ========================================================= */
(function () {
  "use strict";

  const i18n = window.AURORA_I18N;
  const t = i18n.t;
  const questions = window.AURORA_DATA.quiz;
  const ranks = window.AURORA_DATA.ranks;
  const letters = ["A", "B", "C", "D"];

  const intro = document.getElementById("quiz-intro");
  const active = document.getElementById("quiz-active");
  const results = document.getElementById("quiz-results");
  const counter = document.getElementById("quiz-counter");
  const scoreEl = document.getElementById("quiz-score");
  const progressWrap = document.getElementById("quiz-progress-wrap");
  const progressBar = document.getElementById("quiz-progress-bar");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedback = document.getElementById("quiz-feedback");
  const feedbackTitle = document.getElementById("quiz-feedback-title");
  const feedbackText = document.getElementById("quiz-feedback-text");
  const hint = document.getElementById("quiz-hint");
  const nextBtn = document.getElementById("quiz-next");

  let index = 0;
  let score = 0;
  let answers = [];
  let locked = false;
  let currentChoice = null;

  function qCopy(i) {
    const prefix = "quiz.q" + (i + 1);
    return {
      q: t(prefix + ".q"),
      options: letters.map((_, j) => t(prefix + ".o" + j)),
      e: t(prefix + ".e")
    };
  }

  function paintFeedback() {
    const q = questions[index];
    const correct = currentChoice === q.answer;
    scoreEl.textContent = t("quiz.score", { score });
    feedbackTitle.textContent = correct
      ? t("quiz.correct")
      : t("quiz.wrong", { letter: letters[q.answer] });
    feedbackText.textContent = qCopy(index).e;
    feedback.classList.toggle("is-wrong", !correct);
    feedback.hidden = false;
    nextBtn.textContent = t(index === questions.length - 1 ? "quiz.seeResults" : "quiz.next");
    nextBtn.hidden = false;
    hint.textContent = "";
  }

  function renderQuestion() {
    const q = qCopy(index);
    locked = currentChoice !== null;
    counter.textContent = t("quiz.counter", { current: index + 1, total: questions.length });
    scoreEl.textContent = t("quiz.score", { score });
    progressBar.style.width = ((index / questions.length) * 100) + "%";
    progressWrap.setAttribute("aria-valuenow", String(index));
    questionEl.textContent = q.q;
    optionsEl.innerHTML = "";
    feedback.hidden = true;
    feedback.classList.remove("is-wrong");
    nextBtn.hidden = true;
    hint.textContent = t("quiz.chooseHint");

    const answer = questions[index].answer;
    q.options.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      if (locked) {
        btn.disabled = true;
        if (i === answer) btn.classList.add("is-correct");
        else if (i === currentChoice) btn.classList.add("is-wrong");
      }
      const badge = document.createElement("span");
      badge.className = "opt-letter";
      badge.textContent = letters[i];
      const label = document.createElement("span");
      label.textContent = text;
      btn.append(badge, label);
      btn.addEventListener("click", () => choose(i));
      optionsEl.appendChild(btn);
    });

    if (locked) paintFeedback();
  }

  function choose(choice) {
    if (locked) return;
    locked = true;
    currentChoice = choice;
    const q = questions[index];
    const correct = choice === q.answer;
    if (correct) score++;
    answers.push({ index, choice, correct });

    Array.from(optionsEl.children).forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("is-correct");
      else if (i === choice) btn.classList.add("is-wrong");
    });

    paintFeedback();
    nextBtn.focus();
  }

  function showResults() {
    active.hidden = true;
    results.hidden = false;
    progressBar.style.width = "100%";
    progressWrap.setAttribute("aria-valuenow", String(questions.length));

    const percent = Math.round((score / questions.length) * 100);
    const rank = ranks.find((r) => score >= r.min) || ranks[ranks.length - 1];
    document.getElementById("result-badge").textContent = t("quiz.ranks." + rank.key + ".title");
    document.getElementById("result-score").textContent = String(score);
    document.getElementById("result-out-of").textContent = t("quiz.scoreOutOf", { total: questions.length });
    document.getElementById("result-percent").textContent = t("quiz.percent", { percent });
    document.getElementById("result-message").textContent = t("quiz.ranks." + rank.key + ".message");

    const list = document.getElementById("result-review-list");
    list.innerHTML = "";
    answers.forEach((a) => {
      const li = document.createElement("li");
      const mark = document.createElement("span");
      mark.className = "review-mark " + (a.correct ? "ok" : "no");
      mark.textContent = a.correct ? "\u2713" : "\u2717";
      const text = document.createElement("span");
      text.className = "review-q";
      const strong = document.createElement("strong");
      strong.textContent = qCopy(a.index).q;
      const em = document.createElement("em");
      em.textContent = t("quiz.reviewYour", {
        letter: letters[a.choice],
        verdict: t(a.correct ? "quiz.verdictCorrect" : "quiz.verdictWrong")
      });
      text.append(strong, em);
      li.append(mark, text);
      list.appendChild(li);
    });
    document.getElementById("quiz-restart").focus();
    document.dispatchEvent(new CustomEvent("aurora:progress", {
      detail: { type: "quiz-complete", score, total: questions.length }
    }));
  }

  function startQuiz() {
    index = 0;
    score = 0;
    answers = [];
    currentChoice = null;
    intro.hidden = true;
    results.hidden = true;
    active.hidden = false;
    renderQuestion();
  }

  document.getElementById("quiz-start").addEventListener("click", startQuiz);
  document.getElementById("quiz-restart").addEventListener("click", startQuiz);
  nextBtn.addEventListener("click", () => {
    if (index < questions.length - 1) {
      index++;
      currentChoice = null;
      renderQuestion();
      questionEl.focus?.();
    } else {
      showResults();
    }
  });

  i18n.onChange(() => {
    if (!active.hidden) renderQuestion();
    if (!results.hidden) showResults();
  });
})();
