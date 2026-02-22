"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Send,
    Bot,
    User,
    Sparkles,
    Droplets,
    BookOpen,
    MessageCircle,
    AlertTriangle,
    Zap,
    Wifi,
    WifiOff,
    ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ChatMessage {
    id: number;
    role: "user" | "bot";
    content: string;
    timestamp: Date;
    isAI?: boolean;
}

/* ── Fallback keyword-based responses ── */
const getMockResponse = (question: string, scenario: string, language: string = "ar"): string => {
    const q = question.toLowerCase();

    // English Logic
    if (language === "en") {
        const scenarioNote = scenario !== "general" ? `\n\n> 🎯 **Context:** ${scenario}` : "";

        // 1. Water
        if (q.includes("water") || q.includes("liter")) {
            return `## 💧 Sphere Water Standards
- **Quantity:** Minimum **15 liters/person/day**.
- **Access:** Max distance **500 meters**.
- **Queuing:** Max **30 minutes**.
- **Water Points:** 1 tap per 250 people.
> 📖 **Ref:** WASH Chapter - Standard 2.1${scenarioNote}`;
        }
        // 2. Shelter
        if (q.includes("shelter") || q.includes("space") || q.includes("tent")) {
            return `## 🏠 Shelter Standards
- **Living Space:** **3.5 m²** per person (covered).
- **Total Site Area:** **45 m²** per person.
- **Height:** Min **2 meters** at highest point.
> 📖 **Ref:** Shelter Chapter - Standard 3${scenarioNote}`;
        }
        // 3. Toilets
        if (q.includes("toilet") || q.includes("sanitation") || q.includes("latrine")) {
            return `## 🚽 Sanitation Standards
- **Ratio:** 1 toilet per **20 people**.
- **Gender Separation:** Separate toilets for women/men (3:1 ratio).
- **Distance:** Max **50 meters** from dwelling.
> 📖 **Ref:** Sanitation Chapter - Standard 3.2${scenarioNote}`;
        }
        // 4. Health
        if (q.includes("health") || q.includes("doctor") || q.includes("hospital")) {
            return `## 🏥 Health Systems
- **Health Center:** 1 per **10,000 people**.
- **Hospital Beds:** 1 per **5,000 people**.
- **Doctor:** 1 per **50,000 people**.
> 📖 **Ref:** Health Chapter - Standard 1.1${scenarioNote}`;
        }
        // Default
        return `## 🤔 I didn't quite get that.
Try asking about:
- **Water:** "How much water per person?"
- **Shelter:** "Shelter space requirements"
- **Toilets:** "How many toilets?"
- **Health:** "Health center ratio"${scenarioNote}`;
    }

    // Arabic Logic (Existing)
    const scenarioNote = scenario !== "general" ? `\n\n> 🎯 **سياق الكارثة المحدد:** ${scenario}` : "";

    // 1. Water & Sanitation
    if (q.includes("ماء") || q.includes("مياه") || q.includes("لتر")) {
        const match = question.match(/(\d+[\d,]*)/);
        if (match) {
            const num = parseInt(match[1].replace(/,/g, ""));
            const water = num * 15;
            return `## 💧 حساب احتياجات المياه اليومية

وفقاً لمعايير إسفير الدنيا (WASH):

**المعيار الأساسي:** 15 لتر للشخص الواحد يومياً (للشرب والطبخ والنظافة الشخصية).

📊 **الحساب لـ ${num.toLocaleString("ar-SA")} شخص:**
- **الكمية المطلوبة:** **${water.toLocaleString("ar-SA")}** لتر/يوم
- **نقاط التوزيع:** نقطة واحدة لكل 250 شخص
- **المسافة القصوى:** 500 متر من السكن

> 💡 **نصيحة عملية:** في المراحل الأولى للكوارث، يمكن قبول 7.5 لتر/شخص كحد أدنى للبقاء على قيد الحياة لفترة قصيرة جداً.

📖 **المرجع:** فصل الإمداد بالمياه - المعيار 2.1${scenarioNote}`;
        }
        return `## 💧 معايير المياه في إسفير

**الكمية:** الحد الأدنى **15 لتر/شخص/يوم**.

**الجودة:**
- خالية من التلوث الغائطي (0 بكتيريا كوليفورم/100 مل).
- الكلور المتبقي: 0.5 ملغ/لتر عند المنبع.

**الوصول:**
- **المسافة:** لا تزيد عن 500 متر.
- **الوقت:** لا يزيد عن 30 دقيقة (ذهاباً وإياباً شامل الانتظار).
- **النقاط:** صنبور واحد لكل 250 شخص.

> 💡 **هل تعلم؟** احتياجات المياه تزيد في: المراكز الصحية، المدارس، المساجد، والأسواق.

❓ **للحساب الدقيق:** اكتب رقماً، مثلاً: *"كم لتر ماء لـ 1000 شخص؟"*${scenarioNote}`;
    }

    // 2. Shelter & Settlement
    if (q.includes("مأوى") || q.includes("مساحة") || q.includes("سكن") || q.includes("خيام") || q.includes("خيمة")) {
        return `## 🏠 معايير المأوى والمستوطنات

يجب توفير مأوى آمن يصون الكرامة ويحمي من العوامل الجوية.

**📏 المساحات المطلوبة:**
- **3.5 م²** للشخص الواحد (مساحة معيشة مغطاة).
- **45 م²** للشخص الواحد (مساحة الموقع الإجمالية شاملة الطرق والمرافق).
- **2 متر** (الحد الأدنى للارتفاع الداخلي عند أعلى نقطة).

**🛡️ مواصفات أخرى:**
- حماية من الحرارة/البرودة والرياح والأمطار.
- توفير الخصوصية والأمان (خاصة للنساء والأطفال).
- تهوية جيدة لتقليل مخاطر الأمراض التنفسية.

> 📖 **المرجع:** فصل المأوى والمستوطنات - المعيار 3${scenarioNote}`;
    }

    // 3. Sanitation (Toilets)
    if (q.includes("مرحاض") || q.includes("مراحيض") || q.includes("إصحاح") || q.includes("حمام")) {
        const match = question.match(/(\d+[\d,]*)/);
        if (match) {
            const num = parseInt(match[1].replace(/,/g, ""));
            const toilets = Math.ceil(num / 20);
            return `## 🚽 حساب عدد المراحيض

**المعيار:** مرحاض واحد لكل 20 شخص كحد أدنى.

📊 **الحساب لـ ${num.toLocaleString("ar-SA")} شخص:**
- **العدد المطلوب:** **${toilets.toLocaleString("ar-SA")}** مرحاض

**⚠️ شروط هامة:**
- **الفصل:** تخصيص مراحيض للنساء (بعلامات واضحة) بنسبة 3:1 مقارنة بالرجال.
- **الموقع:** لا يبعد أكثر من 50 متراً عن المسكن.
- **النظافة:** توفير مياه وصابون لغسل اليدين بجوار كل مرحاض.

> 📖 **المرجع:** فصل الإصحاح - المعيار 3.2${scenarioNote}`;
        }
        return `## 🚽 معايير المراحيض والإصحاح

- **العدد:** 1 مرحاض لكل 20 شخص.
- **المسافة:** لا تزيد عن 50 متر من المسكن (ولا تقل عن 30 متر من مصادر المياه).
- **الخصوصية:** أبواب قابلة للقفل من الداخل.
- **السلامة:** إضاءة كافية ليلاً وموقع آمن للنساء.

🚰 **غسل اليدين:** ضرورة توفر مياه وصابون بجوار كل مرحاض للوقاية من الأمراض.

> 💡 **نصيحة:** في بداية الطوارئ، يمكن استخدام "المراحيض ذات الخنادق" كحل مؤقت سريع.${scenarioNote}`;
    }

    // 4. Health
    if (q.includes("صح") || q.includes("مركز") || q.includes("طب") || q.includes("مستشف") || q.includes("عيادة")) {
        return `## 🏥 معايير النظام الصحي

تهدف إلى تقليل الوفيات والإصابة بالأمراض.

**المرافق والكوادر:**
- **مركز صحي:** 1 لكل 10,000 شخص.
- **مستشفى:** 1 لكل 250,000 شخص (أو الوصول لمستشفى قريب).
- **طبيب:** 1 لكل 50,000 شخص.
- **ممرض/قابة:** 1 لكل 10,000 شخص.
- **عامل صحي مجتمعي:** 1 لكل 1,000 - 2,000 شخص.

**💊 الأدوية:**
- توفير قائمة الأدوية الأساسية مجاناً.
- نظام إحالة فعال للحالات الحرجة.

> 📖 **المرجع:** فصل الصحة - المعيار 1.1 (أداء النظم الصحية)${scenarioNote}`;
    }

    // 5. Food & Nutrition
    if (q.includes("غذا") || q.includes("طعام") || q.includes("سعر") || q.includes("كالور") || q.includes("تغذية")) {
        return `## 🍽️ الأمن الغذائي والتغذية

يجب أن يحصل كل شخص على غذاء كافٍ ومتوازن.

**🍎 الاحتياجات الغذائية اليومية:**
- **الطاقة:** 2,100 كيلو كالوري (المتوسط الأولي).
- **البروتين:** 10-12% من الطاقة (53 جرام).
- **الدهون:** 17% من الطاقة (40 جرام).
- **المغذيات الدقيقة:** فيتامين أ، اليود، الحديد.

**🍼 تغذية الرضع:**
- دعم الرضاعة الطبيعية الحصرية لأول 6 أشهر.
- توفير مساحات آمنة للأمهات والمرضعات.

> 📖 **المرجع:** فصل الأمن الغذائي والتغذية - متطلبات المغذيات${scenarioNote}`;
    }

    // 6. Protection (New)
    if (q.includes("حماي") || q.includes("عنف") || q.includes("طفل") || q.includes("مرأة") || q.includes("نساء")) {
        return `## 🛡️ مبادئ الحماية الأربعة

الحماية هي جوهر العمل الإنساني، وتقع مسؤوليتها على الجميع.

1. **تجنب التسبب بالضرر:** تأكد من أن المساعدة لا تعرض الناس لمخاطر إضافية.
2. **الوصول العادل:** ضمان وصول المساعدة للفئات الأكثر ضعفاً (الأطفال، النساء، ذوي الإعاقة) دون تمييز.
3. **مواجهة العنف:** حماية الناس من العنف الجسدي والجنسي والنفسي.
4. **دعم الحقوق:** مساعدة الناس في الحصول على وثائقهم وحقوقهم القانونية.

> 💡 **تذكر:** الحماية ليست قطاعاً مستقلاً فقط، بل يجب دمجها (Mainstreaming) في المياه، والمأوى، والصحة.${scenarioNote}`;
    }

    // 7. General Greetings / Intro
    if (q.includes("مرحبا") || q.includes("هلا") || q.includes("سلام") || q.includes("مين") || q.includes("انت")) {
        return `## 👋 أهلاً بك! أنا "إسفيركم".

أنا مساعدك الرقمي لدليل إسفير.

**🛠️ كيف أعمل؟**
- إذا كان الاتصال متوفراً، أستخدم **الذكاء الاصطناعي (Gemini)** لإجابات مفصلة.
- حالياً، أعمل **بالنظام المحلي القوي** لأعطيك إجابات دقيقة ومباشرة وسريعة جداً.

**🎯 جرب أن تسألني عن:**
- *"كم لتر ماء لشخص واحد؟"*
- *"معايير مساحة الخيمة"*
- *"عدد المراحيض في المخيم"*
- *"مبادئ الحماية"*

بخدمتك دائماً! 😊${scenarioNote}`;
    }

    // Default Fallback
    return `## 🤔 لم أفهم السؤال بدقة

لكن لا تقلق، أنا هنا للمساعدة! هل تقصد أحد المواضيع التالية؟

- **💧 المياه:** اسأل *"كم لتر ماء؟"* أو *"معايير المياه"*
- **🚽 الإصحاح:** اسأل *"عدد المراحيض"*
- **🏠 المأوى:** اسأل *"مساحة الخيمة"* أو *"معايير السكن"*
- **🏥 الصحة:** اسأل *"عدد المراكز الصحية"*
- **🛡️ الحماية:** اسأل *"مبادئ الحماية"*

💡 **نصيحة:** حاول كتابة كلمات مفتاحية بسيطة للحصول على أفضل إجابة من قاعدة بياناتي المحلية.${scenarioNote}`;
};

export default function ChatbotPage() {
    const { t, language } = useLanguage();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [selectedScenario, setSelectedScenario] = useState("general");
    const [isAIEnabled, setIsAIEnabled] = useState<boolean | null>(null); // null = not tested yet
    const [showScenarioDropdown, setShowScenarioDropdown] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Dynamic localized data
    const scenarios = [
        { id: "general", label: t.chatbot.scenarios.general.label, description: t.chatbot.scenarios.general.desc },
        { id: "earthquake", label: t.chatbot.scenarios.earthquake.label, description: t.chatbot.scenarios.earthquake.desc },
        { id: "flood", label: t.chatbot.scenarios.flood.label, description: t.chatbot.scenarios.flood.desc },
        { id: "conflict", label: t.chatbot.scenarios.conflict.label, description: t.chatbot.scenarios.conflict.desc },
        { id: "epidemic", label: t.chatbot.scenarios.epidemic.label, description: t.chatbot.scenarios.epidemic.desc },
        { id: "drought", label: t.chatbot.scenarios.drought.label, description: t.chatbot.scenarios.drought.desc },
        { id: "hurricane", label: t.chatbot.scenarios.hurricane.label, description: t.chatbot.scenarios.hurricane.desc },
        { id: "refugee_camp", label: t.chatbot.scenarios.refugee_camp.label, description: t.chatbot.scenarios.refugee_camp.desc },
        { id: "urban_crisis", label: t.chatbot.scenarios.urban_crisis.label, description: t.chatbot.scenarios.urban_crisis.desc },
    ];

    const quickQuestions = [
        t.chatbot.quickQuestions.q1,
        t.chatbot.quickQuestions.q2,
        t.chatbot.quickQuestions.q3,
        t.chatbot.quickQuestions.q4,
        t.chatbot.quickQuestions.q5,
        t.chatbot.quickQuestions.q6,
    ];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setShowScenarioDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    // Test AI on mount with timeout
    useEffect(() => {
        const testAI = async () => {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout
            try {
                const res = await fetch("/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ message: "hello", scenario: "general", language: "en" }), // Simple check
                    signal: controller.signal,
                });
                clearTimeout(timeoutId);
                const data = await res.json();
                setIsAIEnabled(data.ai === true);
            } catch {
                clearTimeout(timeoutId);
                setIsAIEnabled(false);
            }
        };
        testAI();
    }, []);

    // Set welcome message after AI test - Localized
    useEffect(() => {
        if (isAIEnabled === null) return;

        const aiStatus = isAIEnabled
            ? t.chatbot.welcome.aiStatus
            : t.chatbot.welcome.localStatus;

        setMessages([
            {
                id: 0,
                role: "bot",
                content: `## 👋 ${t.chatbot.welcome.title}!
${t.chatbot.welcome.subtitle}.

${aiStatus}

**🚀 ${t.chatbot.welcome.ready}:**
- 💧 **${t.home.features.items.wash.title}:** ${t.home.features.items.wash.desc}.
- 🏠 **${t.home.features.items.shelter.title}:** ${t.home.features.items.shelter.desc}.
- 🛡️ **${t.home.features.items.protection.title}:** ${t.home.features.items.protection.desc}.
- 🍽️ **${t.home.features.items.health.title}:** ${t.home.features.items.health.desc}.

👇 **${t.chatbot.welcome.cta}**`,
                timestamp: new Date(),
                isAI: false,
            },
        ]);
    }, [isAIEnabled, language, t]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async (text?: string) => {
        const messageText = text || input.trim();
        if (!messageText) return;

        const userMessage: ChatMessage = {
            id: Date.now(),
            role: "user",
            content: messageText,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        let responseText = "";
        let isFromAI = false;

        // Try AI first if enabled
        if (isAIEnabled) {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout
            try {
                const res = await fetch("/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        message: messageText,
                        scenario: selectedScenario,
                        language: language,
                    }),
                    signal: controller.signal,
                });
                clearTimeout(timeoutId);
                const data = await res.json();
                if (data.ai && data.response) {
                    responseText = data.response;
                    isFromAI = true;
                }
            } catch {
                clearTimeout(timeoutId);
                // Fall through to mock
            }
        }

        // Fallback to keyword-based
        if (!responseText) {
            await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 600));
            responseText = getMockResponse(messageText, selectedScenario, language);
        }

        const botMessage: ChatMessage = {
            id: Date.now() + 1,
            role: "bot",
            content: responseText,
            timestamp: new Date(),
            isAI: isFromAI,
        };

        setIsTyping(false);
        setMessages((prev) => [...prev, botMessage]);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const renderMarkdown = (text: string) => {
        const lines = text.split("\n");
        return lines.map((line, i) => {
            if (line.startsWith("## ")) {
                return (
                    <h3 key={i} className="text-base font-bold mb-2 mt-1">
                        {line.replace("## ", "")}
                    </h3>
                );
            }
            if (line.startsWith("> ")) {
                return (
                    <blockquote
                        key={i}
                        className="border-r-3 border-primary/40 pr-3 my-2 text-sm text-text-muted bg-primary/5 py-2 rounded-l-lg"
                    >
                        {renderInline(line.replace("> ", ""))}
                    </blockquote>
                );
            }
            if (line.startsWith("- ")) {
                return (
                    <li key={i} className="text-sm mr-4 mb-1 list-disc">
                        {renderInline(line.replace("- ", ""))}
                    </li>
                );
            }
            if (line.trim() === "") {
                return <br key={i} />;
            }
            return (
                <p key={i} className="text-sm mb-1">
                    {renderInline(line)}
                </p>
            );
        });
    };

    const renderInline = (text: string) => {
        const parts = text.split(/(\*\*[^*]+\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith("**") && part.endsWith("**")) {
                return (
                    <strong key={i} className="font-bold">
                        {part.slice(2, -2)}
                    </strong>
                );
            }
            if (part.startsWith("*") && part.endsWith("*")) {
                return (
                    <em key={i} className="italic text-text-muted">
                        {part.slice(1, -1)}
                    </em>
                );
            }
            return part;
        });
    };

    const currentScenario = scenarios.find(s => s.id === selectedScenario);

    return (
        <div className="min-h-screen bg-gradient-to-br from-soft-gray via-white to-primary/3">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-6"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
                        <MessageCircle className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">
                            {t.chatbot.header.badge}
                        </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-black text-foreground mb-2">
                        {t.chatbot.header.titlePrefix}
                        <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-primary-dark">
                            {t.chatbot.header.titleHighlight}
                        </span>
                    </h1>
                    <p className="text-text-muted text-sm mb-3">
                        {t.chatbot.header.subtitle}
                    </p>

                    {/* AI Status Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                        style={{
                            background: isAIEnabled === null ? "#f5f5f5" : isAIEnabled ? "#E8F5E9" : "#FFF3E0",
                            color: isAIEnabled === null ? "#9e9e9e" : isAIEnabled ? "#2E7D32" : "#E65100",
                            border: `1px solid ${isAIEnabled === null ? "#e0e0e0" : isAIEnabled ? "#A5D6A7" : "#FFE0B2"}`,
                        }}
                    >
                        {isAIEnabled === null ? (
                            <>
                                <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" />
                                {t.chatbot.status.checking}
                            </>
                        ) : isAIEnabled ? (
                            <>
                                <Wifi className="w-3.5 h-3.5" />
                                {t.chatbot.status.online}
                            </>
                        ) : (
                            <>
                                <WifiOff className="w-3.5 h-3.5" />
                                {t.chatbot.status.offline}
                            </>
                        )}
                    </div>
                </motion.div>

                {/* Scenario Dropdown */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="mb-4 relative"
                    ref={dropdownRef}
                >
                    <button
                        onClick={() => setShowScenarioDropdown(!showScenarioDropdown)}
                        className="w-full flex items-center justify-between px-5 py-3 rounded-2xl bg-white border-2 transition-all duration-200 shadow-sm hover:shadow-md"
                        style={{
                            borderColor: showScenarioDropdown ? "#E65100" : "rgba(0,0,0,0.1)",
                        }}
                    >
                        <div className="flex items-center gap-3">
                            <AlertTriangle className="w-5 h-5" style={{ color: "#E65100" }} />
                            <div className={`text-${language === 'ar' ? 'right' : 'left'}`}>
                                <div className="text-xs text-gray-400 font-medium">{t.chatbot.scenario.label}</div>
                                <div className="text-sm font-bold text-gray-800">{currentScenario?.label}</div>
                            </div>
                        </div>
                        <ChevronDown
                            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${showScenarioDropdown ? "rotate-180" : ""}`}
                        />
                    </button>

                    <AnimatePresence>
                        {showScenarioDropdown && (
                            <motion.div
                                initial={{ opacity: 0, y: -5, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -5, scale: 0.98 }}
                                transition={{ duration: 0.15 }}
                                className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                            >
                                <div className="p-2 max-h-[300px] overflow-y-auto">
                                    {scenarios.map((scenario) => (
                                        <button
                                            key={scenario.id}
                                            onClick={() => {
                                                setSelectedScenario(scenario.id);
                                                setShowScenarioDropdown(false);
                                            }}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-${language === 'ar' ? 'right' : 'left'} transition-all duration-150 ${selectedScenario === scenario.id
                                                ? "bg-primary/10 border border-primary/20"
                                                : "hover:bg-gray-50"
                                                }`}
                                        >
                                            <div className="flex-1">
                                                <div className="text-sm font-bold text-gray-800">{scenario.label}</div>
                                                <div className="text-[11px] text-gray-400">{scenario.description}</div>
                                            </div>
                                            {selectedScenario === scenario.id && (
                                                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#E65100" }} />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Chat Container */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
                >
                    {/* Messages Area */}
                    <div className="h-[50vh] overflow-y-auto p-4 sm:p-6 space-y-4">
                        <AnimatePresence>
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex gap-3 ${msg.role === "user" ? (language === 'ar' ? "flex-row-reverse" : "flex-row-reverse") : ""
                                        }`}
                                    style={{
                                        flexDirection: msg.role === "user" ? "row-reverse" : "row"
                                    }}
                                >
                                    {/* Avatar */}
                                    <div
                                        className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${msg.role === "bot"
                                            ? "bg-gradient-to-br from-primary to-primary-dark shadow-md shadow-primary/20"
                                            : "bg-gradient-to-br from-gray-600 to-gray-700"
                                            }`}
                                    >
                                        {msg.role === "bot" ? (
                                            <Bot className="w-5 h-5 text-white" />
                                        ) : (
                                            <User className="w-5 h-5 text-white" />
                                        )}
                                    </div>

                                    {/* Message Bubble */}
                                    <div className="max-w-[80%]">
                                        <div
                                            className={`rounded-2xl px-5 py-3 ${msg.role === "bot"
                                                ? "bg-soft-gray text-foreground rounded-tr-sm"
                                                : "bg-gradient-to-l from-primary to-primary-dark text-white rounded-tl-sm"
                                                }`}
                                        >
                                            {msg.role === "bot" ? (
                                                <div className="prose-sm">{renderMarkdown(msg.content)}</div>
                                            ) : (
                                                <p className="text-sm">{msg.content}</p>
                                            )}
                                        </div>
                                        {/* AI badge under bot messages */}
                                        {msg.role === "bot" && msg.id !== 0 && (
                                            <div className={`flex items-center gap-1 mt-1 text-[10px] font-medium ${msg.isAI ? "text-green-600" : "text-gray-400"}`}>
                                                {msg.isAI ? <Zap className="w-3 h-3" /> : <BookOpen className="w-3 h-3" />}
                                                {msg.isAI ? t.chatbot.status.aiResponse : t.chatbot.status.localResponse}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Typing Indicator */}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex gap-3"
                            >
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-md shadow-primary/20">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div className="bg-soft-gray rounded-2xl rounded-tr-sm px-5 py-4">
                                    <div className="flex gap-1.5">
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                            className="w-2 h-2 bg-primary/40 rounded-full"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                                            className="w-2 h-2 bg-primary/40 rounded-full"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                                            className="w-2 h-2 bg-primary/40 rounded-full"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Questions */}
                    <div className="px-4 sm:px-6 py-3 border-t border-gray-100 bg-soft-gray/50">
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-3.5 h-3.5 text-primary" />
                            <span className="text-xs font-medium text-text-muted">
                                {t.chatbot.input.quickQuestions}
                            </span>
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                            {quickQuestions.map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(q)}
                                    disabled={isTyping}
                                    className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-white border border-gray-200 text-text-muted hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all disabled:opacity-50"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="p-4 sm:p-6 border-t border-gray-100">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={t.chatbot.input.placeholder}
                                disabled={isTyping}
                                className="flex-1 px-5 py-3 rounded-xl border border-gray-200 bg-soft-gray focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm disabled:opacity-50"
                            />
                            <button
                                onClick={() => handleSend()}
                                disabled={!input.trim() || isTyping}
                                className="px-5 py-3 bg-gradient-to-l from-primary to-primary-dark text-white rounded-xl font-medium shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/35 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-md"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                        <p className="text-[10px] text-text-muted/60 mt-2 text-center">
                            {t.chatbot.input.disclaimer}
                            {isAIEnabled && " + AI Powered"}
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
