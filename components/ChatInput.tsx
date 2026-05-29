
import React, { useState, useRef } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { UITranslations } from '../types';

interface ChatInputProps {
    onSendMessage: (text: string, imageBase64: string | null) => void;
    isLoading: boolean;
    translations: UITranslations;
    language: string;
}

const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
    </svg>
);

const ImageIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
);

const MicIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a4 4 0 00-4 4v6a4 4 0 008 0V5a4 4 0 00-4-4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v1a7 7 0 01-14 0v-1M12 21v-3m0 0v-3m0 3h3m-3 0h-3" />
    </svg>
);

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, translations, language }) => {
    const [text, setText] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { transcript, listening, resetTranscript } = useSpeechRecognition();

    const langMap: { [key: string]: string } = {
        'English': 'en-US',
        'हिन्दी (Hindi)': 'hi-IN',
        'ಕನ್ನಡ (Kannada)': 'kn-IN',
        'తెలుగు (Telugu)': 'te-IN',
        'Español (Spanish)': 'es-ES',
    };

    const handleMicClick = () => {
        if (listening) {
            SpeechRecognition.stopListening();
            setText(transcript);
            resetTranscript();
        } else {
            SpeechRecognition.startListening({ language: langMap[language] || 'en-US' });
        }
    };

    React.useEffect(() => {
        if (listening) {
            setText(transcript);
        }
    }, [transcript, listening]);

    const handleSend = () => {
        if (text.trim() && !isLoading) {
            onSendMessage(text, null);
            setText('');
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onSendMessage(text || "Please analyze this image.", reader.result as string);
                setText('');
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-center space-x-2 bg-gray-100 rounded-full p-2">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={translations.placeholder}
                    className="flex-1 bg-transparent px-4 py-2 text-gray-800 focus:outline-none"
                    disabled={isLoading}
                />
                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                <button title={translations.uploadImage} onClick={() => fileInputRef.current?.click()} className="p-2 text-gray-500 hover:text-green-600 rounded-full hover:bg-gray-200 transition-colors">
                    <ImageIcon className="w-6 h-6" />
                </button>
                <button
                    title="Voice Input"
                    onClick={handleMicClick}
                    className={`p-2 rounded-full transition-colors ${listening ? 'text-red-500 bg-red-100' : 'text-gray-500 hover:text-green-600 hover:bg-gray-200'}`}
                >
                    <MicIcon className="w-6 h-6" />
                </button>
                <button
                    onClick={handleSend}
                    disabled={isLoading || !text.trim()}
                    className="p-3 bg-green-600 text-white rounded-full disabled:bg-gray-400 hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    <SendIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

export default ChatInput;
