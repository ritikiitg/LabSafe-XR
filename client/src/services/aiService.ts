const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

export async function getAIHint(
    stepTitle: string,
    userMistake: string,
    labContext: string
): Promise<string> {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: `You are a lab safety instructor in an XR training simulation. A student is performing "${labContext}" and is currently on the step: "${stepTitle}".

The student made this mistake: "${userMistake}"

Give a helpful, encouraging safety hint in 2-3 sentences. Be specific about WHY this is dangerous and WHAT they should do instead. Use simple language appropriate for a student. Do not use markdown formatting.`,
                            },
                        ],
                    },
                ],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 150,
                },
            }),
        });

        const data = await response.json();
        return (
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            'Remember to follow the safety guidelines for this step. Take your time and think about what could go wrong.'
        );
    } catch {
        return 'Remember to follow the safety guidelines for this step. Take your time and think about what could go wrong.';
    }
}

export async function getAIExplanation(
    hazard: string,
    context: string
): Promise<string> {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: `You are a lab safety expert. Explain this hazard in simple terms for a student:

Hazard: "${hazard}"
Context: "${context}"

In 2-3 sentences, explain: 1) What could happen, 2) How to prevent it. Be clear and direct. Do not use markdown.`,
                            },
                        ],
                    },
                ],
                generationConfig: {
                    temperature: 0.5,
                    maxOutputTokens: 120,
                },
            }),
        });

        const data = await response.json();
        return (
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            'This is a safety hazard. Always follow proper procedures to protect yourself and others.'
        );
    } catch {
        return 'This is a safety hazard. Always follow proper procedures to protect yourself and others.';
    }
}
