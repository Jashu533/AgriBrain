
import React, { useEffect, useRef } from 'react';
import { Message, UITranslations } from '../types';
import MessageComponent from './Message';

interface ChatWindowProps {
    messages: Message[];
    isLoading: boolean;
    translations: UITranslations;
    // ✅ NEW: pass current language code (en, hi, kn, te, es)
    languageCode: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, translations, languageCode }) => {
    const endOfMessagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    return (
        <div className="space-y-4">
            {messages.length === 0 && (
                <MessageComponent
                    message={{
                        id: 0,
                        role: 'model',
                        text: translations.welcomeMessage,
                    }}
                    // ✅ Pass languageCode to welcome message too
                    languageCode={languageCode}
                />
            )}
            {messages.map((msg) => (
                <MessageComponent
                    key={msg.id}
                    message={msg}
                    // ✅ Pass languageCode to every message
                    languageCode={languageCode}
                />
            ))}
            {isLoading && (
                <div className="flex justify-start">
                    <div className="bg-gray-200 rounded-lg p-3 max-w-lg">
                        <div className="flex items-center space-x-2">
                           <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                           <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div>
                           <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
                        </div>
                    </div>
                </div>
            )}
            <div ref={endOfMessagesRef} />
        </div>
    );
};

export default ChatWindow;
