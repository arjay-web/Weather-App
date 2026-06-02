import { weatherIconMap } from './icon.js';

const search = document.querySelector('#search-btn');
const input = document.querySelector('#location');
const content = document.querySelector('.content');

export function onSearch(callback) {
  search.addEventListener('click', () => {
    const location = input.value;
    callback(location);
  });
}

export function renderWeather(weather, weatherGif) {
  content.textContent = '';
  const weatherData = document.createElement('div');
  weatherData.classList.add('weather-data');

  const addressEl = document.createElement('h3');
  addressEl.classList.add('address');
  addressEl.textContent = weather.address;

  const temperatureEl = document.createElement('h1');
  temperatureEl.classList.add('temperature');
  temperatureEl.textContent = `${weather.temperature} °C`;

  const iconEl = document.createElement('i');
  const iconClass = weatherIconMap[weather.icon] || 'ti ti-cloud';
  iconEl.classList.add('weather-main-icon', ...iconClass.split(' '));

  const conditionsEl = document.createElement('p');
  conditionsEl.classList.add('conditions');
  conditionsEl.textContent = weather.conditions;

  const weatherDetails = document.createElement('div');
  weatherDetails.classList.add('weather-details');

  const feelslikeItem = document.createElement('div');
  feelslikeItem.classList.add('feelslike-item');
  const feelslikeLabel = document.createElement('p');
  feelslikeLabel.classList.add('detail-label');
  feelslikeLabel.textContent = 'FEELS LIKE';
  const feelslikeValue = document.createElement('p');
  feelslikeValue.classList.add('feelslike-value');
  feelslikeValue.textContent = `${weather.feelslike} °C`;

  const humidtyItem = document.createElement('div');
  humidtyItem.classList.add('humidity-item');
  const humidityLabel = document.createElement('p');
  humidityLabel.classList.add('detail-label');
  humidityLabel.textContent = 'HUMIDITY';
  const humidityValue = document.createElement('p');
  humidityValue.classList.add('humidity-value');
  humidityValue.textContent = `${weather.humidity} %`;

  const windItem = document.createElement('div');
  windItem.classList.add('wind-item');
  const windLabel = document.createElement('p');
  windLabel.classList.add('detail-label');
  windLabel.textContent = 'WIND SPEED';
  const windValue = document.createElement('p');
  windValue.classList.add('wind-value');
  windValue.textContent = weather.windspeed;

  const uvItem = document.createElement('div');
  uvItem.classList.add('uv-item');
  const uvLabel = document.createElement('p');
  uvLabel.classList.add('detail-label');
  uvLabel.textContent = 'UV INDEX';
  const uvValue = document.createElement('p');
  uvValue.classList.add('uv-value');
  uvValue.textContent = weather.uvindex;

  feelslikeItem.append(feelslikeLabel, feelslikeValue);
  humidtyItem.append(humidityLabel, humidityValue);
  windItem.append(windLabel, windValue);
  uvItem.append(uvLabel, uvValue);
  weatherDetails.append(feelslikeItem, humidtyItem, windItem, uvItem);
  weatherData.append(
    addressEl,
    temperatureEl,
    iconEl,
    conditionsEl,
    weatherDetails
  );

  const img = document.createElement('img');
  img.classList.add('gifWeather');
  img.src = weatherGif;

  const gifContainer = document.createElement('div');
  gifContainer.classList.add('gifContainer');

  gifContainer.append(img);

  content.append(weatherData, gifContainer);
}

export function renderError(message) {
  content.textContent = '';

  const errorBox = document.createElement('div');
  errorBox.classList.add('error-box');

  errorBox.textContent = message;

  content.appendChild(errorBox);
}

export function renderLoading() {
  content.textContent = '';

  const skeleton = document.createElement('div');
  skeleton.classList.add('weather-data', 'skeleton');

  skeleton.innerHTML = `
  <div class="address skeleton-address"></div>

  <div class="temperature skeleton-temp"></div>

  <div class="weather-main-icon skeleton-icon"></div>

  <div class="condition skeleton-condition"></div>
  <div class="weather-details">
      <div class="feelslike-item skeleton-card"></div>
      <div class="humidity-item skeleton-card"></div>
      <div class="wind-item skeleton-card"></div>
      <div class="uv-item skeleton-card"></div>
  </div>
`;

  content.append(skeleton);
}
