import axios from 'axios';

const OPENAI_API_URL = 'https://api.openai.com/v1/engines/davinci-codex/completions';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export const generateDesignPalette = async (imageAnalysisData) => {
    const prompt = `Based on the following image analysis data, generate a design palette and style recommendations: ${JSON.stringify(imageAnalysisData)}`;

    try {
        const response = await axios.post(OPENAI_API_URL, {
            prompt: prompt,
            max_tokens: 150,
            n: 1,
            stop: null,
            temperature: 0.7,
        }, {
            headers: {
                'Authorization': `Bearer ${OPENAI_API_KEY}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data.choices[0].text.trim();
    } catch (error) {
        console.error('Error generating design palette:', error);
        throw new Error('Failed to generate design palette');
    }
};