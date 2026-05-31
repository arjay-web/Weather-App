import { onSearch } from './dom.js';
import { getWeather } from './weather.js';
import './style.css';
import '@tabler/icons-webfont/dist/tabler-icons.min.css';

onSearch(async (location) => {
  const weather = await getWeather(location);
  console.log(weather);
});
