import { processChat } from './processChat';
import { NewsArticle } from '../types';

export const fetchLatestNews = async (language: string): Promise<NewsArticle[]> => {
    const prompt = `You are a news aggregator for agriculture. Provide 5 latest and relevant agriculture news articles in ${language}. Each article should have:
- title: string
- summary: string (short description, 1-2 sentences)
- date: string (e.g., "2 days ago" or "Today")
- link: string (use "https://example.com/news" as placeholder)

Return only a valid JSON array of objects with these exact fields. Do not add any other text, explanations, or markdown. Ensure the JSON is parseable.`;

    try {
        const response = await processChat(prompt, [], language, null);
        // Clean response if needed (remove any extra text)
        const cleanedResponse = response.trim().replace(/```json\n?|\n?```/g, '');
        const news = JSON.parse(cleanedResponse) as NewsArticle[];
        return news.length >= 5 ? news.slice(0, 5) : news;
        // Clean response if needed (remove any extra text)
    } catch (error) {
        console.error('Error fetching news:', error);
        return []; // fallback to empty, will use MOCK_NEWS
    }
};
