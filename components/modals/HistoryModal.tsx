import React, { useState } from 'react';
import { ChatSession, UITranslations } from '../../types';

interface HistoryModalProps {
    sessions: ChatSession[];
    onClose: () => void;
    translations: UITranslations;
    onLoadSession: (session: ChatSession) => void;
    onDeleteSession: (id: string) => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ sessions, onClose, translations, onLoadSession, onDeleteSession }) => {
    const [selectedSession, setSelectedSession] = useState<ChatSession | null>(null);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] overflow-y-auto animate-fade-in-up">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-green-800">{translations.history || 'Chat History'}</h2>
                </div>

                <div className="p-6">
                    {!selectedSession ? (
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Select a Chat Session</h3>
                            {sessions.length === 0 ? (
                                <p className="text-gray-500">No chat history available.</p>
                            ) : (
                                <ul className="space-y-2">
                                    {sessions.map(session => (
                                        <li key={session.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                            <div>
                                                <p className="font-medium">{session.language} - {new Date(session.timestamp).toLocaleString()}</p>
                                                <p className="text-sm text-gray-600">{session.messages.length} messages</p>
                                            </div>
                                            <div className="space-x-2">
                                                <button
                                                    onClick={() => setSelectedSession(session)}
                                                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                                                >
                                                    View
                                                </button>
                                                <button
                                                    onClick={() => onLoadSession(session)}
                                                    className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                                                >
                                                    Load
                                                </button>
                                                <button
                                                    onClick={() => onDeleteSession(session.id)}
                                                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ) : (
                        <div>
                            <button
                                onClick={() => setSelectedSession(null)}
                                className="mb-4 px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                            >
                                Back to List
                            </button>
                            <h3 className="text-lg font-semibold mb-4">Chat Session Details</h3>
                            <div className="space-y-4 max-h-96 overflow-y-auto">
                                {selectedSession.messages.map(message => (
                                    <div key={message.id} className={`p-3 rounded-lg ${message.role === 'user' ? 'bg-blue-100 text-right' : 'bg-gray-100'}`}>
                                        <p>{message.text}</p>
                                        {message.image && <img src={message.image} alt="Uploaded" className="mt-2 max-w-xs" />}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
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

export default HistoryModal;
