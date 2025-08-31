document.addEventListener("DOMContentLoaded", () => {

  const BANK = {
    java: [
      { q: "Which is NOT a Java feature?", o: ["Object-Oriented", "Use of pointers", "Robust", "Portable"], a: 1, hint: "Java doesn't expose raw pointers." },
      { q: "Java was originally developed by?", o: ["Microsoft", "Sun Microsystems", "IBM", "Oracle"], a: 1 },
      { q: "Keyword to inherit a class:", o: ["implement", "extends", "inherits", "super"], a: 1 },
      { q: "Package auto-imported by default:", o: ["java.util", "java.io", "java.lang", "java.net"], a: 2 },
      { q: "JVM stands for:", o: ["Java Visual Machine", "Java Virtual Machine", "Java Verified Module", "Java Value Machine"], a: 1 },
      { q: "Which is NOT a primitive type?", o: ["int", "float", "char", "String"], a: 3 },
      { q: "Default value of int:", o: ["0", "null", "undefined", "1"], a: 0 },
      { q: "Stops the loop:", o: ["stop", "exit", "break", "return"], a: 2 },
      { q: "Base class of all classes:", o: ["Main", "Object", "Root", "Core"], a: 1 },
      { q: "Entry point method:", o: ["start()", "run()", "init()", "main()"], a: 3 },
      { q: "String in Java is:", o: ["Mutable", "Immutable", "Primitive", "Pointer"], a: 1 },
      { q: "Which collection allows duplicates?", o: ["Set", "List", "Map", "None"], a: 1 },
      { q: "Checked exception example:", o: ["NullPointerException", "IOException", "ArithmeticException", "ArrayIndexOutOfBoundsException"], a: 1 },
      { q: "Block that always executes:", o: ["try", "catch", "finally", "throw"], a: 2 },
      { q: "Keyword to prevent inheritance:", o: ["static", "const", "final", "sealed"], a: 2 }
    ],
    dsa: [
      { q: "Which DS uses FIFO?", o: ["Stack", "Queue", "Tree", "Graph"], a: 1 },
      { q: "Which DS uses LIFO?", o: ["Queue", "Stack", "Array", "List"], a: 1 },
      { q: "Binary search works on:", o: ["Sorted array", "Unsorted array", "Graph", "Random"], a: 0 },
      { q: "Worst case of quicksort:", o: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], a: 2 },
      { q: "Merge sort complexity (avg):", o: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], a: 1 },
      { q: "Recursion uses which DS:", o: ["Queue", "Stack", "Heap", "Tree"], a: 1 },
      { q: "BFS uses:", o: ["Stack", "Queue", "Deque", "Recursion"], a: 1 },
      { q: "DFS primarily uses:", o: ["Queue", "Stack", "Heap", "Priority Queue"], a: 1 },
      { q: "Which is NOT sorting algo:", o: ["Merge", "Bubble", "Dijkstra", "Heap"], a: 2 },
      { q: "Which is non-linear DS:", o: ["Array", "Linked List", "Stack", "Tree"], a: 3 },
      { q: "Inorder of BST gives:", o: ["Reverse", "Random", "Sorted", "Level"], a: 2 },
      { q: "Heap mainly implements:", o: ["Queue", "Stack", "Priority Queue", "Deque"], a: 2 },
      { q: "Best for sparse graphs:", o: ["Adjacency matrix", "Adjacency list", "Incidence matrix", "None"], a: 1 },
      { q: "Hash table average search:", o: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], a: 0 },
      { q: "Prefix to Postfix uses:", o: ["Queue", "Stack", "Array", "Tree"], a: 1 }
    ],
    web: [
      { q: "HTML stands for:", o: ["HyperText Markup Language", "HighText Machine Language", "Hyperlinks and Text Markup Language", "None"], a: 0 },
      { q: "CSS is used for:", o: ["Structure", "Style", "Database", "Logic"], a: 1 },
      { q: "JS is primarily:", o: ["Scripting", "Styling", "DB", "Markup"], a: 0 },
      { q: "Semantic element:", o: ["<div>", "<section>", "<span>", "<b>"], a: 1 },
      { q: "Idempotent HTTP method:", o: ["POST", "PATCH", "GET", "CONNECT"], a: 2 },
      { q: "Store data permanently (browser):", o: ["sessionStorage", "localStorage", "Cookie(session)", "Cache"], a: 1 },
      { q: "Flex direction property:", o: ["flex-direction", "justify-content", "align-items", "order"], a: 0 },
      { q: "React is a:", o: ["Library", "Framework", "Language", "Runtime"], a: 0 },
      { q: "Node.js uses:", o: ["SpiderMonkey", "Java VM", "V8", "Chakra"], a: 2 },
      { q: "Secure protocol:", o: ["HTTP", "HTTPS", "FTP", "SMTP"], a: 1 },
      { q: "Background image property:", o: ["background-img", "bg", "background-image", "image"], a: 2 },
      { q: "Bootstrap is a:", o: ["JS Library", "CSS Framework", "DB", "API"], a: 1 },
      { q: "Not a DB:", o: ["MySQL", "MongoDB", "PHP", "PostgreSQL"], a: 2 },
      { q: "Video tag:", o: ["<movie>", "<media>", "<video>", "<vid>"], a: 2 },
      { q: "Default HTTP port:", o: ["21", "25", "80", "443"], a: 2 }
    ]
  };

  /* =========================
     Utilities
     ========================= */
  async function sha256(str) {
    try {
      const enc = new TextEncoder().encode(str);
      const buf = await crypto.subtle.digest("SHA-256", enc);
      const arr = Array.from(new Uint8Array(buf));
      return arr.map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) {
      // fallback: base64 (less secure) if crypto.subtle not available
      return btoa(str);
    }
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function formatTimeSec(s) {
    const mm = Math.floor(s / 60).toString().padStart(2, "0");
    const ss = (s % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  }

  /* =========================
     State
     ========================= */
  let selectedCategory = null;
  const difficultySelect = document.getElementById("difficulty");
  const modeSelect = document.getElementById("mode"); // optional
  let difficulty = difficultySelect ? difficultySelect.value : "medium";
  let quizMode = modeSelect ? modeSelect.value : "classic";
  let order = [];
  let idx = 0;
  let score = 0;
  let timerId = null;
  const DEFAULT_QUESTION_TIME = 30;
  let QUESTION_TIME = DEFAULT_QUESTION_TIME;
  let timeLeft = QUESTION_TIME;
  let qStartTime = null;
  let currentUser = null; // username string or null
  let answers = []; // { selected: index|null, time: seconds, correct: bool, qIndex }
  let lifelineState = { fiftyUsed: false, skipUsed: false, hintUsed: false };
  let streak = 0;
  let lives = 3;

  /* =========================
     LocalStorage helpers (users, profiles, leaderboard)
     ========================= */
  function getUsers() { return JSON.parse(localStorage.getItem("qa_users") || "{}"); }
  function saveUsers(obj) { localStorage.setItem("qa_users", JSON.stringify(obj)); }

  function getProfiles() { return JSON.parse(localStorage.getItem("qa_profiles") || "{}"); }
  function saveProfiles(obj) { localStorage.setItem("qa_profiles", JSON.stringify(obj)); }

  function getLeaderboard() { return JSON.parse(localStorage.getItem("qa_leaderboard") || "[]"); }
  function saveLeaderboard(list) { localStorage.setItem("qa_leaderboard", JSON.stringify(list)); }

  /* =========================
     DOM Refs (defensive)
     ========================= */
  const modalLogin = document.getElementById("login-modal");
  const btnOpenLogin = document.getElementById("btn-open-login");
  const loginClose = document.getElementById("login-close");
  const tabLogin = document.getElementById("tab-login");
  const tabSignup = document.getElementById("tab-signup");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  const leaderboardModal = document.getElementById("leaderboard-modal");
  const btnOpenLeaderboard = document.getElementById("btn-open-leaderboard");
  const leaderboardClose = document.getElementById("leaderboard-close");
  const leaderboardList = document.getElementById("leaderboard-list");
  const lbRefresh = document.getElementById("leaderboard-refresh");

  const catCards = Array.from(document.querySelectorAll(".category-card") || []);
  const btnStart = document.getElementById("btn-start");
  const catSection = document.getElementById("category-section");
  const quizSection = document.getElementById("quiz-section");
  const reviewSection = document.getElementById("review-section");
  const resultSection = document.getElementById("result-section");

  const btnBack = document.getElementById("btn-back");
  const progressBar = document.getElementById("progress-bar");
  const qCount = document.getElementById("q-count");
  const timeTakenEl = document.getElementById("time-taken");
  const timerEl = document.getElementById("timer");
  const qCategoryEl = document.getElementById("q-category");
  const qEl = document.getElementById("question");
  const optionsWrap = document.getElementById("options");

  const btnNext = document.getElementById("btn-next");
  const btnReview = document.getElementById("btn-review");
  const btnSubmit = document.getElementById("btn-submit");

  const reviewList = document.getElementById("review-list");
  const btnCloseReview = document.getElementById("btn-close-review");

  const scoreText = document.getElementById("score-text");
  const percentText = document.getElementById("percent-text");
  const remarkText = document.getElementById("remark-text");
  const badgesWrap = document.getElementById("badges");
  const detailedReport = document.getElementById("detailed-report");

  const btnRestart = document.getElementById("btn-restart");
  const btnHome = document.getElementById("btn-home");
  const btnSaveScore = document.getElementById("btn-save-score");
  const btnDownloadReport = document.getElementById("btn-download-report");

  const lifeline5050 = document.getElementById("lifeline-5050");
  const lifelineSkip = document.getElementById("lifeline-skip");
  const lifelineHint = document.getElementById("lifeline-hint");

  const themeToggle = document.getElementById("theme-toggle");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas && confettiCanvas.getContext ? confettiCanvas.getContext("2d") : null;

  const profileModal = document.getElementById("profile-modal");
  const navProfile = document.getElementById("nav-profile");
  const profileClose = document.getElementById("profile-close");
  const profileUsername = document.getElementById("profile-username");
  const profileBio = document.getElementById("profile-bio");
  const profileXP = document.getElementById("profile-xp");
  const profileLevel = document.getElementById("profile-level");
  const profileAvatar = document.getElementById("profile-avatar");
  const profileBadges = document.getElementById("profile-badges");
  const profileHistory = document.getElementById("profile-history");

  const livesDisplay = document.getElementById("lives-display");
  const chartPieEl = document.getElementById("chart-pie");
  const chartBarEl = document.getElementById("chart-bar");
  const chartLineEl = document.getElementById("chart-line");

  function ensureProfile(username) {
    if (!username) return;
    const profiles = getProfiles();
    if (!profiles[username]) {
      profiles[username] = {
        username,
        bio: "Aspiring coder",
        avatar: `https://i.pravatar.cc/100?u=${encodeURIComponent(username)}`,
        xp: 0,
        level: 1,
        badges: [],
        history: [] // {date, category, percent, correct, total, time}
      };
      saveProfiles(profiles);
    }
  }
  function getProfile(username) { const p = getProfiles()[username]; return p || null; }
  function setProfile(username, data) {
    const profiles = getProfiles();
    profiles[username] = { ...(profiles[username] || {}), ...data };
    saveProfiles(profiles);
  }

  function applyXPToUser(username, xpAmount) {
    if (!username) return;
    ensureProfile(username);
    const p = getProfile(username);
    p.xp = (p.xp || 0) + xpAmount;
    // level up while xp >= need
    while (p.xp >= p.level * 100) {
      p.xp -= p.level * 100;
      p.level = (p.level || 1) + 1;
      // toast or alert
      try { toast(`Level up! ${p.username} → Level ${p.level}`); } catch (e) { }
      // unlock badge
      if (!p.badges.includes(`Level ${p.level}`)) p.badges.push(`Level ${p.level}`);
    }
    setProfile(username, p);
  }

  function unlockBadgeFor(username, badge) {
    if (!username) return;
    ensureProfile(username);
    const p = getProfile(username);
    p.badges = p.badges || [];
    if (!p.badges.includes(badge)) {
      p.badges.push(badge);
      setProfile(username, p);
      try { toast(`Badge earned: ${badge}`); } catch (e) { }
    }
  }

  /* small toast helper (non-blocking) */
  function toast(msg) {
    // If you have a UI toast system, use it. Fallback to small DOM toast.
    const container = document.getElementById("toast-container") || (() => {
      const c = document.createElement("div");
      c.id = "toast-container";
      c.style.position = "fixed";
      c.style.right = "12px";
      c.style.bottom = "18px";
      c.style.zIndex = 9999;
      document.body.appendChild(c);
      return c;
    })();
    const d = document.createElement("div");
    d.textContent = msg;
    d.style.background = "rgba(0,0,0,0.75)";
    d.style.color = "#fff";
    d.style.padding = "8px 12px";
    d.style.marginTop = "8px";
    d.style.borderRadius = "8px";
    d.style.boxShadow = "0 8px 24px rgba(0,0,0,0.35)";
    container.appendChild(d);
    setTimeout(() => d.remove(), 3500);
  }
  async function handleLoginSubmit(e) {
    e.preventDefault();
    const username = (document.getElementById("login-username") || {}).value?.trim();
    const password = (document.getElementById("login-password") || {}).value || "";
    if (!username || !password) { alert("Enter username & password"); return; }
    const users = getUsers();
    const record = users[username];

    // legacy plain string
    if (typeof record === "string") {
      if (record === password) {
        // migrate to hash
        const h = await sha256(password);
        users[username] = { hash: h };
        saveUsers(users);
        setLoggedIn(username);
        closeLoginModal();
        return;
      } else {
        alert("Invalid credentials.");
        return;
      }
    }

    if (record && record.hash) {
      const h = await sha256(password);
      if (h === record.hash) {
        setLoggedIn(username);
        closeLoginModal();
        return;
      } else {
        alert("Invalid credentials.");
        return;
      }
    }
    alert("User not found.");
  }

  async function handleSignupSubmit(e) {
    e.preventDefault();
    const username = (document.getElementById("signup-username") || {}).value?.trim();
    const password = (document.getElementById("signup-password") || {}).value || "";
    if (!username || !password) { alert("Enter username & password"); return; }
    const users = getUsers();
    if (users[username]) { alert("Username already exists."); return; }
    const hash = await sha256(password);
    users[username] = { hash };
    saveUsers(users);
    ensureProfile(username);
    alert("Account created. Please login.");
    showLoginTab();
  }

  function setLoggedIn(username) {
    currentUser = username;
    // persist logged in username
    try { localStorage.setItem("qa_logged_in_user", username); } catch (e) { }
    ensureProfile(username);
    const ua = document.getElementById("user-area");
    if (ua) {
      ua.innerHTML = `<div class="kv">Hi, <strong>${username}</strong></div> <button id="logout-btn" class="ghost-btn">Logout</button>`;
      const logoutBtn = document.getElementById("logout-btn");
      logoutBtn.addEventListener("click", () => {
        currentUser = null;
        try { localStorage.removeItem("qa_logged_in_user"); } catch (e) { }
        ua.innerHTML = `<button id="btn-open-login" class="ghost-btn">Login / Signup</button>`;
        const newBtn = document.getElementById("btn-open-login");
        if (newBtn) newBtn.addEventListener("click", openLoginModal);
      });
    }
    // sync profile UI if open
    if (profileModal && !profileModal.classList.contains("hidden")) syncProfileUI();
  }

  function openLoginModal() {
    if (modalLogin) modalLogin.classList.remove("hidden");
    showLoginTab();
  }
  function closeLoginModal() { if (modalLogin) modalLogin.classList.add("hidden"); }
  function showLoginTab() { if (tabLogin) tabLogin.classList.add("active"); if (tabSignup) tabSignup.classList.remove("active"); if (loginForm) loginForm.classList.remove("hidden"); if (signupForm) signupForm.classList.add("hidden"); }
  function showSignupTab() { if (tabSignup) tabSignup.classList.add("active"); if (tabLogin) tabLogin.classList.remove("active"); if (signupForm) signupForm.classList.remove("hidden"); if (loginForm) loginForm.classList.add("hidden"); }

  if (tabLogin) tabLogin.addEventListener("click", showLoginTab);
  if (tabSignup) tabSignup.addEventListener("click", showSignupTab);
  if (btnOpenLogin) btnOpenLogin.addEventListener("click", openLoginModal);
  if (loginClose) loginClose.addEventListener("click", closeLoginModal);
  if (loginForm) loginForm.addEventListener("submit", handleLoginSubmit);
  if (signupForm) signupForm.addEventListener("submit", handleSignupSubmit);

  /* =========================
     Leaderboard UI
     ========================= */
  function renderLeaderboard() {
    if (!leaderboardList) return;
    const list = getLeaderboard();
    leaderboardList.innerHTML = "";
    if (list.length === 0) { leaderboardList.innerHTML = "<li>No entries yet</li>"; return; }
    list.slice(0, 50).forEach((entry, i) => {
      const li = document.createElement("li");
      li.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center">
        <div><strong>${entry.name}</strong><br><small style="opacity:.7">${entry.category.toUpperCase()}</small></div>
        <div style="text-align:right">${entry.scorePercent}% • ${entry.score}/${entry.total}<br><small style="opacity:.6">${new Date(entry.date).toLocaleString()}</small></div>
      </div>`;
      // decorate top 3
      if (i === 0) li.style.boxShadow = "0 8px 28px rgba(255,215,0,0.18)";
      if (i === 1) li.style.boxShadow = "0 8px 28px rgba(192,192,192,0.12)";
      if (i === 2) li.style.boxShadow = "0 8px 28px rgba(205,127,50,0.12)";
      leaderboardList.appendChild(li);
    });
  }

  if (btnOpenLeaderboard) btnOpenLeaderboard.addEventListener("click", () => { if (leaderboardModal) leaderboardModal.classList.remove("hidden"); renderLeaderboard(); });
  if (leaderboardClose) leaderboardClose.addEventListener("click", () => { if (leaderboardModal) leaderboardModal.classList.add("hidden"); });
  if (lbRefresh) lbRefresh.addEventListener("click", renderLeaderboard);
  catCards.forEach(card => {
    card.addEventListener("click", () => {
      catCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      selectedCategory = card.dataset.category;
      if (btnStart) btnStart.disabled = false;
    });
  });

  if (btnStart) btnStart.addEventListener("click", startQuizFlow);
  function startQuizFlow() {
    if (!selectedCategory) { alert("Choose a category"); return; }
    difficulty = difficultySelect ? difficultySelect.value : "medium";
    quizMode = modeSelect ? modeSelect.value : "classic";

    // set QUESTION_TIME by difficulty (example)
    if (difficulty === "easy") QUESTION_TIME = 30;
    else if (difficulty === "medium") QUESTION_TIME = 20;
    else QUESTION_TIME = 12;

    // mode: timed may reduce per-question time further
    if (quizMode === "timed") {
      QUESTION_TIME = Math.max(8, Math.floor(QUESTION_TIME * 0.6));
    }

    // prepare ordering and state
    const total = BANK[selectedCategory].length;
    order = shuffle([...Array(total).keys()]);
    idx = 0; score = 0; answers = [];
    lifelineState = { fiftyUsed: false, skipUsed: false, hintUsed: false };
    streak = 0; lives = (quizMode === "survival") ? 3 : 999;
    // update UI
    if (catSection) catSection.classList.add("hidden");
    if (quizSection) quizSection.classList.remove("hidden");
    // show/hide lives display
    if (livesDisplay) {
      if (quizMode === "survival") { livesDisplay.classList.remove("hidden"); livesDisplay.textContent = `❤️ ${lives}`; }
      else livesDisplay.classList.add("hidden");
    }
    renderQuestion();
  }

  /* =========================
     Render Question
     ========================= */
  let answeredThis = false;
  function renderQuestion() {
    stopTimer();
    answeredThis = false;

    if (!selectedCategory) return;
    const total = BANK[selectedCategory].length;
    if (idx < 0) idx = 0;
    if (idx >= total) { finishQuiz(); return; }
    const qIndex = order[idx];
    const data = BANK[selectedCategory][qIndex];

    if (qCount) qCount.textContent = `Question ${idx + 1} of ${total}`;
    if (timeTakenEl) timeTakenEl.textContent = `00:00`;
    if (qCategoryEl) qCategoryEl.textContent = `Category: ${selectedCategory.toUpperCase()} • Difficulty: ${difficulty}`;
    if (qEl) qEl.textContent = data.q;

    // build options array with original index and shuffle
    const opts = data.o.map((txt, i) => ({ txt, orig: i }));
    const shuffled = shuffle(opts);
    if (optionsWrap) optionsWrap.innerHTML = "";
    shuffled.forEach(o => {
      if (!optionsWrap) return;
      const btn = document.createElement("button");
      btn.className = "option";
      btn.type = "button";
      btn.textContent = o.txt;
      btn.dataset.orig = o.orig;
      btn.addEventListener("click", () => selectOption(btn, parseInt(btn.dataset.orig, 10)));
      optionsWrap.appendChild(btn);
    });

    // reset UI pieces
    if (progressBar) progressBar.style.width = `${Math.round(((idx) / total) * 100)}%`;
    if (btnNext) btnNext.disabled = true;
    if (btnSubmit) btnSubmit.disabled = true;
    // reset per-question timing
    qStartTime = Date.now();
    timeLeft = QUESTION_TIME;
    if (timerEl) timerEl.textContent = String(timeLeft);
    // lifeline buttons reflect used state
    if (lifeline5050) lifeline5050.classList.toggle("disabled", lifelineState.fiftyUsed);
    if (lifelineSkip) lifelineSkip.classList.toggle("disabled", lifelineState.skipUsed);
    if (lifelineHint) lifelineHint.classList.toggle("disabled", lifelineState.hintUsed);
    // start countdown
    startTimer();
  }

  /* =========================
     Option selection, reveal, next logic
     ========================= */
  function selectOption(button, origIndex) {
    if (answeredThis) return;
    answeredThis = true;
    stopTimer();
    // disable all options
    if (optionsWrap) Array.from(optionsWrap.children).forEach(b => {
      b.classList.add("disabled");
      b.disabled = true;
    });

    const qIndex = order[idx];
    const data = BANK[selectedCategory][qIndex];
    const chosen = origIndex;
    const correct = data.a;
    const timeSpent = Math.round((Date.now() - qStartTime) / 1000);
    const isCorrect = chosen === correct;

    answers[idx] = { selected: chosen, time: timeSpent, correct: isCorrect, qIndex };

    if (isCorrect) {
      button.classList.add("correct");
      score++;
    } else {
      button.classList.add("wrong");
      if (optionsWrap) Array.from(optionsWrap.children).forEach(b => {
        if (parseInt(b.dataset.orig, 10) === correct) b.classList.add("correct");
      });
    }

    // gamification: streak, xp, survival lives
    if (currentUser) {
      if (isCorrect) {
        streak++;
        const xpGain = 10 + Math.floor(streak / 3) * 2; // small streak bonus
        applyXPToUser(currentUser, xpGain);
        if (streak > 0 && streak % 5 === 0) unlockBadgeFor(currentUser, `${selectedCategory.toUpperCase()} Streak ${streak}`);
      } else {
        streak = 0;
        if (quizMode === "survival") {
          lives -= 1;
          if (livesDisplay) livesDisplay.textContent = `❤️ ${lives}`;
          if (lives <= 0) {
            // end quiz immediately
            setTimeout(() => finishQuiz(), 700);
            return;
          }
        }
      }
    }

    // enable next or submit
    const total = BANK[selectedCategory].length;
    if (idx < total - 1) {
      if (btnNext) btnNext.disabled = false;
    } else {
      if (btnSubmit) btnSubmit.disabled = false;
    }

    // update progress and time taken display
    if (progressBar) progressBar.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
    if (timeTakenEl) timeTakenEl.textContent = formatTimeSec(timeSpent);
    if (!isCorrect) {
      document.getElementById('wrong-sound').play();
    }
  }

  if (btnNext) btnNext.addEventListener("click", () => {
    answeredThis = false;
    idx++;
    const total = BANK[selectedCategory].length;
    if (idx < total) {
      renderQuestion();
    } else finishQuiz();
  });

  if (btnSubmit) btnSubmit.addEventListener("click", finishQuiz);

  /* =========================
     Timer & auto-reveal when time runs out
     ========================= */
  function startTimer() {
    stopTimer();
    timeLeft = timeLeft || QUESTION_TIME;
    if (timerEl) timerEl.textContent = String(timeLeft);
    timerId = setInterval(() => {
      timeLeft--;
      if (timerEl) timerEl.textContent = String(timeLeft);
      if (timeLeft <= 0) {
        stopTimer();
        handleTimeout();
      }
    }, 1000);
  }
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }
  function handleTimeout() {
    if (!optionsWrap) return;
    // disable all
    Array.from(optionsWrap.children).forEach(b => {
      b.classList.add("disabled");
      b.disabled = true;
    });
    // reveal correct
    const qIndex = order[idx];
    const data = BANK[selectedCategory][qIndex];
    Array.from(optionsWrap.children).forEach(b => {
      if (parseInt(b.dataset.orig, 10) === data.a) b.classList.add("correct");
    });
    const timeSpent = QUESTION_TIME;
    answers[idx] = { selected: null, time: timeSpent, correct: false, qIndex };
    btnNext && (btnNext.disabled = false);
    answeredThis = true;
    if (timeTakenEl) timeTakenEl.textContent = formatTimeSec(timeSpent);
    // penalize for survival
    if (currentUser && quizMode === "survival") {
      lives -= 1;
      if (livesDisplay) livesDisplay.textContent = `❤️ ${lives}`;
      if (lives <= 0) finishQuiz();
    }
    // update progress bar
    const total = BANK[selectedCategory].length;
    if (progressBar) progressBar.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
  }

  /* =========================
     Lifelines
     ========================= */
  if (lifeline5050) lifeline5050.addEventListener("click", () => {
    if (lifelineState.fiftyUsed) { alert("50-50 already used"); return; }
    if (!optionsWrap) return;
    const qIndex = order[idx];
    const data = BANK[selectedCategory][qIndex];
    const correct = data.a;
    const wrongBtns = Array.from(optionsWrap.children).filter(b => parseInt(b.dataset.orig, 10) !== correct);
    const toHide = shuffle(wrongBtns).slice(0, 2);
    toHide.forEach(b => { b.style.visibility = "hidden"; });
    lifelineState.fiftyUsed = true;
    lifeline5050.classList.add("disabled");
  });

  if (lifelineSkip) lifelineSkip.addEventListener("click", () => {
    if (lifelineState.skipUsed) { alert("Skip already used"); return; }
    stopTimer();
    const timeSpent = Math.round((Date.now() - qStartTime) / 1000);
    answers[idx] = { selected: null, time: timeSpent, correct: false, qIndex: order[idx] };
    lifelineState.skipUsed = true;
    lifelineSkip.classList.add("disabled");
    answeredThis = true;
    btnNext && (btnNext.disabled = false);
    setTimeout(() => btnNext && btnNext.click(), 200);
  });

  if (lifelineHint) lifelineHint.addEventListener("click", () => {
    if (lifelineState.hintUsed) { alert("Hint already used"); return; }
    const qIndex = order[idx];
    const data = BANK[selectedCategory][qIndex];
    const hintText = data.hint || `Hint: starts with "${data.o[data.a][0]}" and length ${data.o[data.a].length}`;
    alert(hintText);
    lifelineState.hintUsed = true;
    lifelineHint.classList.add("disabled");
  });

  /* =========================
     Review Answers
     ========================= */
  if (btnReview) btnReview.addEventListener("click", openReview);
  if (btnCloseReview) btnCloseReview.addEventListener("click", () => {
    if (reviewSection) reviewSection.classList.add("hidden");
    if (quizSection) quizSection.classList.remove("hidden");
  });

  function openReview() {
    if (!reviewList) return;
    reviewList.innerHTML = "";
    const total = BANK[selectedCategory].length;
    for (let i = 0; i < total; i++) {
      const record = answers[i] || { selected: null, time: 0, correct: false, qIndex: order[i] };
      const data = BANK[selectedCategory][record.qIndex];
      const div = document.createElement("div");
      div.className = "review-item";
      div.innerHTML = `<div class="q">${i + 1}. ${data.q}</div>
        <div class="meta">Your answer: <strong>${record.selected === null ? "Skipped" : data.o[record.selected]}</strong> • Correct: <strong>${data.o[data.a]}</strong> • Time: ${formatTimeSec(record.time)}</div>`;
      reviewList.appendChild(div);
    }
    if (quizSection) quizSection.classList.add("hidden");
    if (reviewSection) reviewSection.classList.remove("hidden");
  }

  /* =========================
     Finish quiz / Results / Charts / Save to leaderboard
     ========================= */
  let _chartPie, _chartBar, _chartLine;
  function finishQuiz() {
    stopTimer();
    if (quizSection) quizSection.classList.add("hidden");
    if (reviewSection) reviewSection.classList.add("hidden");
    if (resultSection) resultSection.classList.remove("hidden");

    const total = BANK[selectedCategory].length;
    const correctCount = answers.reduce((acc, r) => acc + (r && r.correct ? 1 : 0), 0);
    const percent = Math.round((correctCount / total) * 100);
    if (scoreText) scoreText.textContent = `Score: ${correctCount} / ${total}`;
    if (percentText) percentText.textContent = `${percent}%`;
    if (remarkText) remarkText.textContent = percent >= 90 ? "Outstanding! 🎯" : percent >= 70 ? "Great job! 🎉" : percent >= 50 ? "Good effort! 👍" : "Keep practicing! 💪";

    // badges
    if (badgesWrap) badgesWrap.innerHTML = "";
    if (percent >= 80) badgesWrap.appendChild(createBadge(`${selectedCategory.toUpperCase()} PRO`));
    if (percent === 100) badgesWrap.appendChild(createBadge(`PERFECT`));

    // detailed report
    renderDetailedReport();

    // save session in profile
    const times = answers.map(a => (a ? a.time : 0));
    const totalTime = times.reduce((s, x) => s + x, 0);
    if (currentUser) {
      ensureProfile(currentUser);
      const p = getProfile(currentUser);
      p.history = p.history || [];
      p.history.push({ date: new Date().toISOString(), category: selectedCategory, percent, correct: correctCount, total, time: formatTimeSec(totalTime) });
      if (p.history.length > 200) p.history = p.history.slice(-200);
      setProfile(currentUser, p);
    }

    // charts (if Chart.js available and canvas exist)
    renderCharts({ correct: correctCount, wrong: total - correctCount - answers.filter(a => a && a.selected === null).length, skipped: answers.filter(a => a && a.selected === null).length, times });

    // confetti for good scores
    if (percent >= 70) runConfetti();
  }

  function createBadge(text) {
    const b = document.createElement("div");
    b.className = "badge";
    b.textContent = text;
    return b;
  }

  function renderDetailedReport() {
    if (!detailedReport) return;
    detailedReport.innerHTML = "";
    const total = BANK[selectedCategory].length;
    const totalTime = answers.reduce((s, a) => s + (a ? a.time : 0), 0);
    const avgTime = total ? Math.round(totalTime / total) : 0;
    const correctCount = answers.reduce((acc, a) => acc + (a && a.correct ? 1 : 0), 0);
    const row1 = document.createElement("div");
    row1.className = "report-row";
    row1.innerHTML = `<div>Total time</div><div>${formatTimeSec(totalTime)}</div>`;
    const row2 = document.createElement("div");
    row2.className = "report-row";
    row2.innerHTML = `<div>Average time / Q</div><div>${formatTimeSec(avgTime)}</div>`;
    const row3 = document.createElement("div");
    row3.className = "report-row";
    row3.innerHTML = `<div>Correct</div><div>${correctCount} / ${total}</div>`;
    detailedReport.appendChild(row1);
    detailedReport.appendChild(row2);
    detailedReport.appendChild(row3);
  }

  function renderCharts({ correct, wrong, skipped, times }) {
    try {
      if (window.Chart && chartPieEl && chartBarEl && chartLineEl) {
        _chartPie && _chartPie.destroy();
        _chartBar && _chartBar.destroy();
        _chartLine && _chartLine.destroy();

        // Color palette
        const palette = {
          correct: "#22c55e", // green
          wrong: "#ef4444",   // red
          skipped: "#f59e0b", // amber
          bar: "#3a57e8",
          barAccent: "#6ea8fe",
          line: "#8b5cf6"
        };

        _chartPie = new Chart(chartPieEl, {
          type: "pie",
          data: {
            labels: ["Correct", "Wrong", "Skipped"],
            datasets: [{
              data: [correct, wrong, skipped],
              backgroundColor: [palette.correct, palette.wrong, palette.skipped],
              hoverOffset: 8,
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { position: "bottom" },
              tooltip: { padding: 8 }
            }
          }
        });

        // Bar chart: time per question — make bars rounded and gradient-like via two-tone
        const labels = times.map((_, i) => `Q${i + 1}`);
        const barColors = times.map(t => {
          // color by speed (faster green, slower red)
          if (t <= 6) return "#16a34a";
          if (t <= 12) return "#22c55e";
          if (t <= 18) return "#f59e0b";
          return "#ef4444";
        });

        _chartBar = new Chart(chartBarEl, {
          type: "bar",
          data: {
            labels,
            datasets: [{
              label: "Time (s)",
              data: times,
              backgroundColor: barColors,
              borderRadius: 6,
              barThickness: Math.min(48, Math.max(12, Math.round(48 * (12 / Math.max(12, labels.length))))),
            }]
          },
          options: {
            responsive: true,
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `Time: ${ctx.formattedValue}s` } } },
            scales: {
              x: { grid: { display: false } },
              y: { beginAtZero: true, ticks: { stepSize: 2 } }
            }
          }
        });

        // personal history line chart
        let series = [];
        let seriesLabels = [];
        if (currentUser) {
          const p = getProfile(currentUser);
          const hist = (p?.history || []).slice(-12);
          series = hist.map(h => h.percent || 0);
          seriesLabels = hist.map((h, i) => `S${i + 1}`);
        }
        _chartLine = new Chart(chartLineEl, {
          type: "line",
          data: {
            labels: seriesLabels,
            datasets: [{
              label: "Last Sessions %",
              data: series,
              tension: .3,
              borderColor: palette.line,
              backgroundColor: "rgba(139,92,246,0.12)",
              fill: true,
              pointRadius: 4
            }]
          },
          options: {
            responsive: true,
            plugins: { legend: { position: "bottom" } },
            scales: {
              y: { min: 0, max: 100 }
            }
          }
        });
      } else {
        // Chart.js not loaded — show a subtle message (non-blocking)
        console.warn("Chart.js not found — skipping charts.");
      }
    } catch (e) {
      console.warn("Chart render skipped:", e);
    }
  }

  /* =========================
     Save to leaderboard & download report
     ========================= */
  if (btnSaveScore) btnSaveScore.addEventListener("click", () => {
    if (!currentUser) {
      const goLogin = confirm("You need to be logged in to save score. Open login?");
      if (goLogin) openLoginModal();
      return;
    }
    const total = BANK[selectedCategory].length;
    const correctCount = answers.reduce((acc, a) => acc + (a && a.correct ? 1 : 0), 0);
    const percent = Math.round((correctCount / total) * 100);
    const list = getLeaderboard();
    list.push({ name: currentUser, score: correctCount, total, scorePercent: percent, category: selectedCategory, date: new Date().toISOString() });
    list.sort((a, b) => b.scorePercent - a.scorePercent || b.score - a.score);
    saveLeaderboard(list);
    toast("Saved to leaderboard");
    renderLeaderboard();
  });

  if (btnDownloadReport) btnDownloadReport.addEventListener("click", () => {
    const total = BANK[selectedCategory].length;
    const correctCount = answers.reduce((acc, a) => acc + (a && a.correct ? 1 : 0), 0);
    const percent = Math.round((correctCount / total) * 100);
    const payload = {
      user: currentUser || "Guest",
      category: selectedCategory,
      total, correctCount, percent,
      answers, date: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quiz-report-${selectedCategory}-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  /* =========================
     Back / restart / home
     ========================= */
  if (btnBack) btnBack.addEventListener("click", () => {
    stopTimer();
    if (quizSection) quizSection.classList.add("hidden");
    if (catSection) catSection.classList.remove("hidden");
    catCards.forEach(c => c.classList.remove("selected"));
    selectedCategory = null;
    if (btnStart) btnStart.disabled = true;
  });
  if (btnRestart) btnRestart.addEventListener("click", () => {
    if (resultSection) resultSection.classList.add("hidden");
    startQuizFlow();
  });
  if (btnHome) btnHome.addEventListener("click", () => {
    if (resultSection) resultSection.classList.add("hidden");
    if (catSection) catSection.classList.remove("hidden");
    selectedCategory = null;
    catCards.forEach(c => c.classList.remove("selected"));
    if (btnStart) btnStart.disabled = true;
  });

  /* =========================
     Confetti (simple)
     ========================= */
  let confettiPieces = [], confettiRunning = false;
  function resizeCanvas() { if (confettiCanvas) { confettiCanvas.width = window.innerWidth; confettiCanvas.height = window.innerHeight; } }
  function makeConfetti(n) {
    const colors = ["#ff6a00", "#ee0979", "#00c2ff", "#4caf50", "#ffd200", "#9c27b0"];
    const arr = [];
    for (let i = 0; i < n; i++) {
      arr.push({ x: Math.random() * (confettiCanvas.width || window.innerWidth), y: Math.random() * - (confettiCanvas.height || window.innerHeight), w: 6 + Math.random() * 10, h: 8 + Math.random() * 16, c: colors[Math.floor(Math.random() * colors.length)], s: 2 + Math.random() * 5, r: Math.random() * 360 });
    }
    return arr;
  }
  function confettiTick() {
    if (!confettiRunning || !ctx) return;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach(p => {
      p.y += p.s;
      p.x += Math.sin(p.y * 0.01) * 1.5;
      p.r += p.s * 0.5;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r * Math.PI / 180);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      if (p.y > confettiCanvas.height + 20) { p.y = -20 - Math.random() * 200; p.x = Math.random() * confettiCanvas.width; }
    });
    requestAnimationFrame(confettiTick);
  }
  function runConfetti() {
    if (!ctx) return;
    resizeCanvas();
    confettiCanvas.style.display = "block";
    confettiPieces = makeConfetti(120);
    confettiRunning = true;
    requestAnimationFrame(confettiTick);
    setTimeout(() => { confettiRunning = false; confettiCanvas.style.display = "none"; ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height); }, 4200);
  }
  window.addEventListener("resize", () => { if (confettiRunning) resizeCanvas(); });

  /* =========================
     Theme toggle
     ========================= */
  if (themeToggle) {
    // restore from localStorage
    const saved = localStorage.getItem("qa_theme") || "";
    if (saved === "dark") document.body.classList.add("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
      localStorage.setItem("qa_theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
  }

  /* =========================
     Profile modal wiring
     ========================= */
  function syncProfileUI() {
    if (!profileModal || !currentUser) return;
    const p = getProfile(currentUser);
    if (!p) return;
    if (profileUsername) profileUsername.textContent = p.username;
    if (profileBio) profileBio.textContent = p.bio || "—";
    if (profileXP) profileXP.textContent = p.xp || 0;
    if (profileLevel) profileLevel.textContent = p.level || 1;
    if (profileAvatar) profileAvatar.src = p.avatar || `https://i.pravatar.cc/100?u=${encodeURIComponent(p.username)}`;
    if (profileBadges) {
      profileBadges.innerHTML = "";
      (p.badges || []).forEach(b => {
        const el = document.createElement("div");
        el.className = "badge";
        el.textContent = b;
        profileBadges.appendChild(el);
      });
    }
    if (profileHistory) {
      profileHistory.innerHTML = "";
      (p.history || []).slice().reverse().slice(0, 20).forEach(h => {
        const li = document.createElement("li");
        li.innerHTML = `<div>${new Date(h.date).toLocaleString()}</div><div>${h.category.toUpperCase()} • ${h.percent}% • ${h.correct}/${h.total} • ${h.time}</div>`;
        profileHistory.appendChild(li);
      });
    }
  }

  if (navProfile) navProfile.addEventListener("click", () => {
    if (!currentUser) { alert("Login to view profile."); openLoginModal(); return; }
    ensureProfile(currentUser);
    syncProfileUI();
    if (profileModal) profileModal.classList.remove("hidden");
  });
  if (profileClose) profileClose.addEventListener("click", () => { if (profileModal) profileModal.classList.add("hidden"); });

  /* =========================
     Keyboard shortcuts
     ========================= */
  document.addEventListener("keydown", (e) => {
    // close modals on Escape
    if (e.key === "Escape") {
      if (modalLogin) modalLogin.classList.add("hidden");
      if (leaderboardModal) leaderboardModal.classList.add("hidden");
      if (profileModal) profileModal.classList.add("hidden");
    }
    // only respond when quiz visible
    if (!quizSection || quizSection.classList.contains("hidden")) return;
    if (e.key >= "1" && e.key <= "4") {
      const n = parseInt(e.key, 10) - 1;
      if (optionsWrap && optionsWrap.children[n]) {
        const btn = optionsWrap.children[n];
        if (!btn.disabled) btn.click();
      }
    }
    if (e.key === "Enter") {
      if (btnNext && !btnNext.disabled) btnNext.click();
      else if (btnSubmit && !btnSubmit.disabled) btnSubmit.click();
    }
  });

  /* =========================
     Small safety/warnings & initial wiring
     ========================= */
  // Attach login open when not replaced
  if (document.getElementById("btn-open-login")) document.getElementById("btn-open-login").addEventListener("click", openLoginModal);

  // If a user is already logged in (persisted)
  const savedUser = localStorage.getItem("qa_logged_in_user");
  if (savedUser) {
    currentUser = savedUser;
    setLoggedIn(currentUser);
  } else {
    // If earlier localStorage stores a different key for current user, pick it if present
    try {
      const curr = JSON.parse(localStorage.getItem("currentUser") || "null");
      if (curr && curr.username) { currentUser = curr.username; setLoggedIn(currentUser); }
    } catch (e) { }
  }

  // small console hint (useful for debugging)
  if (typeof console !== "undefined") console.log("[BrainBrew] script initialized");


  // Utility: Check if user is logged in
  function isUserLoggedIn() {
    return !!localStorage.getItem('quizUser');
  }

  // Utility: Set user as logged in
  function setUserLoggedIn(username) {
    localStorage.setItem('quizUser', username);
  }

  // Utility: Log out user
  function logoutUser() {
    localStorage.removeItem('quizUser');
  }

  // On page load, check login state
  window.addEventListener('DOMContentLoaded', () => {
    if (isUserLoggedIn()) {
      document.getElementById('login-modal').classList.add('hidden');
      document.getElementById('btn-open-login').classList.add('hidden');
      // Optionally, show username in UI
      // document.getElementById('profile-username').textContent = localStorage.getItem('quizUser');
    } else {
      document.getElementById('login-modal').classList.remove('hidden');
    }
  });

  // When login form is submitted
  document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    // ...validate credentials...
    setUserLoggedIn(username);
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('btn-open-login').classList.add('hidden');
    showWelcomeMessage(false, username); // Welcome back
  });

  // When signup form is submitted
  document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('signup-username').value;
    // ...register user...
    setUserLoggedIn(username);
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('btn-open-login').classList.add('hidden');
    showWelcomeMessage(true, username); // Welcome new user
  });

  // Prevent quiz start if not logged in
  document.getElementById('btn-start').addEventListener('click', function(e) {
    if (!isUserLoggedIn()) {
      document.getElementById('login-modal').classList.remove('hidden');
      e.preventDefault();
      return false;
    }
    // ...start quiz logic...
  });

  function showWelcomeMessage(isNewUser, username) {
    const msg = isNewUser
      ? `Welcome to Brain Brew, ${username}!`
      : `Welcome back, ${username}!`;
    const welcomeDiv = document.getElementById('welcome-message');
    welcomeDiv.textContent = msg;
    welcomeDiv.classList.remove('hidden');
    // Hide after 2.5 seconds
    setTimeout(() => {
      welcomeDiv.classList.add('hidden');
    }, 2500);
  }
});
