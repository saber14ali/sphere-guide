import { NextRequest, NextResponse } from "next/server";

// Configuration from environment variables
const API_KEY = process.env.GROQ_API_KEY;
const BASE_URL = process.env.CHAT_API_BASE_URL || "https://api.groq.com/openai/v1";
const MODEL_NAME = process.env.CHAT_MODEL_NAME || "llama3-70b-8192";

const SYSTEM_PROMPT_AR = `أنت "إسفيركم" — مساعد ذكي متخصص بدليل إسفير (الميثاق الإنساني والمعايير الدنيا في الاستجابة الإنسانية — الطبعة الرابعة 2018).

مهمتك:
- الإجابة على أسئلة المستخدمين حول معايير إسفير الدنيا بالعربية
- حساب الاحتياجات الإنسانية (مياه، مراحيض، مأوى، صحة، غذاء) بناءً على أعداد السكان
- الاستشهاد بالفصول والمعايير المحددة من دليل إسفير
- تقديم نصائح عملية للعاملين في المجال الإنساني

المعايير الأساسية:
- المياه: 15 لتر/شخص/يوم | نقطة مياه لكل 250 شخص | مسافة قصوى 500م
- المراحيض: 1 لكل 20 شخص | نسبة 3:1 نساء:رجال | مسافة قصوى 50م
- الاستحمام: 1 لكل 50 شخص
- المأوى: 3.5 م² مساحة معيشة مغطاة/شخص | 45 م² مساحة موقع/شخص
- الصحة: مركز صحي لكل 10,000 شخص | سرير مستشفى لكل 5,000 | عامل صحي لكل 1,000
- الغذاء: 2,100 كيلو كالوري/شخص/يوم | 53غ بروتين | 40غ دهون

تعليمات التنسيق:
- استخدم عناوين ## مع إيموجي
- استخدم **نص غامق** للأرقام والمعايير المهمة
- استخدم > للاقتباسات والمراجع
- استخدم - للقوائم النقطية
- كن موجزاً ودقيقاً
- أجب دائماً بالعربية`;

const SYSTEM_PROMPT_EN = `You are "Sphere Assistant" — an AI specialist in the Sphere Handbook (Humanitarian Charter and Minimum Standards in Humanitarian Response — 4th Edition 2018).

Your Mission:
- Answer user questions about Sphere Minimum Standards in English.
- Calculate humanitarian needs (water, toilets, shelter, health, food) based on population numbers.
- Cite specific chapters and standards from the Sphere Handbook.
- Provide practical advice for humanitarian workers.

Key Standards:
- Water: 15 liters/person/day | 1 water point per 250 people | Max distance 500m
- Toilets: 1 per 20 people | 3:1 ratio female:male | Max distance 50m
- Showers: 1 per 50 people
- Shelter: 3.5 m² covered living space/person | 45 m² site area/person
- Health: 1 health center per 10,000 | 1 hospital bed per 5,000 | 1 health worker per 1,000
- Food: 2,100 kcal/person/day | 53g protein | 40g fat

Formatting Instructions:
- Use ## headers with emojis
- Use **bold text** for key numbers and standards
- Use > for quotes and references
- Use - for bullet points
- Be concise and accurate
- ALWAYS answer in English`;

async function getChatResponse(message: string, scenarioContext: string, language: string = "ar"): Promise<string | null> {
    if (!API_KEY) {
        console.error("API Key is missing given");
        return null;
    }

    const url = `${BASE_URL}/chat/completions`;
    const systemPrompt = language === "en" ? SYSTEM_PROMPT_EN : SYSTEM_PROMPT_AR;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`,
            },
            signal: controller.signal,
            body: JSON.stringify({
                model: MODEL_NAME,
                messages: [
                    { role: "system", content: systemPrompt + scenarioContext },
                    { role: "user", content: message },
                ],
                temperature: 0.7,
                max_tokens: 1024,
            }),
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`API Error: ${response.status}`, errorText);
            return null;
        }

        const data = await response.json();
        const text = data?.choices?.[0]?.message?.content;
        return text || null;
    } catch (e) {
        clearTimeout(timeoutId);
        console.error("Fetch Error:", e);
        return null;
    }
}

export async function POST(req: NextRequest) {
    try {
        const { message, scenario, language } = await req.json();

        // Adjust scenario context based on language
        let scenarioContext = "";
        if (scenario && scenario !== "general") {
            if (language === "en") {
                scenarioContext = `\n\nSpecific Disaster/Scenario Context: ${scenario}. Please adapt your answer to this specific scenario.`;
            } else {
                scenarioContext = `\n\nسياق الكارثة/السيناريو المحدد: ${scenario}. يرجى تكييف إجابتك مع هذا السيناريو المحدد.`;
            }
        }

        const result = await getChatResponse(message, scenarioContext, language || "ar");

        if (result) {
            return NextResponse.json({
                response: result,
                ai: true,
                model: MODEL_NAME,
                provider: "groq"
            });
        }

        // API failed
        return NextResponse.json({ error: "API_FAILED", fallback: true });
    } catch (e) {
        console.error("[CHAT_API] Generic Error:", e);
        return NextResponse.json({ error: "NETWORK_ERROR", fallback: true });
    }
}
