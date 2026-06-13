import { useEffect, useState } from "react";
import './App.css';
//Import Components
import SearchBar from "./components/SearchBar";
import { searchCities, getWeatherData  } from "./services/weatherService";
import  WeatherCard  from "./components/WeatherCard"; 
import SelectedWeatherCard  from "./components/SelectedWeatherCard";
import LoadingComponent from "./components/LoadingComponent";
import BubbleBackground from "./components/BubbleBackground";

function App() {

  const [cities, setCities] = useState([]); // State to store the list of cities returned from the search
  const [selectedCity, setSelectedCity] = useState(null); // State to store the city that the user has selected from the search results
  const [weather, setWeather] = useState(null); // State to store the weather data for the selected city
  const [loading, setLoading] = useState(false); // State to indicate whether the app is currently loading data

 /* useEffect(() => {

    /*const loadWeather = async () => {
      try {
        const cities = await searchCities('Granada');
        setCities(cities.results);
        console.log(cities.results);

      } catch (error) {
        console.error('Error loading weather data:', error);
      }
    };

    loadWeather();
  }, []);*/

  // This function is used when the user searches for a city. 
  // It calls the searchCities function and updates the cities state with the results
  const handleSearch = async (city) => { 
    try {
      const citiesData = await searchCities(city);
      setCities(citiesData.results || []);
      console.log(citiesData.results);
    } catch (error) {
      console.error('Error searching cities:', error);
    }
  };

  // This function is used when the user selects a city from the search results. 
  // It updates the selectedCity state and calls the getWeatherData function to fetch the weather data for that city, 
  // which is then stored in the weather state
  const handleCitySelect = async (city) => {
    try {
      setLoading(true);
      
      console.log('Selected city:', city);
      setSelectedCity(city);

      const weatherData = await getWeatherData(
       city.latitude, 
       city.longitude
      );

      setWeather(weatherData);
      console.log('Weather data:', weatherData);



    } catch (error) {
      console.error('Error fetching weather data:', error);
    } finally {
      setLoading(false);
    }

    
  }

  //function to handle the back button in the SelectedWeatherCard component, which resets the selectedCity and weather states to null, allowing the user to go back to the search results
  const handleBack = () => {
    setSelectedCity(null);
    setWeather(null);
  }

  return (
    <>
        <BubbleBackground />
        <div className="results-container">
           <h1 className="frutiger-title-main"> Weather App </h1>
          {!selectedCity && (<SearchBar onSearch={handleSearch} />)}
          {loading ? (
            <LoadingComponent />
          ) : weather ? (
            <SelectedWeatherCard cityData={selectedCity} weatherData={weather} onBack={handleBack} />
          ) : (
            <WeatherCard cities={cities} onSelectedCity={handleCitySelect} />
          )}
        </div>
         
    </>
  )
}

export default App
