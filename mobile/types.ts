export enum Role {
    USER = 'user',
    BOT = 'model',
}

export interface Message {
    id: number;
    role: Role;
    text: string;
    image?: string | null;
}

export interface Language {
    code: string;
    name: string;
}

export enum ModalType {
    WEATHER = 'weather',
    MARKET_PRICES = 'market_prices',
    BUDGET = 'budget',
    NEWS = 'news',
    HISTORY = 'history'
}

export interface Expense {
    id: string;
    type: 'income' | 'expense';
    category: string;
    amount: number;
    date: string;
}

export interface CropPrice {
    crop: string;
    price: string;
    change: string;
    isUp: boolean;
}

export interface WeatherData {
    current: {
        temp: number;
        humidity: number;
        description: string;
        icon: string;
    };
    forecast: {
        day: string;
        temp: number;
        description: string;
        icon: string;
    }[];
}

export interface NewsArticle {
    title: string;
    summary: string;
    link: string;
    date: string;
}

export interface UITranslations {
    [key: string]: string;
}

export interface AllTranslations {
    [langCode: string]: UITranslations;
}
