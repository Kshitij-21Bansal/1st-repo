import { Sparkles } from 'lucide-react';

export default function Hero({ onCtaClick }) {
    return (
        <div className="bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-900 text-emerald-50 py-20 px-4 text-center border-b-4 border-amber-400 relative overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none"></div>
            <div className="max-w-3xl mx-auto relative z-10 space-y-6">
                <span className="inline-flex items-center gap-1.5 bg-amber-400/10 text-amber-300 px-4 py-1.5 rounded-full text-xs font-extrabold border border-amber-400/20 tracking-widest uppercase">
                    <Sparkles className="h-3 w-3" /> Mandakini Organic Prototype Node
                </span>
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none bg-gradient-to-r from-yellow-300 via-emerald-200 to-teal-100 bg-clip-text text-transparent drop-shadow-sm">
                    Uttarakhand Mountain Crop Advisory AI
                </h1>
                <p className="text-sm sm:text-base text-emerald-200/80 font-medium max-w-2xl mx-auto leading-relaxed">
                    Instant diagnostic guidance parameters mapping crop diseases, botanical anomalies, and strict organic storage rules for field supervisors.
                </p>
                <div className="flex justify-center pt-4">
                    <button
                        onClick={onCtaClick}
                        className="bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-emerald-950 font-black text-sm uppercase tracking-wider px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/10 hover:shadow-amber-500/30 transform transition-all duration-300 hover:-translate-y-1 active:translate-y-0 cursor-pointer border-2 border-yellow-300/20"
                    >
                        Launch System Stream
                    </button>
                </div>
            </div>
        </div>
    );
}