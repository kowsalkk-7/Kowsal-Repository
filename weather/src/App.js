import { useState } from 'react';
import {
  WiHumidity, WiStrongWind, WiSunrise, WiSunset, WiThermometer
} from 'react-icons/wi';

const App = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState('');

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  const searchCities = async (input) => {
    setQuery(input);
    if (input.length < 2) return setSuggestions([]);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${input}&limit=5&appid=${API_KEY}`
      );
      const data = await res.json();
      setSuggestions(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWeather = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod === 200) {
        setWeather(data);
        setError('');
      } else {
        setWeather(null);
        setError('Weather data not found.');
      }
    } catch (e) {
      console.error(e);
      setError('Something went wrong.');
    }
  };

  const fetchForecast = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      const daily = data.list.filter((_, index) => index % 8 === 0);
      setForecast(daily);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelect = (city) => {
    setQuery(`${city.name}, ${city.country}`);
    setSuggestions([]);
    fetchWeather(city.lat, city.lon);
    fetchForecast(city.lat, city.lon);
  };

  const getWeatherClass = (condition, isDay = true) => {
    const c = condition.toLowerCase();
    if (!isDay) return 'bg-dark text-light';
    switch (c) {
      case 'clear':
        return 'bg-warning-subtle';
      case 'clouds':
        return 'bg-secondary-subtle';
      case 'rain':
      case 'drizzle':
        return 'bg-info-subtle';
      case 'thunderstorm':
        return 'bg-dark text-light';
      case 'snow':
        return 'bg-light';
      case 'haze':
      case 'fog':
      case 'mist':
        return 'bg-muted text-dark';
      default:
        return 'bg-light';
    }
  };

  const isDayTime = () => {
    if (!weather) return true;
    const now = weather.dt;
    return now >= weather.sys.sunrise && now <= weather.sys.sunset;
  };

  return (
    <div className="main-wrapper py-5">
      <div className="weather-card mx-auto shadow rounded-4 p-4">
        <h2 className="text-center mb-4">🌤️ Weather Dashboard</h2>

        <div className="position-relative mb-3">
          <input
            type="text"
            className="form-control rounded-pill"
            placeholder="Enter city..."
            value={query}
            onChange={(e) => searchCities(e.target.value)}
          />
          {suggestions.length > 0 && (
            <ul className="list-group position-absolute w-100 z-3 mt-1 suggestions-dropdown">
              {suggestions.map((city, index) => (
                <li
                  key={index}
                  className="list-group-item list-group-item-action"
                  onClick={() => handleSelect(city)}
                >
                  {city.name}, {city.state ? `${city.state}, ` : ''}{city.country}
                </li>
              ))}
            </ul>
          )}
        </div>

        {error && <p className="text-danger text-center">{error}</p>}

        {weather && (
          <div className={`card border-0 mt-3 p-3 rounded-4 animated fade-in ${getWeatherClass(weather.weather[0].main, isDayTime())}`}>
            <h4 className="text-center">{weather.name}, {weather.sys.country}</h4>
            <div className="text-center my-2">
              <img
                src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                alt={weather.weather[0].description}
              />
              <h5>{weather.weather[0].main}</h5>
              <h3 className="fw-bold">{weather.main.temp}°C</h3>
              <p className="text-muted">Feels like {weather.main.feels_like}°C</p>
            </div>

            <div className="row text-center">
              <div className="col">
                <WiHumidity size={30} />
                <div>{weather.main.humidity}%</div>
              </div>
              <div className="col">
                <WiStrongWind size={30} />
                <div>{weather.wind.speed} m/s</div>
              </div>
              <div className="col">
                <WiThermometer size={30} />
                <div>{weather.main.pressure} hPa</div>
              </div>
              <div className="col">
                <WiSunrise size={30} />
                <div>{new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</div>
              </div>
              <div className="col">
                <WiSunset size={30} />
                <div>{new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</div>
              </div>
            </div>
          </div>
        )}

        {forecast.length > 0 && (
          <div className="mt-5">
            <h5 className="text-center fw-bold mb-4">5-Day Forecast</h5>
            <div className="forecast-row d-flex overflow-auto gap-3">
              {forecast.map((item, idx) => (
                <div
                  key={idx}
                  className={`forecast-card text-center p-3 rounded-4 shadow-sm ${getWeatherClass(
                    item.weather[0].main
                  )}`}
                >
                  <div className="fw-bold mb-1">
                    {new Date(item.dt_txt).toLocaleDateString('en-IN', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </div>
                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                    alt={item.weather[0].main}
                    width="50"
                  />
                  <div className="mt-2 fw-semibold fs-6">{Math.round(item.main.temp)}°C</div>
                  <small className="fs-6">{item.weather[0].main}</small>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;
