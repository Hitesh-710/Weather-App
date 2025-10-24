// Entry js file
import "./style.css"
export let weatherData = null;
const city = document.getElementById('location');
const submitBtn = document.getElementById('submitBtn');
import {fetchData,displayData,onError,displayToggleBtn } from './weatherapi.js';

submitBtn.onclick = () => {
    fetchData(city.value)
    .then(data => {
        weatherData = data;
        console.log(weatherData)
        displayData();
        displayToggleBtn();
    })
    .catch(onError)
}
