import { onSearch, renderWeather, renderError, renderLoading } from './dom.js';
import { getWeather, getWeatherGif } from './weather.js';
import './style.css';
import '@tabler/icons-webfont/dist/tabler-icons.min.css';

onSearch(async (location) => {
  renderLoading();
  try {
    const weather = await getWeather(location);
    const weatherGif = await getWeatherGif(weather.icon);
    renderWeather(weather, weatherGif);
  } catch (error) {
    renderError(error);
  }
});
