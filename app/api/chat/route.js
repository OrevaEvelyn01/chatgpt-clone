import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { message } = await req.json();
    const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

    if (!OPENROUTER_API_KEY) {
      throw new Error("Missing OpenRouter API key");
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3-8b-instruct", // free model
        messages: [
          { role: "system", content: "You are a helpful AI assistant." },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Failed to get AI reply");
    }

    const reply = data.choices?.[0]?.message?.content || "No reply received.";
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json({ reply: `Server error: ${error.message}` });
  }
}
