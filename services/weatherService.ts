// services/weatherService.ts
import { WeatherData } from '../types';

// Vite-style env variable
const WEATHER_API_KEY = (import.meta.env as any).VITE_WEATHER_API_KEY;

// Map OpenWeather "main" to an emoji icon
function mapWeatherIcon(main: string): string {
    switch (main.toLowerCase()) {
        case 'clear':
            return '☀️';
        case 'clouds':
            return '☁️';
        case 'rain':
        case 'drizzle':
            return '🌧️';
        case 'thunderstorm':
            return '⛈️';
        case 'snow':
            return '❄️';
        default:
            return '🌤️';
    }
}

/**
 * Fetch live weather by city name (e.g. "Bengaluru,IN")
 */
export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
    if (!WEATHER_API_KEY) {
        throw new Error('Weather API key missing. Set VITE_WEATHER_API_KEY in .env.local');
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
    )}&units=metric&appid=${WEATHER_API_KEY}`;

    const res = await fetch(url);
    if (!res.ok) {
        throw new Error('Failed to fetch weather data');
    }

    const data = await res.json();

    const main = data.weather?.[0]?.main || '';
    const description = data.weather?.[0]?.description || 'No description';

    const currentTemp = data.main?.temp ?? 0;
    const humidity = data.main?.humidity ?? 0;

    // For now, we’ll create a simple fake forecast from current data.
    // Later you can call /forecast API for real multi-day predictions.
    const weatherData: WeatherData = {
        current: {
            temp: currentTemp,
            humidity,
            description,
            icon: mapWeatherIcon(main),
        },
        forecast: [
            {
                day: 'Tomorrow',
                temp: currentTemp + 1,
                description,
                icon: mapWeatherIcon(main),
            },
            {
                day: 'Day after',
                temp: currentTemp - 1,
                description,
                icon: mapWeatherIcon(main),
            },
            {
                day: 'In 3 days',
                temp: currentTemp,
                description,
                icon: mapWeatherIcon(main),
            },
        ],
    };

    return weatherData;
}

/**
 * Get user's location using geolocation API
 */
export function getUserLocation(): Promise<{ lat: number, lon: number }> {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            return reject(new Error("Geolocation not supported"));
        }

        navigator.geolocation.getCurrentPosition(
            pos => {
                resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude });
            },
            err => {
                console.error('Geolocation error:', err);
                let errorMsg = "Location access failed";
                switch (err.code) {
                    case err.PERMISSION_DENIED:
                        errorMsg = "Location permission denied";
                        break;
                    case err.POSITION_UNAVAILABLE:
                        errorMsg = "Location information unavailable";
                        break;
                    case err.TIMEOUT:
                        errorMsg = "Location request timed out";
                        break;
                }
                reject(new Error(errorMsg));
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 300000 // 5 minutes
            }
        );
    });
}

/**
 * Fetch live weather by coordinates (lat, lon)
 */
export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
    if (!WEATHER_API_KEY) {
        throw new Error('Weather API key missing. Set VITE_WEATHER_API_KEY in .env.local');
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`;

    const res = await fetch(url);
    if (!res.ok) {
        throw new Error('Weather fetch failed');
    }

    const data = await res.json();

    const main = data.weather?.[0]?.main || '';
    const description = data.weather?.[0]?.description || 'No description';

    const currentTemp = data.main?.temp ?? 0;
    const humidity = data.main?.humidity ?? 0;

    // Simple forecast from current data
    const weatherData: WeatherData = {
        current: {
            temp: currentTemp,
            humidity,
            description,
            icon: mapWeatherIcon(main),
        },
        forecast: [
            {
                day: 'Tomorrow',
                temp: currentTemp + 1,
                description,
                icon: mapWeatherIcon(main),
            },
            {
                day: 'Day after',
                temp: currentTemp - 1,
                description,
                icon: mapWeatherIcon(main),
            },
            {
                day: 'In 3 days',
                temp: currentTemp,
                description,
                icon: mapWeatherIcon(main),
            },
        ],
    };

    return weatherData;
}

export const getLiveWeatherByCity = async (city: string) => {
  const API_KEY = (import.meta.env as any).VITE_WEATHER_API_KEY;

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!res.ok) {
    throw new Error("Weather not found");
  }

  const data = await res.json();

  return {
    location: data.name,
    temperature: data.main.temp,
    humidity: data.main.humidity,
    description: data.weather[0].description,
  };
};
