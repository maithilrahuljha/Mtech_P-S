/* EMC5103 learning hub — quiz rendering, scoring, answer key and reinforcement. */
(function () {
  "use strict";

  const data = window.LEARNING_DATA;
  if (!data || !Array.isArray(data.site)) {
    document.addEventListener("DOMContentLoaded", function () {
      const list = document.getElementById("questionList");
      if (list) list.innerHTML = "<p class='form-message'>Question bank could not be loaded.</p>";
    });
    return;
  }

  const sections = data.theorySections;
  const questions = data.site;
  const total = questions.length;
  const STORAGE_KEY = "emc5103-quiz-answers-v1";
  const state = { answers: new Map(), submitted: false, filter: "all" };

  const $ = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  function optionLetter(q, index) {
    if (q.type === "tf") return index === 0 ? "T" : "F";
    return String.fromCharCode(65 + index);
  }

  function sectionFor(number) {
    return sections.find((s) => s.number === number) || { id: "t1", title: "Theory", number };
  }

  function saveAnswers() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(state.answers)));
    } catch (_) { /* storage may be unavailable; the quiz still works */ }
  }

  function restoreAnswers() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch (_) { saved = {}; }
    Object.keys(saved).forEach((key) => {
      const qid = Number(key);
      const value = Number(saved[key]);
      const q = questions.find((item) => item.id === qid);
      if (!q || !Number.isInteger(value) || value < 0 || value >= q.options.length) return;
      state.answers.set(qid, value);
      const input = document.querySelector('input[name="q-' + qid + '"][value="' + value + '"]');
      if (input) input.checked = true;
    });
  }

  function renderNavigator() {
    const nav = $("quizNavigator");
    nav.innerHTML = questions.map((q) =>
      '<button type="button" class="nav-dot" data-target="' + q.id + '" aria-label="Go to question ' + q.id + '">' + q.id + "</button>"
    ).join("");
    nav.addEventListener("click", (event) => {
      const button = event.target.closest(".nav-dot");
      if (!button) return;
      document.querySelectorAll(".nav-dot.current").forEach((el) => el.classList.remove("current"));
      button.classList.add("current");
      const card = $("q-" + button.dataset.target);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  function renderQuiz() {
    const list = $("questionList");
    list.innerHTML = questions.map((q) => {
      const sec = sectionFor(q.section);
      const options = q.options.map((option, index) =>
        '<label class="option-label">' +
          '<input type="radio" name="q-' + q.id + '" value="' + index + '" aria-label="Question ' + q.id + ' option ' + optionLetter(q, index) + '">' +
          '<span class="option-letter">' + optionLetter(q, index) + ".</span>" +
          "<span>" + escapeHtml(option) + "</span>" +
        "</label>"
      ).join("");
      return '<article class="question-card" id="q-' + q.id + '" data-qid="' + q.id + '">' +
        '<div class="question-meta">' +
          '<span class="q-number">Q' + q.id + "</span>" +
          '<span class="q-type">' + (q.type === "tf" ? "True / False" : "MCQ") + "</span>" +
          '<span class="q-source">Theory §' + q.section + " · " + escapeHtml(sec.title) + " · " + escapeHtml(q.source) + "</span>" +
        "</div>" +
        '<p class="question-prompt">' + escapeHtml(q.prompt) + "</p>" +
        '<div class="options" role="radiogroup" aria-label="Answers for question ' + q.id + '">' + options + "</div>" +
      "</article>";
    }).join("");

    list.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.addEventListener("change", (event) => {
        const qid = Number(event.target.name.replace("q-", ""));
        state.answers.set(qid, Number(event.target.value));
        saveAnswers();
        updateProgress();
        const message = $("quizMessage");
        message.textContent = "";
        message.className = "form-message";
      });
    });
  }

  function updateProgress() {
    const answered = state.answers.size;
    $("answeredCount").textContent = answered + " / " + total;
    $("quizProgress").style.width = (answered / total * 100).toFixed(1) + "%";
    document.querySelectorAll(".nav-dot").forEach((button) => {
      button.classList.toggle("answered", state.answers.has(Number(button.dataset.target)));
    });
  }

  function scoreAttempt() {
    let score = 0;
    const bySection = new Map();
    questions.forEach((q) => {
      const selected = state.answers.get(q.id);
      const correct = selected === q.answer;
      if (correct) score += 1;
      const entry = bySection.get(q.section) || { correct: 0, count: 0 };
      entry.count += 1;
      if (correct) entry.correct += 1;
      bySection.set(q.section, entry);
    });
    return { score, bySection };
  }

  function renderScore(result) {
    const percent = Math.round(result.score / total * 100);
    const wrong = total - result.score;
    const verdict = percent >= 85 ? "Strong exam readiness" : percent >= 65 ? "Good base — close the gaps below" : "Revisit theory before the exam";
    $("scoreCard").innerHTML =
      '<div class="score-ring" id="scoreRing" style="--score:' + percent + '">' +
        '<div class="score-ring-inner"><strong>' + result.score + "/" + total + "</strong><span>Score</span></div>" +
      "</div>" +
      '<div class="score-copy">' +
        '<div class="section-index">Evaluation & reinforcement</div>' +
        "<h3>" + verdict + "</h3>" +
        "<p>You scored " + percent + "%. The answer key is below. Every incorrect answer includes a short cue that links back to the exact theory section.</p>" +
        '<div class="score-badges">' +
          '<span class="score-badge good">' + result.score + " correct</span>" +
          '<span class="score-badge ' + (wrong ? "warn" : "good") + '">' + wrong + " incorrect</span>" +
          '<span class="score-badge">10 theory sections</span>' +
          '<span class="score-badge">Exam-level mix</span>' +
        "</div>" +
      "</div>";
  }

  function renderBreakdown(result) {
    $("sectionBreakdown").innerHTML = sections.map((sec) => {
      const entry = result.bySection.get(sec.number) || { correct: 0, count: 0 };
      const pct = entry.count ? Math.round(entry.correct / entry.count * 100) : 0;
      return '<div class="breakdown-card">' +
        '<h4>§' + sec.number + " · " + escapeHtml(sec.title) + "</h4>" +
        "<p>" + entry.correct + " / " + entry.count + " correct · " + pct + "%</p>" +
        '<div class="mini-track"><span style="width:' + pct + '%"></span></div>' +
      "</div>";
    }).join("");
  }

  function renderAnswerKey() {
    $("answerKey").innerHTML = questions.map((q) =>
      '<div class="key-cell"><small>Q' + q.id + "</small><strong>" + optionLetter(q, q.answer) + "</strong></div>"
    ).join("");
  }

  function renderReviewCards() {
    $("reviewList").innerHTML = questions.map((q) => {
      const selected = state.answers.get(q.id);
      const correct = selected === q.answer;
      const sec = sectionFor(q.section);
      const yourAnswer = selected === undefined
        ? "No answer"
        : optionLetter(q, selected) + ". " + q.options[selected];
      const keyAnswer = optionLetter(q, q.answer) + ". " + q.options[q.answer];
      const reinforcement = correct ? "" :
        '<div class="reinforce"><strong>Reinforcement:</strong> ' + escapeHtml(q.reinforce) +
        ' <a href="#' + sec.id + '">Open Theory §' + q.section + "</a></div>";
      return '<article class="review-card ' + (correct ? "" : "wrong") + '" data-correct="' + correct + '">' +
        '<div class="review-head"><strong>Q' + q.id + " · Theory §" + q.section + "</strong>" +
          '<span class="result-tag ' + (correct ? "correct" : "wrong") + '">' + (correct ? "Correct" : "Incorrect") + "</span></div>" +
        '<p class="review-prompt">' + escapeHtml(q.prompt) + "</p>" +
        '<p class="review-line"><strong>Your answer:</strong> ' + escapeHtml(yourAnswer) + "</p>" +
        '<p class="review-line"><strong>Answer key:</strong> ' + escapeHtml(keyAnswer) + "</p>" +
        '<p class="review-line"><strong>Why:</strong> ' + escapeHtml(q.explain) + "</p>" +
        reinforcement +
      "</article>";
    }).join("");
    applyFilter();
  }

  function applyFilter() {
    document.querySelectorAll(".filter-btn").forEach((button) => {
      button.classList.toggle("active", button.dataset.filter === state.filter);
    });
    document.querySelectorAll(".review-card").forEach((card) => {
      const show = state.filter === "all" || card.dataset.correct === "false";
      card.hidden = !show;
    });
  }

  function showEvaluation() {
    const result = scoreAttempt();
    state.filter = "all";
    renderScore(result);
    renderBreakdown(result);
    renderAnswerKey();
    renderReviewCards();
    $("evaluation").hidden = false;
    $("quizMessage").textContent = "Submitted — your score, answer key and reinforcement are ready below.";
    $("quizMessage").className = "form-message success";
    window.setTimeout(() => $("evaluation").scrollIntoView({ behavior: "smooth", block: "start" }), 40);
  }

  function clearAnswers() {
    state.answers.clear();
    state.submitted = false;
    state.filter = "all";
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
    $("quizForm").reset();
    $("evaluation").hidden = true;
    updateProgress();
    const message = $("quizMessage");
    message.textContent = "Answers cleared. You can start a fresh attempt.";
    message.className = "form-message success";
  }

  function setupImageFallbacks() {
    document.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", function () {
        if (img.dataset.fallbackUsed === "true") {
          img.classList.add("image-failed");
          img.alt = "Illustration unavailable";
          return;
        }
        img.dataset.fallbackUsed = "true";
        img.src = img.dataset.fallback;
      });
    });
  }

  function setupScrollEffects() {
    const reading = $("readingProgress");
    const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
    const theoryLinks = Array.from(document.querySelectorAll(".theory-nav a"));
    const tracked = ["theory", "quiz", "evaluation", "downloads", "sources"]
      .map((id) => $(id)).filter(Boolean);
    function update() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      reading.style.width = (max > 0 ? doc.scrollTop / max * 100 : 0) + "%";
      let current = "theory";
      tracked.forEach((section) => {
        if (!section.hidden && section.getBoundingClientRect().top <= 150) current = section.id;
      });
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + current));
      let currentTheory = "t1";
      sections.forEach((sec) => {
        const el = $(sec.id);
        if (el && el.getBoundingClientRect().top <= 170) currentTheory = sec.id;
      });
      theoryLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + currentTheory));
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderQuiz();
    renderNavigator();
    restoreAnswers();
    updateProgress();
    setupImageFallbacks();
    setupScrollEffects();

    $("quizForm").addEventListener("submit", function (event) {
      event.preventDefault();
      if (state.answers.size < total) {
        const first = questions.find((q) => !state.answers.has(q.id));
        const message = $("quizMessage");
        message.textContent = "Please answer all 50 questions. First unanswered: Q" + (first ? first.id : "?") + ".";
        message.className = "form-message";
        if (first) {
          const card = $("q-" + first.id);
          card.classList.remove("unanswered-flash");
          void card.offsetWidth;
          card.classList.add("unanswered-flash");
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }
      state.submitted = true;
      showEvaluation();
    });

    $("clearQuiz").addEventListener("click", function () {
      clearAnswers();
      $("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    $("retryQuiz").addEventListener("click", function () {
      clearAnswers();
      $("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.querySelectorAll(".filter-btn").forEach((button) => {
      button.addEventListener("click", function () {
        state.filter = button.dataset.filter;
        applyFilter();
      });
    });
  });
})();
