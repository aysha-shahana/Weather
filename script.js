// Simple Weather Script – Open Meteo API

const searchInput = document.getElementById("search");

// Fetch weather by city name → convert to lat/lon → get weather
async function getWeather(city) {
    try {
        // 1) Convert city → coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
        const geoRes = await fetch(geoURL);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found!");
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2) Get actual weather
        const apiURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

        const weatherRes = await fetch(apiURL);
        const weatherData = await weatherRes.json();

        const w = weatherData.current_weather;

        // 3) Update left main card
        document.querySelector(".weather-card h1").textContent = `${w.temperature}°C`;
        document.querySelector(".weather-card h5").textContent = `${name}, ${country}`;
        document.querySelector(".weather-card p").textContent = `${w.weathercode}`;

    } catch (err) {
        console.log("Error:", err);
    }
}

// Trigger search (when pressing Enter)
searchInput.addEventListener("keyup", function(e) {
    if (e.key === "Enter") {
        getWeather(searchInput.value.trim());
    }
});
