import './api.js';
import { fetchWeather } from './api.js';

export async function getWeather(location) {
  const data = await fetchWeather(location);

  return {
    temperature: data.temperature,
    feelslike: data.feelslike,
    conditions: data.conditions,
    icon: data.icon,
    humidty: data.humidity,
    uvindex: data.uvindex,
    windspeed: data.windspeed,
    address: data.address,
  };
}
