import { onSearch, renderWeather, renderError } from './dom.js';
import { getWeather } from './weather.js';
import './style.css';
import '@tabler/icons-webfont/dist/tabler-icons.min.css';

onSearch(async (location) => {
  try {
    const weather = await getWeather(location);
    console.log(weather);
    renderWeather(weather);
  } catch (error) {
    renderError(error);
  }
});
