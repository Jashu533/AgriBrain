
import React from 'react';
import { ModalType, UITranslations } from '../types';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    setActiveModal: (modal: ModalType) => void;
    translations: UITranslations;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, setActiveModal, translations }) => {
    const menuItems = [
        { label: translations.news, modal: ModalType.NEWS, icon: '📰' },
        { label: translations.marketPrices, modal: ModalType.MARKET_PRICES, icon: '💹' },
        { label: translations.budgetAndExpenses, modal: ModalType.BUDGET, icon: '💰' },
        { label: translations.history || 'History', modal: ModalType.HISTORY, icon: '📚' },
    ];

    return (
        <>
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>
            <div className={`fixed top-0 left-0 h-full bg-green-800 text-white w-64 p-6 z-30 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <h2 className="text-2xl font-bold mb-8">{translations.menu}</h2>
                <nav>
                    <ul>
                        {menuItems.map(item => (
                            <li key={item.modal}>
                                <button
                                    onClick={() => {
                                        setActiveModal(item.modal);
                                        setIsOpen(false);
                                    }}
                                    className="w-full text-left flex items-center p-3 my-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
                                >
                                    <span className="mr-4 text-2xl">{item.icon}</span>
                                    <span className="text-lg">{item.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </>
    );
};

export default Sidebar;
