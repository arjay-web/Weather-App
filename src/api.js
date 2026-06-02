const API_KEY = 'VHELWLVANBH644ZKLRT6DA3QL';
const GIF_API = 'B2ZJqQoK8fuLa6xjmp02wNwKGJecBd0R';
export async function fetchWeather(location) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=${API_KEY}&contentType=json`
  );

  if (response.status === 400) {
    throw new Error('LOCATION_NOT_FOUND');
  }

  if (response.status === 401) {
    throw new Error('INVALID_API_KEY');
  }

  if (!response.ok) {
    throw new Error('WEATHER_SERVICE_ERROR');
  }

  const data = await response.json();

  const currentConditions = data.currentConditions;
  const temperature = currentConditions.temp;
  const feelslike = currentConditions.feelslike;
  const conditions = currentConditions.conditions;
  const icon = currentConditions.icon;
  const humidity = currentConditions.humidity;
  const uvindex = currentConditions.uvindex;
  const windspeed = currentConditions.windspeed;
  const address = data.resolvedAddress;
  return {
    temperature,
    feelslike,
    conditions,
    icon,
    humidity,
    uvindex,
    windspeed,
    address,
  };
}

export async function fetchGIF(query) {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/translate?api_key=${GIF_API}&s=${query}`
  );

  const data = await response.json();

  const gif = data.data.images.original.url;

  return gif;
}
