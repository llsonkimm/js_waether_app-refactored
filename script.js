const cityName = document.querySelector("input")
const API_KEY = '0683590a46059dabfea38ce9734cbfdd';
const URL_Path = 'https://api.openweathermap.org/data/2.5';
const geoCODE = 'http://api.openweathermap.org/geo/1.0/direct?q=';
const specificCountry = `{city name},{state code},{country code}&limit={limit}&appid={API key}`
const currentWeatherURL = `current?lat={lat}&lon={lon}&appid=${API_KEY}`;

const currentWeatherData = async () => {
    let response = await fetch(URL_Path + currentWeatherURL);
    let data = response.json();

    console.log(data)
}

currentWeatherData();