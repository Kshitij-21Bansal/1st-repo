import { useState, useRef } from 'react';
import Hero from '../components/Hero';
import Card from '../components/Card';
import { AlertTriangle, Send, RefreshCw, HelpCircle, Leaf, User, Sparkles } from 'lucide-react';

export default function Home() {
    const chatSectionRef = useRef(null);

    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: 'Namaskar! I am your Mandakini Mountain Crop Assistant. How can I help you today with your crops?' },
        { id: 2, sender: 'user', text: 'My beans have yellow spots on the leaves, what do I do?' },
        { id: 3, sender: 'bot', text: 'Based on Uttarakhand highland conditions, yellow spots on kidney beans (Rajma) often indicate Anthracnose or a fungal infection due to valley moisture. 1. Remove infected leaves immediately. 2. Apply a diluted organic neem oil spray during early morning hours. 3. Ensure proper drainage between terrace steps.' }
    ]);
    const [inputValue, setInputValue] = useState('');

    const suggestions = [
        "🍁 White powder on Mandua",
        "🌿 Organic pest control for Rajma",
        "📦 Best post-harvest storage"
    ];

    const handleSend = (textToSend) => {
        const text = textToSend || inputValue;
        if (!text.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: text };
        const botMsg = {
            id: Date.now() + 1,
            sender: 'bot',
            text: `Analyzing "${text}" against regional soil profiles... Adjust irrigation across your step terrace zones. Verify this remediation action directly with an agricultural extension officer.`
        };

        setMessages(prev => [...prev, userMsg, botMsg]);
        if (!textToSend) setInputValue('');
    };

    return (
        <div className="space-y-12 pb-16 bg-gradient-to-b from-emerald-50 via-teal-50 to-amber-50/40 min-h-screen">
            <Hero onCtaClick={() => chatSectionRef.current?.scrollIntoView({ behavior: 'smooth' })} />

            {/* Main Interactive Chat Interface Container */}
            <div ref={chatSectionRef} className="max-w-4xl mx-auto px-4 scroll-mt-6">
                <div className="bg-white rounded-3xl shadow-2xl border-2 border-emerald-500/20 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/40">

                    {/* Animated Glow Alert Bar */}
                    <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border-b-2 border-amber-500/20 p-4 flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5 animate-bounce" />
                        <div className="text-sm text-amber-950 font-medium">
                            <span className="font-extrabold text-amber-700">Strict Mountain Advisory Protocol:</span> Calibrated exclusively for Uttarakhand microclimates. Verify actions with extension systems.
                        </div>
                    </div>

                    {/* Premium High-Contrast Header */}
                    <div className="bg-gradient-to-r from-emerald-800 via-teal-700 to-emerald-900 px-6 py-5 flex justify-between items-center border-b border-emerald-900 shadow-inner">
                        <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-br from-amber-400 to-yellow-500 p-2 rounded-2xl shadow-md ring-4 ring-emerald-400/30">
                                <Leaf className="h-5 w-5 text-emerald-950 animate-pulse" />
                            </div>
                            <div>
                                <h3 className="font-black text-lg tracking-wide bg-gradient-to-r from-yellow-300 to-emerald-100 bg-clip-text text-transparent">Agri-Advisory Intelligent Framework</h3>
                                <span className="text-xs text-teal-200 flex items-center gap-1.5 font-bold">
                                    <span className="h-2 w-2 rounded-full bg-yellow-400 inline-block animate-ping"></span>
                                    Active Core Prototype (Gemini Pipeline)
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={() => setMessages([{ id: 1, sender: 'bot', text: 'Chat system refreshed.' }])}
                            className="text-amber-300 hover:text-amber-100 bg-emerald-950/40 hover:bg-emerald-950/80 px-4 py-2 rounded-xl transition-all duration-200 flex items-center gap-2 text-xs font-black border border-emerald-500/30 shadow-sm transform hover:scale-105 active:scale-95"
                        >
                            <RefreshCw className="h-3.5 w-3.5" /> RE-BOOT
                        </button>
                    </div>

                    {/* Colorful Message Sandbox */}
                    <div className="h-96 bg-gradient-to-b from-slate-50 to-teal-50/20 p-6 overflow-y-auto space-y-4 flex flex-col">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex gap-3 max-w-[85%] rounded-2xl p-4 shadow-md transition-all duration-300 transform hover:scale-[1.01] ${msg.sender === 'user'
                                        ? 'bg-gradient-to-br from-teal-600 to-emerald-700 text-teal-50 border border-teal-500/30 rounded-br-none self-end shadow-emerald-700/10 font-medium'
                                        : 'bg-gradient-to-br from-white to-amber-50/20 text-emerald-950 border-l-4 border-l-amber-500 border-y border-r border-slate-100 rounded-bl-none self-start shadow-slate-200/60 font-semibold'
                                    }`}
                            >
                                <div className="shrink-0 mt-0.5">
                                    {msg.sender === 'user' ? <User className="h-4 w-4 text-amber-300" /> : <Sparkles className="h-4 w-4 text-amber-500" />}
                                </div>
                                <p className="leading-relaxed text-sm">{msg.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Interactive Quick-Click Pills */}
                    <div className="px-6 py-4 bg-gradient-to-r from-slate-50 via-emerald-50/30 to-slate-50 border-t-2 border-slate-100 flex flex-wrap gap-2.5 items-center">
                        <span className="text-xs font-black text-emerald-800 uppercase tracking-widest flex items-center gap-1">
                            <HelpCircle className="h-3.5 w-3.5 text-amber-500" /> Hot Topics:
                        </span>
                        {suggestions.map((topic, index) => (
                            <button
                                key={index}
                                onClick={() => handleSend(topic)}
                                className="text-xs bg-white text-emerald-900 px-4 py-2 border-2 border-emerald-600/10 rounded-xl hover:border-emerald-500 hover:bg-emerald-600 hover:text-yellow-200 font-bold transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 cursor-pointer"
                            >
                                {topic}
                            </button>
                        ))}
                    </div>

                    {/* Kinetic Neon-Accent Input Bar */}
                    <div className="p-4 border-t border-slate-100 bg-white flex gap-3 items-center">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Query live crop health metrics or plant diagnostics..."
                            className="flex-1 px-4 py-4 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all duration-200 text-sm font-bold text-emerald-950 placeholder-slate-400 bg-slate-50/50 focus:bg-white"
                        />
                        <button
                            onClick={() => handleSend()}
                            className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-amber-950 font-black px-6 py-4 rounded-2xl transition-all duration-300 flex items-center justify-center shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transform hover:scale-105 active:scale-95 cursor-pointer group border border-orange-400/20"
                        >
                            <Send className="h-4 w-4 text-emerald-950 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </button>
                    </div>

                </div>
            </div>

            {/* Grid Guide Framework */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-10">
                    <h2 className="text-3xl font-black tracking-tight bg-gradient-to-r from-emerald-900 to-teal-700 bg-clip-text text-transparent">Regional Interactive Diagnostics</h2>
                    <p className="text-sm text-emerald-700 font-bold mt-2">Trigger direct diagnostic matrices parameters into your chat simulation timeline.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card
                        title="Kidney Beans (Rajma)"
                        description="Fungal rustic variants common to highland cloud moisture canopies."
                        actionLabel="⚡ Initialize Rajma Matrix"
                        onAction={() => handleSend("Analyze regional Rajma rustic fungal anomalies")}
                    />
                    <Card
                        title="Finger Millet (Mandua)"
                        description="Blast pathogens detection parameters tailored for premium organic steps."
                        actionLabel="⚡ Initialize Blast Protocol"
                        onAction={() => handleSend("Execute regional Mandua Blast pathogen analysis")}
                    />
                    <Card
                        title="Post-Harvest Logistical Nodes"
                        description="Thermal threshold monitors protecting cargo value variables inside mountain trucks."
                        actionLabel="⚡ Initialize Logistics Ledger"
                        onAction={() => handleSend("Display local post-harvest temperature thresholds")}
                    />
                </div>
            </div>
        </div>
    );
}