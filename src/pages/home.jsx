import { useState, useRef } from 'react';
// Week 3 UI Library Atoms safely imported from your repository workspace
import { Button, Input, Modal, Toast, Loader } from '../components/ui';
import {
    AlertTriangle,
    Send,
    RefreshCw,
    HelpCircle,
    Leaf,
    User,
    Sparkles,
    Sun,
    Moon,
    MessageSquare,
    LayoutDashboard,
    Info,
    LogIn,
    LogOut
} from 'lucide-react';

export default function Home() {
    const chatSectionRef = useRef(null);

    // Week 3 Dynamic Theme Toggle State Engine
    const [darkMode, setDarkMode] = useState(false);

    // Week 3 Extra Interactivity States for UI Library Compliance
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false); // Controls Supervisor Profile Portal Action
    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Authentication State
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [supervisorId, setSupervisorId] = useState('');

    // Week 2 Core Interactive Message Timeline Array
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

    const triggerToast = (msg) => {
        setToastMsg(msg);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const handleSend = (textToSend) => {
        const text = textToSend || inputValue;
        if (!text.trim()) return;

        setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: text }]);
        if (!textToSend) setInputValue('');

        setIsLoading(true);

        setTimeout(() => {
            setIsLoading(false);
            setMessages(prev => [
                ...prev,
                { id: Date.now() + 1, sender: 'bot', text: `Analyzing "${text}" against regional soil profiles... Adjust irrigation parameters across your step terrace zones and cross-verify with local agricultural extension systems.` }
            ]);
            triggerToast("Diagnostics analysis node stream updated.");
        }, 1000);
    };

    // Nav Action Route Click Handlers
    const handleNavAction = (destination) => {
        triggerToast(`Navigating context channel grid to: ${destination}`);
        if (destination === 'Chatbot' && chatSectionRef.current) {
            chatSectionRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Profile Action Login Controller
    const handleLoginSubmit = (e) => {
        e.preventDefault();
        if (!supervisorId.trim()) {
            triggerToast("Error: Please enter a valid Supervisor ID.");
            return;
        }
        setIsLoggedIn(true);
        setIsAuthModalOpen(false);
        triggerToast(`Welcome back, Supervisor ${supervisorId}! Portal connected.`);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setSupervisorId('');
        triggerToast("Supervisor session terminated safely.");
    };

    return (
        // PARENT CONTAINER WRAPPER
        <div className={`min-h-screen pb-16 transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-100 dark' : 'bg-gradient-to-b from-emerald-50 via-teal-50 to-amber-50/40 text-slate-900'}`}>

            {/* FIXED PLATFORM HEADER NAVIGATION BLOCK */}
            <nav className={`w-full border-b transition-colors duration-200 shadow-md ${darkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-emerald-800 border-emerald-950 text-white'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

                    {/* Logo Brand Segment */}
                    <div className="flex items-center gap-2 cursor-pointer transform hover:scale-105 transition-all" onClick={() => handleNavAction('Home Dashboard')}>
                        <Leaf className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-yellow-300'}`} />
                        <span className="font-black text-sm tracking-widest uppercase">Agri-Allied AI</span>
                    </div>

                    {/* Core Navigation Links - FIXED: Added high-contrast visibility icons & dynamic event binding triggers */}
                    <div className="hidden md:flex items-center space-x-6 text-xs font-black uppercase tracking-wider">
                        <button
                            onClick={() => handleNavAction('Chatbot')}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all cursor-pointer ${darkMode ? 'text-emerald-400 bg-emerald-950/30' : 'text-yellow-300 bg-emerald-900/50'}`}
                        >
                            <MessageSquare className="h-4 w-4" />
                            <span>Chatbot</span>
                        </button>

                        <button
                            onClick={() => handleNavAction('Dashboard Matrices')}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl opacity-80 hover:opacity-100 hover:bg-black/10 transition-all cursor-pointer"
                        >
                            <LayoutDashboard className="h-4 w-4" />
                            <span>Dashboard</span>
                        </button>

                        <button
                            onClick={() => handleNavAction('About Platform Guidelines')}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl opacity-80 hover:opacity-100 hover:bg-black/10 transition-all cursor-pointer"
                        >
                            <Info className="h-4 w-4" />
                            <span>About</span>
                        </button>
                    </div>

                    {/* Action Profile Controller Hub Stack */}
                    <div className="flex items-center gap-3">

                        {/* Theme Toggle Button */}
                        <button
                            onClick={() => {
                                setDarkMode(!darkMode);
                                triggerToast(`Theme toggled to ${!darkMode ? 'Dark View' : 'Light Matrix Mode'}`);
                            }}
                            className={`p-2.5 rounded-xl border transition-all cursor-pointer transform hover:scale-105 active:scale-95 ${darkMode ? 'bg-slate-900 border-slate-700 text-yellow-400' : 'bg-emerald-900 border-emerald-700 text-emerald-100 hover:text-white'}`}
                            title="Toggle Layout Visuals"
                        >
                            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>

                        {/* Profile Button - FIXED: Triggers authentic popup dialog box view layer when executed */}
                        <button
                            onClick={() => setIsAuthModalOpen(true)}
                            className={`p-2.5 rounded-full border shadow-sm transition-all transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center relative ${isLoggedIn
                                    ? 'bg-amber-500 border-amber-600 text-slate-950'
                                    : darkMode ? 'bg-slate-900 border-slate-700 text-emerald-400' : 'bg-emerald-900/60 border-emerald-700 text-white'
                                }`}
                            title={isLoggedIn ? `Logged in as ${supervisorId}` : "Open Supervisor Portal Authentication"}
                        >
                            <User className="h-4 w-4" />
                            {isLoggedIn && (
                                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white animate-pulse" />
                            )}
                        </button>
                    </div>

                </div>
            </nav>

            {/* HERO HERO CONTAINER BLOCK */}
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4 pt-12">
                <div className="flex justify-center">
                    <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black border tracking-widest uppercase ${darkMode ? 'bg-amber-400/10 text-amber-300 border-amber-400/20' : 'bg-emerald-100 text-emerald-800 border-emerald-200/60'
                        }`}>
                        <Sparkles className="h-3 w-3 animate-pulse" /> MANDAKINI ORGANIC PROTOTYPE NODE
                    </span>
                </div>
                <h1 className={`text-4xl sm:text-6xl font-black tracking-tight leading-none ${darkMode ? 'text-white' : 'text-emerald-900'
                    }`}>
                    Uttarakhand Mountain Crop Advisory AI
                </h1>
                <p className={`text-sm font-bold max-w-2xl mx-auto leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    Instant diagnostic guidance parameters mapping step diseases, botanical anomalies, and strict organic storage rules for field supervisors.
                </p>
            </div>

            {/* CORE CHAT INTERFACE BOUNDARY CONTAINER */}
            <div ref={chatSectionRef} className="max-w-4xl mx-auto px-4 mt-10">
                <div className={`rounded-3xl shadow-2xl overflow-hidden border-2 transition-all duration-300 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-emerald-500/20'
                    }`}>

                    {/* Disclaimer Banner Compliance Node */}
                    <div className={`border-b-2 p-4 flex items-start gap-3 ${darkMode ? 'bg-amber-500/10 border-amber-500/20 text-amber-300' : 'bg-amber-50 border-amber-200/60 text-amber-950'}`}>
                        <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                        <div className="text-sm font-medium">
                            <span className="font-black">Strict Mountain Advisory Protocol:</span> Calibrated exclusively for Uttarakhand microclimates. Verify actions with extension systems.
                        </div>
                    </div>

                    {/* Core App Chat Room Header Bar */}
                    <div className={`px-6 py-5 flex justify-between items-center border-b shadow-inner ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gradient-to-r from-emerald-800 via-teal-700 to-emerald-900 border-emerald-950'
                        }`}>
                        <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-br from-amber-400 to-yellow-500 p-2.5 rounded-2xl shadow-md">
                                <Leaf className="h-5 w-5 text-slate-950" />
                            </div>
                            <div>
                                <h3 className={`font-black text-md tracking-wide ${darkMode ? 'text-slate-100' : 'text-yellow-300'}`}>Agri-Advisory Assistant</h3>
                                <span className={`text-xs flex items-center gap-1.5 font-bold ${darkMode ? 'text-teal-400' : 'text-teal-200'}`}>
                                    <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block animate-ping"></span>
                                    Active Prototype (Gemini Connected)
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                setMessages([{ id: Date.now(), sender: 'bot', text: 'Chat context reset completed safely.' }]);
                                triggerToast('System Stream Flushed.');
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-black tracking-wider flex items-center gap-1.5 border transition-all cursor-pointer ${darkMode ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800' : 'bg-emerald-950/40 border-emerald-500/20 text-amber-300 hover:bg-emerald-950/70'
                                }`}
                        >
                            <RefreshCw className="h-3 w-3" /> CLEAR
                        </button>
                    </div>

                    {/* Interactive Message Dialogue Sandbox Map Area */}
                    <div className={`h-96 p-6 overflow-y-auto space-y-4 flex flex-col border-b ${darkMode ? 'bg-slate-950 border-slate-900' : 'bg-gradient-to-b from-slate-50 to-teal-50/20 border-slate-100'
                        }`}>
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex gap-3 max-w-[85%] rounded-2xl p-4 shadow-md transition-all duration-200 ${msg.sender === 'user'
                                        ? 'bg-gradient-to-br from-teal-600 to-emerald-700 text-teal-50 border border-teal-500/20 rounded-br-none self-end'
                                        : darkMode
                                            ? 'bg-slate-900 text-emerald-300 border border-slate-800 rounded-bl-none self-start font-medium'
                                            : 'bg-white text-emerald-950 border-l-4 border-l-amber-500 border-y border-r border-slate-100 rounded-bl-none self-start font-semibold'
                                    }`}
                            >
                                <div className="shrink-0 mt-0.5">
                                    {msg.sender === 'user' ? <User className="h-4 w-4 text-amber-300" /> : <Sparkles className="h-4 w-4 text-amber-500" />}
                                </div>
                                <p className="leading-relaxed text-sm">{msg.text}</p>
                            </div>
                        ))}

                        <Loader isLoading={isLoading} />
                    </div>

                    {/* Quick Filter Selection Prompt Chips */}
                    <div className={`px-6 py-4 flex flex-wrap gap-2.5 items-center border-b ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                        <span className="text-xs font-black text-emerald-800 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1">
                            <HelpCircle className="h-3.5 w-3.5" /> Quick Ask:
                        </span>
                        {suggestions.map((topic, index) => (
                            <button
                                key={index}
                                onClick={() => handleSend(topic)}
                                className={`text-xs px-3.5 py-1.5 border-2 rounded-xl font-bold transition-all duration-200 shadow-sm cursor-pointer ${darkMode
                                        ? 'bg-slate-900 text-slate-300 border-slate-800 hover:border-emerald-500 hover:text-white'
                                        : 'bg-white text-emerald-900 border-emerald-600/10 hover:border-emerald-500 hover:bg-emerald-600 hover:text-white'
                                    }`}
                            >
                                {topic}
                            </button>
                        ))}
                    </div>

                    {/* Control Form Entry Input Panel System Row */}
                    <div className={`p-4 flex gap-3 items-center ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                        <div className="flex-1">
                            <Input
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask about crop health, organic storage, etc..."
                                className={darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50'}
                            />
                        </div>
                        <Button onClick={() => handleSend()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>

                </div>
            </div>

            {/* REGIONAL MATRIX INFO COMPONENT SECTION */}
            <div className="max-w-4xl mx-auto px-4 mt-12 text-center">
                <h2 className="text-2xl font-black tracking-tight">Regional Crop Matrices</h2>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 mb-6">Tap a category to fetch contextual diagnostics data framework guidelines.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div
                        onClick={() => handleSend("Analyze regional Kidney Beans (Rajma) rustic fungal fields")}
                        className={`p-5 rounded-2xl border-2 shadow-sm transition-all cursor-pointer transform hover:-translate-y-0.5 ${darkMode ? 'bg-slate-950 border-slate-800 hover:border-emerald-500' : 'bg-white border-slate-100 hover:border-emerald-500/40'
                            }`}
                    >
                        <h4 className="font-black text-sm text-emerald-600 dark:text-emerald-400">Kidney Beans (Rajma)</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Fungal rustic variants common to highland cloud moisture canopies.</p>
                    </div>

                    <div
                        onClick={() => handleSend("Execute regional Finger Millet (Mandua) Blast tracking parameters")}
                        className={`p-5 rounded-2xl border-2 shadow-sm transition-all cursor-pointer transform hover:-translate-y-0.5 ${darkMode ? 'bg-slate-950 border-slate-800 hover:border-emerald-500' : 'bg-white border-slate-100 hover:border-emerald-500/40'
                            }`}
                    >
                        <h4 className="font-black text-sm text-emerald-600 dark:text-emerald-400">Finger Millet (Mandua)</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Blast pathogen variants mapped against terrace moisture levels.</p>
                    </div>
                </div>

                <div className="mt-8 flex justify-center">
                    <Button variant="secondary" onClick={() => setIsModalOpen(true)}>⚙️ MONITOR APP TELEMETRY LOGS</Button>
                </div>
            </div>

            {/* Week 3 Telemetry Info Modal Overlay */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="System Engine Diagnostic Log">
                <div className="space-y-3 text-sm font-medium">
                    <p>Your library's modular custom items are mounted safely and active across components.</p>
                    <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl font-mono text-xs text-emerald-400">
                        🟢 status_node: ready_v3_main | latency: 24ms
                    </div>
                </div>
            </Modal>

            {/* Week 2 Supervisor Portal Sign-In Action Modal Overlay */}
            <Modal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} title="Supervisor Portal Security Gateway">
                {isLoggedIn ? (
                    <div className="space-y-4 text-center py-4">
                        <div className="mx-auto w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold text-lg">✓</div>
                        <p className="text-sm font-bold">Currently Authenticated: <span className="font-mono text-emerald-600">{supervisorId}</span></p>
                        <div className="pt-4 flex justify-center">
                            <Button variant="danger" onClick={handleLogout}>
                                <LogOut className="h-4 w-4 mr-2" /> DISCONNECT PORTAL SESSION
                            </Button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleLoginSubmit} className="space-y-4 pt-2">
                        <p className="text-xs font-bold text-slate-500">Access Restricted to Authorized Mandakini Produce Collective Field Supervisors.</p>
                        <div>
                            <Input
                                label="Supervisor ID"
                                placeholder="e.g., MOPC_XXXX"
                                value={supervisorId}
                                onChange={(e) => setSupervisorId(e.target.value)}
                                required
                            />
                        </div>
                        <div className="pt-2 flex justify-end gap-2">
                            <Button type="button" variant="secondary" onClick={() => setIsAuthModalOpen(false)}>Cancel</Button>
                            <Button type="submit" variant="primary">
                                <LogIn className="h-4 w-4 mr-2" /> SIGN IN
                            </Button>
                        </div>
                    </form>
                )}
            </Modal>

            {/* Week 3 Toast Pipeline Alert */}
            <Toast message={toastMsg} isVisible={showToast} />

        </div>
    );
}
