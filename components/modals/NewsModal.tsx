
import React from 'react';
import { NewsArticle, UITranslations } from '../../types';

interface NewsModalProps {
    articles: NewsArticle[];
    onClose: () => void;
    translations: UITranslations;
}

const NewsModal: React.FC<NewsModalProps> = ({ articles, onClose, translations }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl animate-fade-in-up">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-green-800">{translations.agriNews}</h2>
                </div>
                <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
                    {articles.map((article, index) => (
                        <div key={index} className="p-4 border rounded-lg hover:bg-gray-50">
                            <a href={article.link} target="_blank" rel="noopener noreferrer">
                                <h3 className="font-bold text-lg text-green-700 hover:underline">{article.title}</h3>
                                <p className="text-gray-600 mt-1">{article.summary}</p>
                                <p className="text-xs text-gray-400 mt-2">{article.date}</p>
                            </a>
                        </div>
                    ))}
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

export default NewsModal;
