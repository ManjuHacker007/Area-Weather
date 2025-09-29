const areas = [
  { name: 'SG Palya', lat: 12.9279, lon: 77.6033 },
  { name: 'Koramangala', lat: 12.9352, lon: 77.6245 },
  { name: 'Jakkasandra', lat: 12.9263, lon: 77.6227 },
  { name: 'Hosa Road', lat: 12.8726, lon: 77.6616 },
  { name: 'Meenakshi Layout', lat: 12.8936, lon: 77.6017 },
];

const weatherDiv = document.getElementById('weather');

function fetchWeather() {
  weatherDiv.innerHTML = ""; // clear previous data
  areas.forEach(area => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${area.lat}&longitude=${area.lon}&current_weather=true`;
    fetch(url)
      .then(response => response.json())
      .then(data => {
        const weather = data.current_weather;
        weatherDiv.innerHTML += `
          <div class="area">
            <h2>${area.name}</h2>
            <p>Temperature: ${weather.temperature}°C</p>
            <p>Wind: ${weather.windspeed} km/h</p>
            <p>Weather: ${weather.weathercode}</p>
          </div>
        `;
      });
  });
}

// Initial load
fetchWeather();

// Repeat every 30 seconds
setInterval(fetchWeather, 30000);
