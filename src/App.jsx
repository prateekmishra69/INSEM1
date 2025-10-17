import React, { useState } from 'react';


function App() {
const [city, setCity] = useState('');
const [weather, setWeather] = useState(null);


const fetchWeather = async () => {
if (!city) return;
try {
// Replace with real API call to OpenWeatherMap
const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_REAL_API_KEY&units=metric`);
const data = await response.json();
if (data.main) {
setWeather({
temperature: data.main.temp,
humidity: data.main.humidity,
condition: data.weather[0].main,
});
} else {
setWeather(null);
}
} catch (error) {
console.error('Error fetching weather:', error);
}
};


const handleSubmit = (e) => {
e.preventDefault();
fetchWeather();
};


return (
<div className="min-h-screen flex flex-col items-center justify-center p-4">
<h1 className="text-3xl font-bold mb-4">Weather App</h1>
<form onSubmit={handleSubmit} className="mb-4">
<input
type="text"
value={city}
onChange={(e) => setCity(e.target.value)}
placeholder="Enter city name"
className="border p-2 rounded mr-2"
/>
<button type="submit" className="border p-2 rounded">Get Weather</button>
</form>
{weather && (
<div className="text-center">
<p>Temperature: {weather.temperature} °C</p>
<p>Humidity: {weather.humidity} %</p>
<p>Condition: {weather.condition}</p>
</div>
)}
</div>
);
}


export default App;