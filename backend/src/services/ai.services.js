const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({});

async function generateResponse(chatHistory) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: chatHistory,
        });
        return response.text;
    } catch (err) {
        throw err;
    }
}

module.exports = generateResponse;