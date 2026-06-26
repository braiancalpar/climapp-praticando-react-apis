import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/Forecast";
import "./App.css";
import Loading from "./components/Loading";
import { useLocalWeather } from "./hooks/useLocalWeather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const { weather, loading, error } = useLocalWeather();

  return (
    <div className="app-container">
      <SearchBar />
      {loading ? (
        <Loading />
      ) : weather ? (
        <>
          <h1>
            {weather.city}{" "}
            <span>
              Nascer do Sol: {weather.sunrise} | Pôr do Sol: {weather.sunset}
            </span>
          </h1>
          <WeatherCard weather={weather} />
          <ForecastList forecasts={weather.forecast.slice(0, 3)} />
        </>
      ) : (
        <p>{error}</p>
      )}
    </div>
  );
}

export default App;
