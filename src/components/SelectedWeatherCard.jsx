import "../App.css";
import Button from "./Button";

export default function SelectedWeatherCard({ cityData, weatherData, onBack }) {
    const today = new Date().toISOString().split("T")[0];
    const todayIndex = weatherData.daily.time.findIndex(date => date === today);
    const todayUVIndex = weatherData.daily.uv_index_max[todayIndex];

    //console.log("UV Index for today:", todayUVIndex);

    return (
        <div className="frutiger-card">
            <h2 className="frutiger-title-sub">{cityData.name}, {cityData.admin1}, {cityData.country }</h2>
            <div className="weather-info">
                <p><span style={{ fontWeight: 'bold' }}>{weatherData.current.is_day === 1 ? "Day ☀️" : "Night 🌙"}</span></p>
                <p><span style={{ fontWeight: 'bold' }}>Temperature:</span> {weatherData.current.temperature_2m} °C</p>
                <p><span style={{ fontWeight: 'bold' }}>Feels Like:</span> {weatherData.current.apparent_temperature} °C</p>
                <p><span style={{ fontWeight: 'bold' }}>Humidity:</span> {weatherData.current.relative_humidity_2m} %</p>
                <p><span style={{ fontWeight: 'bold' }}>UV Index:</span> {todayUVIndex}</p>
                <p><span style={{ fontWeight: 'bold' }}>Wind Speed:</span> {weatherData.current.wind_speed_10m} km/h</p>
            </div>

            <Button text="Back" onClick={onBack} />

        </div>
    )

}