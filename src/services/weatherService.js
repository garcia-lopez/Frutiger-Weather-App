export const getWeatherData = async (lat, lon) => {
    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=uv_index_max,uv_index_clear_sky_max,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,relative_humidity_2m,rain,precipitation_probability,precipitation&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m`
            //`https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=uv_index_max,uv_index_clear_sky_max,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,relative_humidity_2m,rain,precipitation_probability,precipitation&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code`
            //`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`
        );

        if (!response.ok) {
            throw new Error('City not found');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        throw error;
    }
}


export const searchCities = async (city) => {
  const response = await fetch(
     `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`
  );

  if (!response.ok) {
    throw new Error("Error al buscar ciudades");
  }

  return await response.json();
};