import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Message, Role, Language, ModalType, Expense, CropPrice, WeatherData, NewsArticle, ChatSession } from './types';
import { SUPPORTED_LANGUAGES, UI_TRANSLATIONS, MOCK_WEATHER_DATA, MOCK_CROP_PRICES, MOCK_NEWS, GEMINI_SYSTEM_INSTRUCTION } from './constants';
import useLocalStorage from './hooks/useLocalStorage';
import LanguageSelector from './components/LanguageSelector';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import WeatherModal from './components/modals/WeatherModal';
import MarketPricesModal from './components/modals/MarketPricesModal';
import BudgetModal from './components/modals/BudgetModal';
import NewsModal from './components/modals/NewsModal';
import HistoryModal from './components/modals/HistoryModal';
import DraggableRupeeButton from './components/DraggableRupeeButton';
import { processChat } from './services/processChat';
import { fetchLatestNews } from './services/newsService';
import { fetchWeatherByCity, getLiveWeatherByCity } from './services/weatherService';

const App: React.FC = () => {
    const messageId = useRef(0);
    const [language, setLanguage] = useLocalStorage<Language | null>('farmer-chat-lang', null);
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [activeModal, setActiveModal] = useState<ModalType | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [news, setNews] = useState<NewsArticle[]>(MOCK_NEWS);
    const [chatSessions, setChatSessions] = useLocalStorage<ChatSession[]>('farmer-chat-sessions', []);
    const [isChangingLanguage, setIsChangingLanguage] = useState(false);
    const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [isWeatherLoading, setIsWeatherLoading] = useState(false);
    const [weatherError, setWeatherError] = useState<string | null>(null);

    const translations = language ? UI_TRANSLATIONS[language.code] : UI_TRANSLATIONS.en;

    const handleSendMessage = async (text: string, imageData: string | null = null) => {
        if (!text.trim() && !imageData) return;

        const userMessage: Message = {
            id: messageId.current++,
            role: Role.USER,
            text,
            image: imageData,
        };
        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        setIsLoading(true);

        try {
            const botResponseText = await processChat(text, messages, language?.name || 'English', imageData);

            const botMessage: Message = {
                id: messageId.current++,
                role: Role.BOT,
                text: botResponseText,
            };
            const finalMessages = [...updatedMessages, botMessage];
            setMessages(finalMessages);

            // Speak the bot response
            // await speakText(botResponseText, language?.code || 'en');

            // Auto-save the session after each complete conversation
            const sessionId = currentSessionId || new Date().toISOString();
            const newSession: ChatSession = {
                id: sessionId,
                messages: finalMessages,
                language: language?.name || 'English',
                timestamp: new Date().toISOString(),
            };
            
            if (currentSessionId) {
                // Update existing session
                setChatSessions(prev => prev.map(s => s.id === currentSessionId ? newSession : s));
            } else {
                // Create new session
                setChatSessions(prev => [...prev, newSession]);
                setCurrentSessionId(sessionId);
            }

        } catch (error) {
            console.error("Error processing chat:", error);
            const errorMessage: Message = {
                id: messageId.current++,
                role: Role.BOT,
                text: translations.errorMessage,
            };
            const finalMessages = [...updatedMessages, errorMessage];
            setMessages(finalMessages);

            // Auto-save even error sessions
            const sessionId = currentSessionId || new Date().toISOString();
            const newSession: ChatSession = {
                id: sessionId,
                messages: finalMessages,
                language: language?.name || 'English',
                timestamp: new Date().toISOString(),
            };
            
            if (currentSessionId) {
                // Update existing session
                setChatSessions(prev => prev.map(s => s.id === currentSessionId ? newSession : s));
            } else {
                // Create new session
                setChatSessions(prev => [...prev, newSession]);
                setCurrentSessionId(sessionId);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleLanguageSelect = async (lang: Language) => {
        setLanguage(lang);
        if (!isChangingLanguage) {
            setMessages([]); // Reset chat only on initial selection
        }
        setIsChangingLanguage(false);
        // Fetch latest news for the selected language
        try {
            const latestNews = await fetchLatestNews(lang.name);
            setNews(latestNews.length > 0 ? latestNews : MOCK_NEWS);
        } catch (error) {
            console.error('Error fetching news:', error);
            setNews(MOCK_NEWS);
        }
    };

    const handleClearChat = () => {
        if (window.confirm(translations.clearChatConfirm)) {
            // Don't save again since sessions are auto-saved now
            setMessages([]);
            setCurrentSessionId(null); // Reset current session
        }
    };

    const handleNewChat = () => {
        // Save current chat to history if there are messages
        if (messages.length > 0) {
            const newSession: ChatSession = {
                id: new Date().toISOString(),
                messages: [...messages],
                language: language?.name || 'English',
                timestamp: new Date().toISOString(),
            };
            setChatSessions(prev => [...prev, newSession]);
        }
        // Start new chat
        setMessages([]);
        setCurrentSessionId(null);
    };

    const handleLoadSession = (session: ChatSession) => {
        setMessages(session.messages);
        setCurrentSessionId(session.id); // Set current session ID
        setActiveModal(null); // Close history modal
    };

    const handleDeleteSession = (id: string) => {
        if (window.confirm('Are you sure you want to delete this chat session?')) {
            setChatSessions(chatSessions.filter(s => s.id !== id));
        }
    };

    const handleLanguageChange = () => {
        setIsChangingLanguage(true);
        setActiveModal(ModalType.LANGUAGE);
    };

    const handleShowWeather = async () => {
        // For now we can hard-code a city or later take user input
        const city = 'Bengaluru,IN'; // TODO: replace with user-selected location

        setWeatherError(null);
        setIsWeatherLoading(true);

        try {
            const liveWeather = await fetchWeatherByCity(city);
            setWeatherData(liveWeather);
            setActiveModal(ModalType.WEATHER);
        } catch (error: any) {
            console.error('Error fetching live weather:', error);
            setWeatherError(error.message || 'Failed to fetch live weather');
            // Optional: still open the modal with mock data as fallback
            setWeatherData(MOCK_WEATHER_DATA);
            setActiveModal(ModalType.WEATHER);
        } finally {
            setIsWeatherLoading(false);
        }
    };

    const renderModal = () => {
        switch (activeModal) {
            case ModalType.WEATHER:
                return <WeatherModal weatherData={weatherData || MOCK_WEATHER_DATA} onClose={() => setActiveModal(null)} translations={translations} />;
            case ModalType.MARKET_PRICES:
                return <MarketPricesModal onClose={() => setActiveModal(null)} translations={translations} language={language?.name || 'English'} />;
            case ModalType.BUDGET:
                return <BudgetModal onClose={() => setActiveModal(null)} translations={translations} />;
            case ModalType.NEWS:
                return <NewsModal articles={news} onClose={() => setActiveModal(null)} translations={translations} />;
            case ModalType.HISTORY:
                return <HistoryModal sessions={chatSessions} onClose={() => setActiveModal(null)} translations={translations} onLoadSession={handleLoadSession} onDeleteSession={handleDeleteSession} />;
            case ModalType.LANGUAGE:
                return (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                            <h2 className="text-2xl font-bold text-green-800 mb-4">Select Language</h2>
                            <LanguageSelector languages={SUPPORTED_LANGUAGES} onSelect={(lang) => { handleLanguageSelect(lang); setActiveModal(null); }} />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    if (!language) {
        return <LanguageSelector languages={SUPPORTED_LANGUAGES} onSelect={handleLanguageSelect} />;
    }

    return (
        <div className="flex h-screen w-screen bg-green-50 text-gray-800 font-sans antialiased overflow-hidden">
            <Sidebar
                isOpen={isSidebarOpen}
                setIsOpen={setSidebarOpen}
                setActiveModal={setActiveModal}
                translations={translations}
            />
            <main className="flex flex-col flex-1 h-full transition-all duration-300">
                <Header
                    toggleSidebar={() => setSidebarOpen(!isSidebarOpen)}
                    showWeather={handleShowWeather}
                    clearChat={handleClearChat}
                    newChat={handleNewChat}
                    changeLanguage={handleLanguageChange}
                    translations={translations}
                />
                <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[url('/images/farm-background.jpg')] bg-cover bg-center bg-fixed">
                    <ChatWindow
                        messages={messages}
                        isLoading={isLoading}
                        translations={translations}
                        languageCode={language?.code || 'en'}
                    />
                </div>
                <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} translations={translations} language={language?.name || 'English'} />
                
                {/* Draggable Rupee Button */}
                <DraggableRupeeButton onClick={() => setActiveModal(ModalType.MARKET_PRICES)} />
            </main>
            {activeModal && renderModal()}
        </div>
    );
};

export default App;