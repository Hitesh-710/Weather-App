import { weatherData } from "./script";
let isCelsius = false;
function fetchData(city) {
  return new Promise(function (resolve, reject) {
    fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=K2C2T8CMNQP6MYX4GUA7487NN`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        const usefulData = {
          location: data.resolvedAddress,
          timezone: data.timezone,
          temperatureF: data.currentConditions?.temp,
          feelsLike: data.currentConditions?.feelslike,
          humidity: data.currentConditions?.humidity,
          condition: data.currentConditions?.conditions,
          icon: data.currentConditions?.icon,
        };

        resolve(usefulData);
      })
      .catch((err) => reject(err));
  });
}

function toCelcius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function displayToggleBtn() {
  const btn = document.getElementById("toggleBtn");
  btn.style.display = "block";
}

function displayData() {
  const tempElement = document.getElementById("temp");
  const cityElement = document.getElementById("city");
  const toggleButton = document.getElementById("toggleBtn");
  const humidityElement = document.getElementById("humidity");
  const iconElement = document.getElementById("icon");
  const conditionElement = document.getElementById("condition");
  const container = document.getElementById("section-2");

  container.style.display = 'flex';
  cityElement.textContent = weatherData.location;
  humidityElement.textContent = `${weatherData.humidity}%`;
  conditionElement.textContent = weatherData.condition;

  const iconName = weatherData.icon;
  const iconUrl = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/58c79610addf3d4d91471abbb95b05e96fb43019/SVG/4th%20Set%20-%20Color/${iconName}.svg`;
  iconElement.style.display = 'block';
  iconElement.src = iconUrl;

  if (!isCelsius) {
    tempElement.textContent = `${weatherData.temperatureF.toFixed(1)} °F`;
    toggleButton.textContent = "Switch to °C";
  } else {
    const tempC = toCelcius(weatherData.temperatureF);
    tempElement.textContent = `${tempC.toFixed(1)} °C`;
    toggleButton.textContent = "Switch to °F";
  }
}

document.getElementById("toggleBtn").addEventListener("click", () => {
  isCelsius = !isCelsius;
  displayData();
});

function onError(err) {
  console.log(`Error: ${err}`);
}

export { fetchData, displayData, onError, displayToggleBtn };
