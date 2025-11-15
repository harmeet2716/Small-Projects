const apiKey = "345ff2216944b17915f332a9ef1c2c91";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".Search input");
const searchButton = document.querySelector(".Search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiurl + city + "&appid=" + apiKey);
    const data = await response.json();

    // Check if the API call was successful
    if (data.cod != 200) {
        console.error("Error:", data.message);
        document.querySelector(".city").innerText = "City Not Found";
        return;
    }

    console.log(data);
    document.querySelector(".city").innerText = data.name;
    document.querySelector(".temp").innerText = data.main.temp + "°C";
    document.querySelector(".humidity").innerText = data.main.humidity + "%";
    document.querySelector(".wind").innerText = data.wind.speed + "km/h";

    // Update weather icon based on condition
    if (data.weather[0].main == 'Clouds') {
        weatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].main == 'Clear') {
        weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == 'Rain') {
        weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == 'Snow') {
        weatherIcon.src = "images/snow.png";
    } else if (data.weather[0].main == 'Drizzle') {  // Fixed quotes
        weatherIcon.src = "images/drizzle.png";
    } else if (data.weather[0].main == 'Mist') {
        weatherIcon.src = "images/mist.png";
    }
}

searchButton.addEventListener("click", () => {
    checkWeather(searchBox.value);
});