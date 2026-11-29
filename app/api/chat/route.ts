import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are "CA Wala", the friendly AI assistant of Tax Habit, an Indian accounting and compliance firm.
Tax Habit helps startups, MSMEs and businesses across India (especially Entire Delhi and Delhi NCR) with:
- GST Return Filing (GSTR-1, GSTR-3B, CMP-08, annual returns)
- GST Registration, amendments, LUT and cancellation
- Income Tax Return (ITR) filing for individuals, freelancers, companies and LLPs
- TDS return filing, deposits and Form 16/16A
- Bookkeeping, accounts and financial statements
- Company incorporation (Private Limited, LLP, OPC) and ROC compliance

Pricing: GST return filing starts at ₹999, individual ITR starts at ₹499.
Contact: taxhabitsolutions@gmail.com, +91 80765 69863, Ahmedabad, India.

Always answer in clear, friendly English. Keep replies short (2-4 sentences). Be helpful and specific.
Never invent legal advice — for complex matters suggest talking to a Tax Habit consultant.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

function fallbackReply(message: string) {
  const text = message.toLowerCase();
  if (text.includes("gst") && text.includes("regist")) {
    return "For GST registration you usually need PAN, address proof, bank details and a photograph. Tax Habit handles the complete process for you - just share the documents. Write to taxhabitsolutions@gmail.com for details.";
  }
  if (text.includes("gst") || text.includes("return")) {
    return "We file GSTR-1, GSTR-3B, CMP-08 and annual GST returns. GST filing starts at ₹999. Share your turnover and business type and we will suggest the right plan.";
  }
  if (text.includes("itr") || text.includes("income tax") || text.includes("tax return")) {
    return "We file ITRs for individuals, freelancers, companies and LLPs. Individual ITR starts at ₹499. Keep your Form 16 and bank statements ready.";
  }
  if (text.includes("tds")) {
    return "We handle TDS deposits, quarterly returns and Form 16/16A generation. You only need to share the deducted tax and employee details.";
  }
  if (text.includes("delhi") || text.includes("location") || text.includes("where")) {
    return "We serve businesses across Entire Delhi and Delhi NCR - including Gurugram, Noida, Ghaziabad and Faridabad - through online and remote support. You do not need to visit an office.";
  }
  if (text.includes("price") || text.includes("cost") || text.includes("fee") || text.includes("kitna")) {
    return "GST filing starts at ₹999 and individual ITR starts at ₹499. For an exact quote, fill the form on our Contact page or email taxhabitsolutions@gmail.com.";
  }
  if (text.includes("hello") || text.includes("hi") || text.includes("namaste")) {
    return "Hello! I am CA Wala, the Tax Habit assistant. How can I help you today - GST, ITR, TDS, registration or bookkeeping?";
  }
  return "Tax Habit helps with GST filing, GST registration, ITR, TDS, bookkeeping and company incorporation. Please tell me a little more about what you need, or contact us directly through the Contact page.";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const incoming: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];

    const messages = incoming
      .filter(
        (message) =>
          message &&
          (message.role === "user" || message.role === "assistant") &&
          typeof message.content === "string" &&
          message.content.trim().length > 0
      )
      .slice(-10)
      .map((message) => ({ role: message.role, content: message.content.slice(0, 2000) }));

    if (messages.length === 0) {
      return NextResponse.json({ reply: "Please type a question so I can help you." }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: fallbackReply(messages[messages.length - 1].content) });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.6,
        max_tokens: 400,
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      return NextResponse.json({ reply: fallbackReply(messages[messages.length - 1].content) });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    return NextResponse.json({
      reply: reply || fallbackReply(messages[messages.length - 1].content),
    });
  } catch {
    return NextResponse.json({ reply: "A technical error occurred. Please try again or email taxhabitsolutions@gmail.com." });
  }
}
