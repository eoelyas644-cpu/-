import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, AlertCircle, HelpCircle, ArrowLeft } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export default function FAQChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggestions for Egyptian Ministry of Education Portal
  const suggestions = [
    { text: "كيفية تسجيل أولى ابتدائي؟", label: "التسجيل الدراسي" },
    { text: "ما هي شروط التحويل بين المدارس؟", label: "تحويل المدارس" },
    { text: "طريقة سداد المصروفات كود فوري؟", label: "دفع المصروفات" },
    { text: "خطوات استخراج بيان نجاح؟", label: "بيان نجاح" },
  ];

  // Load welcome message when opened first time
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "model",
          text: "مرحباً بك! أنا مساعدك الذكي لبوابة وزارة التربية والتعليم المصرية. 🇪🇬✨\n\nكيف يمكنني مساعدتك اليوم في الاستعلام عن الخدمات الإلكترونية كالتسجيل الدراسي، التحويل بين المدارس، بيان النجاح، أو دفع المصروفات؟",
          timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }
  }, [messages.length]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Format history as required by Gemini SDK in backend
      const historyPayload = messages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "عذراً، فشل الاتصال بالخادم الذكي.");
      }

      const data = await response.json();
      const botMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      console.error("Chat error:", err);
      setErrorMsg(err.message || "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

  // Safe markdown bullet, bold, and line break parsing
  const parseBold = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-extrabold text-emerald-950">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  const renderMessageText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, i) => {
      // Bullet lists
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const content = line.trim().substring(2);
        return (
          <li key={i} className="list-disc list-inside mr-2 mb-1 text-[12px] leading-relaxed text-gray-800 text-right">
            {parseBold(content)}
          </li>
        );
      }
      // Numbered lists
      const matchNum = line.trim().match(/^(\d+)\.\s+(.*)$/);
      if (matchNum) {
        const content = matchNum[2];
        return (
          <li key={i} className="list-decimal list-inside mr-2 mb-1 text-[12px] leading-relaxed text-gray-800 text-right">
            {parseBold(content)}
          </li>
        );
      }
      // Header 3
      if (line.trim().startsWith("### ")) {
        return (
          <h5 key={i} className="text-[13px] font-bold text-emerald-900 mt-2.5 mb-1 text-right">
            {parseBold(line.trim().substring(4))}
          </h5>
        );
      }
      // Header 2
      if (line.trim().startsWith("## ")) {
        return (
          <h4 key={i} className="text-[14px] font-bold text-emerald-950 mt-3 mb-1 text-right">
            {parseBold(line.trim().substring(3))}
          </h4>
        );
      }
      // Spacer/break
      if (line.trim() === "") {
        return <div key={i} className="h-2" />;
      }
      // Normal paragraph
      return (
        <p key={i} className="text-[12px] leading-relaxed text-gray-800 mb-1 text-right">
          {parseBold(line)}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans flex flex-col items-start" dir="rtl">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[550px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col mb-4 overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-emerald-950 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                  <Bot className="w-5 h-5 text-amber-400" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-900 rounded-full animate-pulse" />
              </div>
              <div className="text-right">
                <h4 className="text-sm font-bold tracking-tight">مساعد البوابة الذكي</h4>
                <p className="text-[10px] text-emerald-200">الذكاء الاصطناعي التفاعلي للوزارة</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-white/10 rounded-xl transition-colors text-white/80 hover:text-white"
              title="إغلاق المحادثة"
              id="close-chatbot-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 max-w-[85%] ${
                  msg.role === "user" ? "mr-auto flex-row-reverse" : "ml-auto"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs ${
                    msg.role === "user"
                      ? "bg-amber-100 text-amber-800 border border-amber-200"
                      : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                  }`}
                >
                  {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                {/* Bubble */}
                <div className="space-y-1">
                  <div
                    className={`rounded-2xl p-3 shadow-sm text-right ${
                      msg.role === "user"
                        ? "bg-emerald-800 text-white rounded-tr-none"
                        : "bg-white text-gray-800 rounded-tl-none border border-gray-150/60"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <p className="text-[12px] leading-relaxed">{msg.text}</p>
                    ) : (
                      <div className="space-y-0.5">{renderMessageText(msg.text)}</div>
                    )}
                  </div>
                  <span className="block text-[9px] text-gray-400 text-right px-1">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 max-w-[80%] ml-auto">
                <div className="w-7 h-7 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700 animate-spin" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-none p-3.5 border border-gray-150/60 shadow-sm">
                  <div className="flex gap-1.5 items-center justify-center py-1">
                    <span className="w-1.5 h-1.5 bg-emerald-800 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-emerald-800 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-emerald-800 rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-50 border border-red-100 rounded-2xl p-3 flex items-start gap-2 text-red-800 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-1 text-right">
                  <strong className="font-bold">حدث خطأ أثناء إرسال الرسالة:</strong>
                  <p className="text-[11px] leading-relaxed text-red-700">{errorMsg}</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions Chips */}
          <div className="bg-white border-t border-gray-50 px-3 py-2 flex gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug.text)}
                disabled={isLoading}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-100/60 px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-all duration-150 disabled:opacity-50"
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 bg-white border-t border-gray-100 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="اكتب سؤالك هنا عن بوابة وزارة التعليم..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-gray-50/80 hover:bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-700 focus:outline-none rounded-xl p-2.5 text-xs text-right transition-colors"
              id="chatbot-input"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="bg-amber-600 hover:bg-amber-700 text-white p-2.5 rounded-xl disabled:bg-gray-100 disabled:text-gray-400 transition-colors shrink-0"
              title="إرسال الرسالة"
              id="chatbot-send-btn"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 ${
          isOpen
            ? "bg-amber-600 hover:bg-amber-700 rotate-90"
            : "bg-emerald-800 hover:bg-emerald-900 hover:scale-105"
        }`}
        title={isOpen ? "إغلاق المساعد" : "اسأل مساعد البوابة الذكي"}
        id="floating-chatbot-fab"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
}
