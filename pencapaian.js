// DATA KOTA (samakan dengan proyek utama)
const cities = [
  "madiun", "malang", "surabaya", "batu", "kediri"
];

function loadAchievements() {
  const grid = document.getElementById("achievement-grid");
  const cityTitles = JSON.parse(localStorage.getItem("cityTitles")) || {};

  grid.innerHTML = "";

  cities.forEach(city => {
    const pretty = city.charAt(0).toUpperCase() + city.slice(1);
    const title = cityTitles[city] || "Belum Ada Gelar";

    grid.innerHTML += `
      <div class="city-card">
        <img src="img/${city}.png" alt="${pretty}">
        <h3>${pretty}</h3>
        <div class="title">${title}</div>
      </div>
    `;
  });
}

document.addEventListener("DOMContentLoaded", loadAchievements);
