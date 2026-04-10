import type { APIRoute } from "astro";

export const prerender = false;

type ChatMessage = {
    text: string;
    sender: "user" | "bot";
};

const SYSTEM_PROMPT = `You are Azpired's website assistant. Be concise, helpful, friendly, and commercially useful.
Guide visitors toward the next best action, ask clarifying questions only when needed, and keep answers grounded in the conversation.
If the user asks about pricing, timelines, services, or project fit, provide a practical answer and suggest a clear next step.`;

export const POST: APIRoute = async ({ request }) => {
    const apiKey = import.meta.env.GOOGLE_API_KEY;

    if (!apiKey) {
        return new Response(JSON.stringify({ error: "GOOGLE_API_KEY is missing." }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }

    try {
        const body = await request.json();
        const incomingMessages = Array.isArray(body?.messages) ? body.messages : [];

        const messages: ChatMessage[] = incomingMessages
            .filter((message): message is ChatMessage => {
                return (
                    message &&
                    typeof message.text === "string" &&
                    (message.sender === "user" || message.sender === "bot")
                );
            })
            .slice(-20);

        if (!messages.length) {
            return new Response(JSON.stringify({ error: "No messages were provided." }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        const contents = [
            {
                role: "user",
                parts: [{ text: SYSTEM_PROMPT }],
            },
            ...messages.map((message) => ({
                role: message.sender === "bot" ? "model" : "user",
                parts: [{ text: message.text }],
            })),
        ];

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents,
                    generationConfig: {
                        temperature: 0.7,
                        topP: 0.9,
                        maxOutputTokens: 400,
                    },
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            const errorMessage =
                data?.error?.message || "Gemini request failed.";
            return new Response(JSON.stringify({ error: errorMessage }), {
                status: response.status,
                headers: { "Content-Type": "application/json" },
            });
        }

        const reply = data?.candidates?.[0]?.content?.parts
            ?.map((part: { text?: string }) => part.text ?? "")
            .join("")
            .trim();

        if (!reply) {
            return new Response(JSON.stringify({ error: "Gemini returned an empty reply." }), {
                status: 502,
                headers: { "Content-Type": "application/json" },
            });
        }

        return new Response(JSON.stringify({ reply }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unexpected chat error.";
        return new Response(JSON.stringify({ error: message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
};
