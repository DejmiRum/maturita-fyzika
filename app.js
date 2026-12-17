const state = {
  topicId: "all",
  category: "all",
  search: "",
  cardIndex: 0,
  flipped: false,
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  quizCards: [],
  suppressClick: false,
};

const $ = (selector) => document.querySelector(selector);
const storageKey = "fyzika-study-progress-v1";
const activityKey = "fyzika-study-activity-v1";
const dailyGoal = 20;

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {}; }
  catch { return {}; }
}

function saveProgress(progress) {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

let progress = loadProgress();

function loadActivity() {
  try { return JSON.parse(localStorage.getItem(activityKey)) || {}; }
  catch { return {}; }
}

let activity = loadActivity();

function currentDay() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function registerActivity() {
  const day = currentDay();
  activity[day] = (activity[day] || 0) + 1;
  localStorage.setItem(activityKey, JSON.stringify(activity));
}

function calculateStreak() {
  const cursor = new Date();
  const todayKey = currentDay();
  if (!activity[todayKey]) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (true) {
    const year = cursor.getFullYear();
    const month = String(cursor.getMonth() + 1).padStart(2, "0");
    const day = String(cursor.getDate()).padStart(2, "0");
    const key = `${year}-${month}-${day}`;
    if (!activity[key]) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function allCards() {
  return studyTopics.flatMap((topic) => {
    const expanded = [];
    const seen = new Set();

    const addCard = (category, question, answer) => {
      const key = `${category}|${question}|${answer}`;
      if (!seen.has(key) && expanded.length < 28) {
        seen.add(key);
        expanded.push({
          topicId: topic.id,
          topicName: topic.name,
          folder: topic.folder,
          photos: topic.photos,
          photoIndex: expanded.length % topic.photos.length,
          category,
          question,
          answer
        });
      }
    };

    topic.cards.forEach((card, index) => {
      const category = card[0];
      const question = card[1];
      const answer = card[2];

      addCard(category, question, answer);
      addCard("Obnovení", `K čemu patří odpověď: „${answer}“`, question);

      const sentenceParts = answer
        .split(/(?<=[.!?;])\s+/)
        .map((part) => part.trim())
        .filter((part) => part.length > 8);

      sentenceParts.forEach((sentence, sentenceIndex) => {
        addCard("Shrnutí", `Vysvětli vlastními slovy: ${question}`, sentence);
        if (sentenceIndex === 0) {
          addCard("Kontrola", `Jaký je hlavní princip u: ${question}`, sentence);
        }
      });

      addCard("Samokontrola", `Bez podrobností: co je ${question.charAt(0).toLowerCase() + question.slice(1)}`, answer);
      addCard("Opakování", `Formuluj výklad k tématu „${question}“`, answer);
    });

    // Doplní témata na 28 kartiček spojovacími otázkami z osnova, ale bez cizích faktů.
    topic.cards.forEach((card) => {
      const question = card[1];
      const answer = card[2];
      addCard("Spojení", `Jak souvisí „${question}“ s obsahem otázky ${topic.id}?`, answer);
      addCard("Rozbor", `Jak bys rozvedl/a hlavní bod: ${question}`, answer);
    });

    return expanded;
  });
}

function filteredCards() {
  const search = state.search.trim().toLocaleLowerCase("cs");
  const cards = allCards().filter((card) => {
    if (state.topicId !== "all" && card.topicId !== Number(state.topicId)) return false;
    if (state.category !== "all" && card.category !== state.category) return false;
    if (search && !`${card.topicName} ${card.question} ${card.answer}`.toLocaleLowerCase("cs").includes(search)) return false;
    return true;
  });

  return cards.sort((a, b) => {
    const rank = (card) => progress[cardKey(card)] === "learning" ? 0 : progress[cardKey(card)] === "known" ? 2 : 1;
    return rank(a) - rank(b);
  });
}

function cardKey(card) {
  return `${card.topicId}:${card.question}`;
}

function renderTopics() {
  const allCount = allCards().length;
  $("#allCount").textContent = allCount;
  $("#topicList").innerHTML = studyTopics.map((topic) => {
    const count = allCards().filter((card) => card.topicId === topic.id).length;
    return `<button class="topic-button ${state.topicId === String(topic.id) ? "active" : ""}" data-topic="${topic.id}">
      <span>${topic.id}. ${topic.name}</span><span class="topic-count">${count}</span>
    </button>`;
  }).join("");

  document.querySelectorAll(".topic-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".topic-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.topicId = button.dataset.topic;
      state.cardIndex = 0;
      state.category = "all";
      state.flipped = false;
      renderTopicHeader();
      renderCategories();
      renderCard();
    });
  });
}

function renderTopicHeader() {
  if (state.topicId === "all") {
    $("#topicEyebrow").textContent = "Celý systém";
    $("#topicTitle").textContent = "Karty k maturitním otázkám";
  } else {
    const topic = studyTopics.find((item) => item.id === Number(state.topicId));
    $("#topicEyebrow").textContent = `Otázka ${topic.id}`;
    $("#topicTitle").textContent = topic.name;
  }
}

function renderCategories() {
  const cards = filteredCards().length ? filteredCards() : allCards().filter((card) => state.topicId === "all" || card.topicId === Number(state.topicId));
  const categories = ["all", ...new Set(cards.map((card) => card.category))];
  $("#categoryFilters").innerHTML = categories.map((category) => {
    const label = category === "all" ? "Vše" : category;
    return `<button class="filter-pill ${state.category === category ? "active" : ""}" data-category="${category}">${label}</button>`;
  }).join("");

  document.querySelectorAll(".filter-pill").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      state.cardIndex = 0;
      state.flipped = false;
      renderCategories();
      renderCard();
    });
  });
}

function renderCard() {
  const cards = filteredCards();
  const flashcard = $("#flashcard");
  flashcard.classList.toggle("flipped", state.flipped);

  if (!cards.length) {
    $("#cardCategory").textContent = "Nic nenalezeno";
    $("#cardNumber").textContent = "0 / 0";
    $("#cardText").textContent = "Změň hledání nebo filtr tématu.";
    $("#cardAnswer").textContent = "";
    $("#cardPhoto").classList.remove("visible");
    $("#flipButton").textContent = "Ukázat odpověď";
    updateStats();
    return;
  }

  if (state.cardIndex >= cards.length) state.cardIndex = 0;
  if (state.cardIndex < 0) state.cardIndex = cards.length - 1;
  const card = cards[state.cardIndex];

  $("#cardCategory").textContent = card.category;
  $("#cardNumber").textContent = `${state.cardIndex + 1} / ${cards.length}`;
  $("#cardText").textContent = card.question;
  $("#cardAnswer").textContent = card.answer;

  const photo = $("#cardPhoto");
  const showPhoto = state.flipped && card.category !== "Vzorec" && card.photos?.length;
  if (showPhoto) {
    photo.src = `../${encodeURI(card.folder)}/Fotky/${encodeURI(card.photos[card.photoIndex % card.photos.length])}`;
    photo.classList.add("visible");
  } else {
    photo.removeAttribute("src");
    photo.classList.remove("visible");
  }

  $("#flipButton").textContent = state.flipped ? "Skrýt odpověď" : "Ukázat odpověď";
  $("#cardLabel").textContent = state.flipped ? "Odpověď" : "Otázka";
  updateStats();
}

function updateStats() {
  const cards = filteredCards();
  let mastered = 0;
  cards.forEach((card) => { if (progress[cardKey(card)] === "known") mastered += 1; });
  $("#masteredCount").textContent = mastered;
  $("#learningCount").textContent = cards.length - mastered;

  const all = allCards();
  let known = 0;
  all.forEach((card) => { if (progress[cardKey(card)] === "known") known += 1; });
  const percent = all.length ? Math.round((known / all.length) * 100) : 0;
  $("#overallPercent").textContent = `${percent}%`;
  $("#overallBar").style.width = `${percent}%`;

  activity = loadActivity();
  $("#todayCount").textContent = activity[currentDay()] || 0;
  $("#dailyGoal").textContent = dailyGoal;
  $("#streakCount").textContent = `${calculateStreak()} dní`;
}

function markCard(status) {
  const cards = filteredCards();
  if (!cards.length) return;
  const card = cards[state.cardIndex];
  progress[cardKey(card)] = status;
  saveProgress(progress);
  registerActivity();
  state.cardIndex += 1;
  state.flipped = false;
  renderCard();
}

function startQuiz() {
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;
  state.quizCards = [...filteredCards()].sort(() => Math.random() - 0.5).slice(0, Math.min(12, filteredCards().length));
  renderQuiz();
}

function renderQuiz() {
  const cards = state.quizCards;
  if (!cards.length) {
    $("#quizQuestion").textContent = "Nejsou dostupné kartičky podle aktuálního filtru.";
    $("#quizOptions").innerHTML = "";
    return;
  }
  if (state.quizIndex >= cards.length) {
    $("#quizProgress").textContent = "Dokončeno";
    $("#quizScore").textContent = `${state.quizScore} / ${cards.length} bodů`;
    $("#quizQuestion").textContent = "Výsledek testu";
    $("#quizOptions").innerHTML = `<button class="quiz-option" id="restartQuiz">Zkusit nový test</button>`;
    $("#nextQuizButton").disabled = true;
    $("#restartQuiz").addEventListener("click", startQuiz);
    return;
  }

  const card = cards[state.quizIndex];
  state.quizAnswered = false;
  $("#quizProgress").textContent = `Otázka ${state.quizIndex + 1} / ${cards.length}`;
  $("#quizScore").textContent = `${state.quizScore} bodů`;
  $("#quizQuestion").textContent = card.question;

  const sameTopicDistractors = allCards()
    .filter((item) => item.topicId === card.topicId && item.question !== card.question && item.answer !== card.answer);
  const otherDistractors = allCards()
    .filter((item) => item.topicId !== card.topicId && item.question !== card.question && item.answer !== card.answer);
  const distractors = [...sameTopicDistractors, ...otherDistractors]
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((item) => item.answer);
  const options = [card.answer, ...distractors].sort(() => Math.random() - 0.5);

  $("#quizOptions").innerHTML = options.map((answer) => `<button class="quiz-option" data-answer="${encodeURIComponent(answer)}">${answer}</button>`).join("");
  $("#nextQuizButton").disabled = true;

  document.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      const selected = decodeURIComponent(button.dataset.answer);
      if (selected === card.answer) {
        button.classList.add("correct");
        state.quizScore += 1;
        progress[cardKey(card)] = "known";
        registerActivity();
      } else {
        button.classList.add("wrong");
        progress[cardKey(card)] = "learning";
        registerActivity();
        document.querySelectorAll(".quiz-option").forEach((item) => {
          if (decodeURIComponent(item.dataset.answer) === card.answer) item.classList.add("correct");
        });
      }
      saveProgress(progress);
      $("#quizScore").textContent = `${state.quizScore} bodů`;
      $("#nextQuizButton").disabled = false;
      updateStats();
    });
  });
}

$("#flashcard").addEventListener("click", (event) => {
  if (event.target.closest("button") || state.dragging || state.suppressClick) return;
  state.flipped = !state.flipped;
  renderCard();
});

let dragStartX = 0;
let dragOffsetX = 0;

$("#flashcard").addEventListener("pointerdown", (event) => {
  if (event.target.closest("button")) return;
  dragStartX = event.clientX;
  dragOffsetX = 0;
  state.dragging = true;
  $("#flashcard").classList.add("dragging");
  $("#flashcard").setPointerCapture(event.pointerId);
});

$("#flashcard").addEventListener("pointermove", (event) => {
  if (!state.dragging) return;
  dragOffsetX = event.clientX - dragStartX;
  const rotation = dragOffsetX / 28;
  $("#flashcard").style.transform = `translateX(${dragOffsetX}px) rotate(${rotation}deg)`;
  $("#flashcard").classList.toggle("swipe-known", dragOffsetX > 70);
  $("#flashcard").classList.toggle("swipe-learning", dragOffsetX < -70);
});

function finishSwipe() {
  if (!state.dragging) return;
  state.dragging = false;
  const flashcard = $("#flashcard");
  flashcard.classList.remove("dragging", "swipe-known", "swipe-learning");

  state.suppressClick = true;
  setTimeout(() => { state.suppressClick = false; }, 260);

  if (dragOffsetX > 110) {
    flashcard.style.transform = "translateX(120%) rotate(12deg)";
    flashcard.style.opacity = "0";
    setTimeout(() => {
      flashcard.style.transform = "";
      flashcard.style.opacity = "";
      markCard("known");
    }, 180);
  } else if (dragOffsetX < -110) {
    flashcard.style.transform = "translateX(-120%) rotate(-12deg)";
    flashcard.style.opacity = "0";
    setTimeout(() => {
      flashcard.style.transform = "";
      flashcard.style.opacity = "";
      markCard("learning");
    }, 180);
  } else {
    flashcard.style.transform = "";
  }
  dragOffsetX = 0;
}

$("#flashcard").addEventListener("pointerup", finishSwipe);
$("#flashcard").addEventListener("pointercancel", finishSwipe);
$("#flipButton").addEventListener("click", () => {
  state.flipped = !state.flipped;
  renderCard();
});
$("#prevButton").addEventListener("click", () => { state.cardIndex -= 1; state.flipped = false; renderCard(); });
$("#nextButton").addEventListener("click", () => { state.cardIndex += 1; state.flipped = false; renderCard(); });
$("#knownButton").addEventListener("click", () => markCard("known"));
$("#againButton").addEventListener("click", () => markCard("learning"));
$("#searchInput").addEventListener("input", (event) => { state.search = event.target.value; state.cardIndex = 0; renderCard(); });

document.addEventListener("keydown", (event) => {
  if (event.target.matches("input, textarea")) return;
  if (event.code === "Space") {
    event.preventDefault();
    state.flipped = !state.flipped;
    renderCard();
  }
  if (event.key === "ArrowLeft") { state.cardIndex -= 1; state.flipped = false; renderCard(); }
  if (event.key === "ArrowRight") { state.cardIndex += 1; state.flipped = false; renderCard(); }
  if (event.key === "1") markCard("learning");
  if (event.key === "2") markCard("known");
});

$("#resetButton").addEventListener("click", () => {
  if (confirm("Opravdu resetovat postup všech kartiček?")) {
    progress = {};
    saveProgress(progress);
    updateStats();
  }
});

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mode-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const isQuiz = button.dataset.mode === "quiz";
    $("#studyView").classList.toggle("active", !isQuiz);
    $("#quizView").classList.toggle("active", isQuiz);
    if (isQuiz) startQuiz();
  });
});

$("#nextQuizButton").addEventListener("click", () => {
  state.quizIndex += 1;
  renderQuiz();
});

renderTopics();
renderTopicHeader();
renderCategories();
renderCard();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
