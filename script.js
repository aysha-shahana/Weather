const searchBar = document.getElementById("search");

searchBar.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        const city = searchBar.value.trim();
        if (city) getWeather(city);
    }
});

async function getWeather(city) {
    try {
        // 1) Convert city → latitude / longitude
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
        const geoRes = await fetch(geoURL);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found");
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2) Get weather data
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
            `&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;

        const weatherRes = await fetch(weatherURL);
        const weatherData = await weatherRes.json();

        updateUI(name, country, weatherData);
    }

    catch (error) {
        console.log("API Error:", error);
        alert("Unable to fetch weather. Check your internet or API.");
    }
}

function updateUI(city, country, data) {
    // Update main card
    document.querySelector(".weather-card h1").innerHTML =
        data.current_weather.temperature + "°C";

    document.querySelector(".weather-card h5").innerHTML =
        `${city}, ${country}`;

    document.querySelector(".weather-card p").innerHTML =
        weatherCodeToText(data.current_weather.weathercode);

    // Update weekly forecast
    const boxes = document.querySelectorAll(".forecast-box");

    for (let i = 0; i < boxes.length; i++) {
        boxes[i].querySelector("small").innerHTML = getDayName(i);
        boxes[i].querySelector("p").innerHTML =
            `${data.daily.temperature_2m_max[i]}° / ${data.daily.temperature_2m_min[i]}°`;
    }
}

function weatherCodeToText(code) {
    const map = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Cloudy",
        45: "Fog",
        51: "Light Drizzle",
        61: "Rain",
        71: "Snow",
        95: "Thunderstorm"
    };
    return map[code] || "Unknown";
}

function getDayName(index) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days[index];
}
