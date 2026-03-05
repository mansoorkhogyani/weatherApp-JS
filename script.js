const searchCity = document.querySelector('#searchCity'); // Access the input element in header
const searchbtn = document.querySelector('#searchBtn'); // Access the search button in header
const logo = document.querySelector('#logo'); // Access the weather icon

const apiKey = "665e56b83e1a4f8fbaa104846252911"; // My Api key
const apiUrl = "https://api.weatherapi.com/v1/current.json?key="; // My api url

// A function which perform all te 
async function checkWeather(city) {
    if (!city) return;

    const response = await fetch(apiUrl + apiKey + `&q=${city}`);
    const data = await response.json();

    console.log(data);

    document.querySelector('#humidity').textContent = data.current.humidity + '%'; // Access humidity element and equal its value with the api humidity value
    document.querySelector('#temp').textContent = data.current.temp_c; // Access temp element and equal its value with the api temp_c
    document.querySelector('#windSpeed').textContent = data.current.wind_kph + 'km/h'; // Access wind element and equal its value with the api wind_kph
    document.querySelector('#countryName').textContent = data.location.country; // Access countryName element and equal its value with the api country
    document.querySelector('#cityName').textContent = data.location.name; // Access cityName element and equal its value with the api name (mostly capitals of country)

    // This if-elseif set icon/image according to condition
    if (data.current.temp_c < 0) {
        document.querySelector('#condition').textContent = 'snowstorm';
        logo.src = 'images/Snowstorm.png'
    }
    else if (data.current.temp_c < 7) {
        document.querySelector('#condition').textContent = 'icy rain';
        logo.src = 'images/icy.png'
    }
    else if (data.current.temp_c < 15) {
        document.querySelector('#condition').textContent = 'cloudy';
        logo.src = 'images/cloudy.png'
    }
    else if (data.current.temp_c < 22) {
        document.querySelector('#condition').textContent = 'partly sunny';
        logo.src = 'images/partlySunny.png'
    }
    else if (data.current.temp_c < 30) {
        document.querySelector('#condition').textContent = 'sunny';
        logo.src = 'images/sunny.png'
    }
    else {
        document.querySelector('#condition').textContent = 'hot';
        logo.src = 'images/veryHot.webp'
    }
}

searchbtn.addEventListener('click', () => {
    checkWeather(searchCity.value.trim());
});