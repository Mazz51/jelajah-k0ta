const cities = [
  "madiun",
  "malang",
  "surabaya",
  "batu",
  "kediri"
];

function getUnlockedCities() {
  return JSON.parse(localStorage.getItem("unlockedCities")) || ["madiun"];
}

function saveUnlockedCities(list) {
  localStorage.setItem("unlockedCities", JSON.stringify(list));
}

function createCityGrid() {
  const grid = document.getElementById("city-grid");
  grid.innerHTML = "";
  const unlocked = getUnlockedCities();

  cities.forEach((city, i) => {
    const card = document.createElement("div");
    card.classList.add("city-card");
    if (!unlocked.includes(city)) {
      card.classList.add("locked");
    }
    card.style.animationDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <img src="img/${city}.png" alt="${city}">
      <span>${city.charAt(0).toUpperCase() + city.slice(1)}</span>
    `;

    if (unlocked.includes(city)) {
      card.addEventListener("click", () => {
        localStorage.setItem("selectedCity", city);
        window.location.href = "quiz.html";
      });
    }

    grid.appendChild(card);
  });
}

// tombol tambahan
document.addEventListener("DOMContentLoaded", () => {
  createCityGrid();

  document.getElementById("reset").addEventListener("click", () => {
    localStorage.clear();
    alert("Progress berhasil direset!");
    location.reload();
  });

  document.getElementById("achievements").addEventListener("click", () => {
    window.location.href = "pencapaian.html";
});


  document.getElementById("about").addEventListener("click", () => {
    alert("Aplikasi ini masih akses awal dan masih dalam tahap perkembangan.");
    alert("Dibuat untuk menguji seberapa tahu anda mengenal kota-kota di Jawa Timur😄.")
  });
});
