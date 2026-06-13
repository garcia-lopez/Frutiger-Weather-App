import "../App.css";

export default function WeatherCard({cities, onSelectedCity}) {
    return (
        <div className="frutiger-card">
            {cities.length > 0 && <h2 className="frutiger-title-sub">Results</h2>}
            {
                cities.map((city) => (
                    <div 
                       key={city.id}
                       onClick={() => onSelectedCity(city)}
                       className="city-item"
                    > 
                    {city.name}, {city.admin1}, {city.country}
                    </div>
                ))
            }
        </div>
    );
}