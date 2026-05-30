const API_KEY = 'VHELWLVANBH644ZKLRT6DA3QL';
export async function fetchWeather(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=${API_KEY}&contentType=json`
    );

    if (!response.ok) {
      throw new Error('API request failed');
    }

    const data = await response.json();
    const currentConditions = data.currentConditions;

    const temperature = currentConditions.temp;
    const feelslike = currentConditions.feelslike;
    const conditions = currentConditions.conditions;
    const icon = currentConditions.icon;
    const address = data.address;

    return {
      temperature,
      feelslike,
      conditions,
      icon,
      address,
    };
  } catch (err) {
    console.error('Something went wrong:', err);
  }
}

fetchWeather('tads');
