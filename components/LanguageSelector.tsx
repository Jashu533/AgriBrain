
import React from 'react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../constants';

interface LanguageSelectorProps {
    languages: Language[];
    onSelect: (language: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ languages, onSelect }) => {
    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-br from-green-200 to-yellow-200">
            <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-2xl text-center">
                <h1 className="text-3xl font-bold text-green-800">
                    {UI_TRANSLATIONS.en.appName}
                </h1>
                <h2 className="text-xl text-gray-600">
                    {UI_TRANSLATIONS.en.selectLanguage}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => onSelect(lang)}
                            className="p-4 text-lg font-semibold text-green-700 bg-green-100 rounded-lg hover:bg-green-200 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                            {lang.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LanguageSelector;
