import { fetchWeather, fetchGIF } from './api.js';
import { weatherGifMap } from './icon.js';

export async function getWeather(location) {
  try {
    const data = await fetchWeather(location);

    return {
      temperature: data.temperature,
      feelslike: data.feelslike,
      conditions: data.conditions,
      icon: data.icon,
      humidity: data.humidity,
      uvindex: data.uvindex,
      windspeed: data.windspeed,
      address: data.address,
    };
  } catch (error) {
    if (error.message === 'LOCATION_NOT_FOUND') {
      throw new Error('Could not find that location', { cause: error });
    }
    throw new Error('Something went wrong.', { cause: error });
  }
}

export async function getWeatherGif(icon) {
  const query = weatherGifMap[icon] ?? 'weather anime';

  const gif = await fetchGIF(query);

  return gif;
}
