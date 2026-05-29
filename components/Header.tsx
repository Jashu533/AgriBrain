
import React from 'react';
import { UITranslations } from '../types';

interface HeaderProps {
    toggleSidebar: () => void;
    showWeather: () => void;
    clearChat: () => void;
    newChat: () => void;
    changeLanguage: () => void;
    translations: UITranslations;
}

const MenuIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const WeatherIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
);

const ClearIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const LanguageIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
    </svg>
);

const PlusIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
);

const Header: React.FC<HeaderProps> = ({ toggleSidebar, showWeather, clearChat, newChat, changeLanguage, translations }) => {
    return (
        <header className="flex items-center justify-between p-4 bg-white shadow-md z-10">
            <button onClick={toggleSidebar} className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
                <MenuIcon />
            </button>
            <h1 className="text-xl font-bold text-green-800 text-center flex-1 mx-4">
                {translations.appName}
            </h1>
            <div className="flex items-center space-x-2">
                <button
                    onClick={newChat}
                    className="p-2 rounded-full hover:bg-green-100 text-green-600 hover:text-green-700"
                    title="New Chat"
                >
                    <PlusIcon />
                </button>
                <button
                    onClick={changeLanguage}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
                    title="Change Language"
                >
                    <LanguageIcon />
                </button>
                <button
                    onClick={clearChat}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
                    title={translations.clearChat}
                >
                    <ClearIcon />
                </button>
                <button
                    onClick={showWeather}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
                    title={translations.weather}
                >
                    <WeatherIcon />
                </button>
            </div>
        </header>
    );
};

export default Header;
