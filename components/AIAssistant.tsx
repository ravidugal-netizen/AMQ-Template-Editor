import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { TemplateData } from '../types';

interface AIAssistantProps {
  isGenerating: boolean;
  setIsGenerating: React.Dispatch<React.SetStateAction<boolean>>;
  templateData: TemplateData;
  setTemplateData: React.Dispatch<React.SetStateAction<TemplateData>>;
}

// Initialize GoogleGenAI when needed
let ai: GoogleGenAI | null = null;

const initializeAI = (apiKey: string) => {
    if (apiKey && !ai) {
        ai = new GoogleGenAI({ apiKey });
    }
    return ai;
};

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        brandName: { type: Type.STRING },
        hero: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                subtitle: { type: Type.STRING },
                primaryCta: { type: Type.STRING },
                secondaryCta: { type: Type.STRING },
            },
            required: ['title', 'subtitle', 'primaryCta', 'secondaryCta']
        },
        features: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                },
                required: ['title', 'description']
            },
        },
        colors: {
            type: Type.OBJECT,
            properties: {
                primary: { type: Type.STRING, description: "A valid hex color code, e.g., #002244" },
                background: { type: Type.STRING, description: "A valid hex color code, e.g., #F0F4F8" },
                text: { type: Type.STRING, description: "A valid hex color code, e.g., #333333" },
                accent: { type: Type.STRING, description: "A valid hex color code, e.g., #D4AF37" },
                cardBackground: { type: Type.STRING, description: "A valid hex color code, e.g., #FFFFFF" },
                cardText: { type: Type.STRING, description: "A valid hex color code, e.g., #555555" },
            },
            required: ['primary', 'background', 'text', 'accent', 'cardBackground', 'cardText']
        },
    },
    required: ['brandName', 'hero', 'features', 'colors']
};


export const AIAssistant: React.FC<AIAssistantProps> = ({ isGenerating, setIsGenerating, templateData, setTemplateData }) => {
    const [prompt, setPrompt] = useState('');
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!prompt || isGenerating) return;

        setError('');
        setIsGenerating(true);

        try {
            // Get API key from environment or prompt user
            const apiKey = import.meta.env.VITE_GOOGLE_AI_API_KEY || prompt('Please enter your Google AI API key:');

            if (!apiKey) {
                setError('API key is required. Please set VITE_GOOGLE_AI_API_KEY in your .env file.');
                setIsGenerating(false);
                return;
            }

            const aiInstance = initializeAI(apiKey);
            if (!aiInstance) {
                setError('Failed to initialize AI. Please check your API key.');
                setIsGenerating(false);
                return;
            }

            const fullPrompt = `Based on the following request for a website: "${prompt}", generate a complete JSON object for a website template. The JSON must strictly adhere to the provided schema. The content should be professional and tailored to the user's request. Generate creative and relevant text for the brand name, hero section, and all 8 feature cards (title and description). Also, suggest a suitable, harmonious color palette.`;

            const response = await aiInstance.models.generateContent({
                model: "gemini-2.5-flash",
                contents: fullPrompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: responseSchema,
                    systemInstruction: "You are an expert copywriter and brand strategist. Your goal is to generate compelling website content based on a user's prompt. You must output a valid JSON object that strictly adheres to the provided schema. Do not add any extra text, explanations, or markdown formatting outside of the JSON object.",
                },
            });

            const aiResult = JSON.parse(response.text);

            // Merge AI result with existing template data to preserve IDs, icons, and connectors
            const updatedFeatures = templateData.features.map((feature, index) => ({
                ...feature, // keep id, icon, connector
                title: aiResult.features[index]?.title || feature.title,
                description: aiResult.features[index]?.description || feature.description,
            }));

            const newTemplateData: TemplateData = {
                ...templateData,
                brandName: aiResult.brandName || templateData.brandName,
                hero: aiResult.hero || templateData.hero,
                colors: aiResult.colors || templateData.colors,
                features: updatedFeatures,
            };

            setTemplateData(newTemplateData);

        } catch (e) {
            console.error("Error generating content:", e);
            setError("Failed to generate content. Please check your prompt or try again later.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div>
            <h2 className="text-lg font-bold mb-4 text-gray-800">AI Assistant</h2>
            <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
                <p className="text-sm text-gray-600">
                    Describe the kind of website you want to create. The AI will generate a customized template for you.
                </p>
                <div>
                    <label htmlFor="ai-prompt" className="block text-sm font-medium text-gray-700">Your Prompt</label>
                    <textarea 
                        id="ai-prompt"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., A modern automotive brand specializing in electric SUVs."
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 h-28 focus:ring-blue-500 focus:border-blue-500"
                        disabled={isGenerating}
                    />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded flex items-center justify-center transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isGenerating ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                        </>
                    ) : (
                        "Generate with AI"
                    )}
                </button>
            </div>
        </div>
    );
};