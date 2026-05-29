
import React from 'react';
import { WeatherData, UITranslations } from '../../types';

interface WeatherModalProps {
    weatherData: WeatherData;
    onClose: () => void;
    translations: UITranslations;
}

const WeatherModal: React.FC<WeatherModalProps> = ({ weatherData, onClose, translations }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg animate-fade-in-up">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-green-800">{translations.weatherForecast}</h2>
                </div>
                <div className="p-6">
                    <div className="bg-blue-100 rounded-lg p-4 mb-6 text-center">
                        <h3 className="font-semibold text-lg text-blue-800 mb-2">{translations.currentWeather}</h3>
                        <div className="text-6xl mb-2">{weatherData.current.icon}</div>
                        <p className="text-3xl font-bold text-blue-900">{weatherData.current.temp}°C</p>
                        <p className="text-blue-700">{weatherData.current.description}</p>
                        <p className="text-sm text-blue-600 mt-1">{translations.humidity}: {weatherData.current.humidity}%</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        {weatherData.forecast.map((day, index) => (
                            <div key={index} className="bg-gray-100 rounded-lg p-3">
                                <h4 className="font-semibold text-gray-700">{day.day}</h4>
                                <div className="text-4xl my-2">{day.icon}</div>
                                <p className="font-bold text-gray-800">{day.temp}°C</p>
                                <p className="text-sm text-gray-600">{day.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-4 bg-gray-50 text-right rounded-b-lg">
                    <button onClick={onClose} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                        {translations.close}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WeatherModal;
