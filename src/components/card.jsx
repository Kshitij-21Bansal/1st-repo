import { Layers } from 'lucide-react';

export default function Card({ title, description, actionLabel, onAction }) {
    return (
        <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl border-2 border-slate-100 hover:border-teal-500/30 overflow-hidden flex flex-col justify-between h-full transition-all duration-300 transform hover:-translate-y-2 group">
            <div className="p-6">
                <div className="bg-emerald-50 text-emerald-700 p-3 rounded-2xl w-fit mb-4 group-hover:bg-amber-400 group-hover:text-amber-950 transition-all duration-300">
                    <Layers className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-black text-emerald-950 mb-2 transition-colors duration-200 group-hover:text-emerald-700">
                    {title}
                </h3>
                <p className="text-slate-600 text-xs font-bold leading-relaxed">
                    {description}
                </p>
            </div>

            {actionLabel && (
                <div className="px-6 pb-6 pt-0">
                    <button
                        onClick={onAction}
                        className="w-full text-center bg-gradient-to-r from-emerald-900 to-teal-800 text-yellow-300 hover:from-amber-400 hover:to-orange-500 hover:text-amber-950 font-black py-3.5 px-4 rounded-2xl transition-all duration-300 text-xs shadow-md tracking-wider transform active:scale-95 cursor-pointer border border-emerald-800/50"
                    >
                        {actionLabel}
                    </button>
                </div>
            )}
        </div>
    );
}