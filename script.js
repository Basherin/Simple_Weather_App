
const apiKey = "36ec6bd28a890d53cbcbf32e1592d5f6";

async function getWeather() {
    const city = document.getElementById("city").value;
    if (!city) return alert("Please enter a city name");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            alert("City not found");
            return;
        }

        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("temperature").innerText = `Temperature: ${data.main.temp}°C`;
        document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `Wind Speed: ${data.wind.speed} m/s`;

        const iconCode = data.weather[0].icon;
        document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        // Change background based on weather
        const weatherMain = data.weather[0].main.toLowerCase();
        const hour = new Date().getHours();

        if (hour >= 18 || hour <= 6) {
            document.body.className = "night";
        } else if (weatherMain.includes("cloud")) {
            document.body.className = "cloudy";
        } else if (weatherMain.includes("rain")) {
            document.body.className = "rainy";
        } else {
            document.body.className = "sunny";
        }

    } catch (error) {
        alert("Error fetching weather data");
    }
}
