// ==================================================
//  QUIZ.JS — VERSI FINAL (DIPERBAIKI & DILENGKAPI)
// ==================================================

const selectedCity = localStorage.getItem("selectedCity");
let questions = [];
let currentQuestionIndex = 0;
let wrongQuestions = [];
let attemptCount = {};
let repeatCount = 0;

// ======================
// POPUP FUNCTION (UI BARU)
// ======================
function showPopup(message, callback = null) {
  const popup = document.getElementById("custom-popup");
  const text = document.getElementById("popup-text");
  const closeBtn = document.getElementById("popup-close");

  text.textContent = message;
  popup.classList.remove("hidden");

  closeBtn.onclick = () => {
    popup.classList.add("hidden");
    if (callback) callback();
  };
}

// ======================
// LOAD DATA KOTA
// ======================
function loadCityData() {
  const script = document.createElement("script");
  script.src = `data/${selectedCity}.js`;

  script.onload = () => {
    setTimeout(() => {
      if (typeof cityQuiz !== "undefined") {
        questions = cityQuiz.map((q, i) => ({ ...q, number: i + 1 }));

        // 🔥 DINONAKTIFKAN — KITA PAKAI GAMBAR PER SOAL
        // setCityImage();

        loadQuestion();
      } else {
        showPopup("❌ Data kuis tidak ditemukan!", () => {
          window.location.href = "index.html";
        });
      }
    }, 100);
  };

  document.body.appendChild(script);
}

// ======================
// SET GAMBAR KOTA (TIDAK DIPAKAI)
// ======================
function setCityImage() {
  const img = document.getElementById("city-image");
  img.src = `img/${selectedCity}.png`;
}

// ======================
// TAMPILKAN SOAL (SUDAH DIEDIT UNTUK GAMBAR PER SOAL)
// ======================
function loadQuestion() {
  const q = questions[currentQuestionIndex];

  document.getElementById("question-number").textContent = `Pertanyaan ${q.number}`;
  document.getElementById("question-text").textContent = q.question;

  // 🔥 GAMBAR KHUSUS SETIAP SOAL
  const img = document.getElementById("city-image");
  if (q.image) {
    img.src = q.image;
  }

  const optionsContainer = document.getElementById("quiz-options");
  optionsContainer.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "option-btn";
    btn.onclick = () => checkAnswer(index);
    optionsContainer.appendChild(btn);
  });
}

// ======================
// CEK JAWABAN
// ======================
function checkAnswer(selectedOption) {
  const q = questions[currentQuestionIndex];
  const correct = selectedOption === q.answer;

  attemptCount[q.number] = (attemptCount[q.number] || 0) + 1;

  if (correct) {
    showPopup("✅ Benar!");
    wrongQuestions = wrongQuestions.filter(n => n !== q.number);
  } else {
    showPopup("❌ aduh Salah! Soal ini akan diulang nanti😉.");

    if (!wrongQuestions.includes(q.number)) wrongQuestions.push(q.number);

    if (attemptCount[q.number] >= 3) {
      showPopup("⚠️ duh udah Salah 3 kali. ku ulangi levelmu ya🤭", () => restartLevel());
      return;
    }
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    setTimeout(loadQuestion, 200);
  } else {
    handleQuizEnd();
  }
}

// ==================================================
//  HANDLE QUIZ END — (GELAR + UNLOCK)
// ==================================================
function handleQuizEnd() {
  if (wrongQuestions.length > 0) {
    repeatCount++;

    showPopup(
      `🔁 Ada ${wrongQuestions.length} soal salah. Mengulang soal tersebut.`,
      () => {
        questions = cityQuiz
          .map((q, i) => ({ ...q, number: i + 1 }))
          .filter(q => wrongQuestions.includes(q.number));

        currentQuestionIndex = 0;
        loadQuestion();
      }
    );
  } else {
    showPopup(`🎉 yeyy Semua benar! Kamu telah menyelesaikan semua soal!`, () => {

      let title = "";
      const cityName = selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1);

      if (repeatCount === 0) title = `Sepuh Penjelajah ${cityName} 😎`;
      else if (repeatCount === 1) title = "Penjelajah Ahli😁👍";
      else if (repeatCount === 2) title = "Penjelajah Pemula🙄";
      else title = "Penjelajah Amatir🥴";

      let cityTitles = JSON.parse(localStorage.getItem("cityTitles")) || {};

      if (!cityTitles[selectedCity]) {
        cityTitles[selectedCity] = title;
        localStorage.setItem("cityTitles", JSON.stringify(cityTitles));
      }

      unlockNextCity(selectedCity);
      window.location.href = "index.html";
    });
  }
}

// ======================
// RESET LEVEL
// ======================
function restartLevel() {
  repeatCount = 3;

  wrongQuestions = [];
  attemptCount = {};
  currentQuestionIndex = 0;

  questions = cityQuiz.map((q, i) => ({ ...q, number: i + 1 }));
  loadQuestion();
}

// ======================
// SISTEM UNLOCK
// ======================
const cities = [
  "madiun", "malang", "surabaya",
  "batu", "kediri"
];

function getUnlockedCities() {
  return JSON.parse(localStorage.getItem("unlockedCities")) || ["madiun"];
}

function saveUnlockedCities(list) {
  localStorage.setItem("unlockedCities", JSON.stringify(list));
}

function unlockNextCity(currentCity) {
  const unlocked = getUnlockedCities();
  const index = cities.indexOf(currentCity);

  if (index !== -1 && index < cities.length - 1) {
    const nextCity = cities[index + 1];

    if (!unlocked.includes(nextCity)) {
      unlocked.push(nextCity);
      saveUnlockedCities(unlocked);
      showPopup(`🎉 Kota ${nextCity.toUpperCase()} sekarang terbuka!`);
    }
  }
}

// ======================
// INIT
// ======================
document.addEventListener("DOMContentLoaded", loadCityData);
