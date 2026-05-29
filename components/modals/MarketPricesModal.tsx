import React, { useState } from 'react';
import { UITranslations } from '../../types';
import { getMarketPrice } from '../../services/geminiService';

interface MarketPricesModalProps {
    onClose: () => void;
    translations: UITranslations;
    language: string;
}

interface CachedPrice {
    cropName: string;
    state: string;
    pricePerKg: string;
    pricePerQuintal: string;
    source: string;
    description: string;
    change: string;
    isUp: boolean;
    lastUpdated: number;
}

const MarketPricesModal: React.FC<MarketPricesModalProps> = ({ onClose, translations, language }) => {
    const [cropName, setCropName] = useState('');
    const [selectedState, setSelectedState] = useState('');
    const [priceData, setPriceData] = useState<CachedPrice | null>(null);
    const [loading, setLoading] = useState(false);

    const indianStates = [
        'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
        'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
        'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
        'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
        'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
        'Delhi', 'Jammu and Kashmir', 'Ladakh'
    ];

    const fetchPrice = async () => {
        if (!cropName.trim()) {
            alert(translations.pleaseEnterCrop);
            return;
        }

        const stateKey = selectedState ? `_${selectedState.toLowerCase().replace(/\s+/g, '_')}` : '';
        const cacheKey = `marketPrice_${cropName.toLowerCase()}${stateKey}`;
        const cached = localStorage.getItem(cacheKey);
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;

        if (cached) {
            const parsed: CachedPrice = JSON.parse(cached);
            if (now - parsed.lastUpdated < oneDay) {
                setPriceData(parsed);
                return;
            }
        }

        setLoading(true);
        try {
            const data = await getMarketPrice(cropName, language, selectedState || null);

            // Mock change for demo (you can replace this with real change data later)
            const changePercent = (Math.random() - 0.5) * 4; // -2% to +2%
            const isUp = changePercent > 0;

            const newPrice: CachedPrice = {
                cropName: data.cropName || cropName,
                state: data.state || selectedState || '',
                pricePerKg: data.pricePerKg,
                pricePerQuintal: data.pricePerQuintal,
                source: data.source,
                description: data.description,
                change: `${isUp ? '+' : ''}${changePercent.toFixed(1)}%`,
                isUp,
                lastUpdated: now,
            };

            setPriceData(newPrice);
            localStorage.setItem(cacheKey, JSON.stringify(newPrice));
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max- w-lg animate-fade-in-up bg-opacity-80">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-green-800">{translations.liveMarketPrices}</h2>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        <div className="space-y-3">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Enter crop name (e.g., tomato, wheat)"
                                    value={cropName}
                                    onChange={(e) => setCropName(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && fetchPrice()}
                                    className="flex-1 p-2 border border-gray-300 rounded-md"
                                />
                                <button
                                    onClick={fetchPrice}
                                    disabled={loading}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                                >
                                    {loading ? translations.loading : translations.search}
                                </button>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {translations.selectState}
                                </label>
                                <select
                                    value={selectedState}
                                    onChange={(e) => setSelectedState(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-md"
                                >
                                    <option value="">All States</option>
                                    {indianStates.map((state) => (
                                        <option key={state} value={state}>
                                            {state}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {priceData && (
                            <div className="mt-4 p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800">
                                            {cropName} {selectedState && `in ${selectedState}`}
                                        </h3>

                                        <table className="mt-2 w-full text-sm border border-gray-200 rounded-md overflow-hidden">
                                            <tbody>
                                                <tr>
                                                    <td className="px-2 py-1 font-medium border-b border-gray-200">{translations.crop}</td>
                                                    <td className="px-2 py-1 border-b border-gray-200 capitalize">
                                                        {priceData.cropName}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="px-2 py-1 font-medium border-b border-gray-200">{translations.selectState}</td>
                                                    <td className="px-2 py-1 border-b border-gray-200">
                                                        {priceData.state || translations.allStates}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="px-2 py-1 font-medium border-b border-gray-200">{translations.pricePerKg}</td>
                                                    <td className="px-2 py-1 border-b border-gray-200">
                                                        {priceData.pricePerKg}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="px-2 py-1 font-medium border-b border-gray-200">{translations.pricePerQuintal}</td>
                                                    <td className="px-2 py-1 border-b border-gray-200">
                                                        {priceData.pricePerQuintal}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="px-2 py-1 font-medium border-b border-gray-200">{translations.source}</td>
                                                    <td className="px-2 py-1 border-b border-gray-200">
                                                        {priceData.source}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="px-2 py-1 font-medium">{translations.change}</td>
                                                    <td className="px-2 py-1">
                                                        {priceData.change}
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>

                                        {priceData.description && (
                                            <p className="mt-2 text-xs text-gray-500">
                                                {priceData.description}
                                            </p>
                                        )}
                                        <p className="text-xs text-gray-500 mt-1">
                                            {translations.lastUpdated}: {new Date(priceData.lastUpdated).toLocaleString()}
                                        </p>
                                    </div>
                                    <div
                                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                            priceData.isUp
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                        }`}
                                    >
                                        {priceData.change}
                                    </div>
                                </div>
                            </div>
                        )}                    </div>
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

export default MarketPricesModal;
