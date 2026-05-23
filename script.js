const API_KEY = "abe2daa21b2d6c910b0545770e9bc226";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherCard = document.getElementById("weather-card");
const errorMsg = document.getElementById("error-msg");
const errorText = document.getElementById("error-text");
const loading = document.getElementById("loading");

function showLoading() {
  loading.classList.remove("hidden");
  weatherCard.classList.add("hidden");
  errorMsg.classList.add("hidden");
}

function showError(message) {
  loading.classList.add("hidden");
  weatherCard.classList.add("hidden");
  errorMsg.classList.remove("hidden");
  errorText.textContent = message;
}

function showWeather(data) {
  loading.classList.add("hidden");
  errorMsg.classList.add("hidden");
  weatherCard.classList.remove("hidden");

  document.getElementById("city-name").textContent = data.name;
  document.getElementById("country-code").textContent = data.sys.country;
  document.getElementById("temperature").textContent =
    Math.round(data.main.temp) + "°C";
  document.getElementById("weather-desc").textContent =
    data.weather[0].description;
  document.getElementById("humidity").textContent = data.main.humidity + "%";
  document.getElementById("wind").textContent =
    Math.round(data.wind.speed * 3.6) + " km/h";
  document.getElementById("feels-like").textContent =
    Math.round(data.main.feels_like) + "°C";
  document.getElementById("visibility").textContent =
    (data.visibility / 1000).toFixed(1) + " km";

  const iconCode = data.weather[0].icon;
  document.getElementById("weather-icon").src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  const now = new Date();
  document.getElementById("weather-date").textContent = now.toLocaleDateString(
    "en-GB",
    { weekday: "short", day: "numeric", month: "short", year: "numeric" }
  );
}

async function fetchWeather(city) {
  if (!city.trim()) {
    showError("Please enter a city name.");
    return;
  }

  if (API_KEY === "YOUR_API_KEY_HERE") {
    showError(
      "Add your OpenWeatherMap API key in script.js to get started."
    );
    return;
  }

  showLoading();

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    if (response.status === 404) {
      showError(`City "${city}" not found. Check the spelling and try again.`);
      return;
    }

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      showError(`Error ${response.status}: ${errData.message || "Unknown error"}`);
      return;
    }

    const data = await response.json();
    showWeather(data);
  } catch (err) {
    showError("Network error. Check your internet connection and try again.");
  }
}

searchBtn.addEventListener("click", () => {
  fetchWeather(cityInput.value);
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchWeather(cityInput.value);
});

// Load default city on start
fetchWeather("Lagos");
