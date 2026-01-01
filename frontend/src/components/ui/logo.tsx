import React from "react";

export const Logo = ({ className = "w-8 h-8", textClassName = "text-xl" }: { className?: string, textClassName?: string }) => (
    <div className="flex items-center gap-2.5 group cursor-default select-none">
        <div className={`relative flex items-center justify-center bg-gradient-to-br from-primary to-indigo-600 rounded-lg text-white shadow-lg shadow-indigo-500/20 transform group-hover:scale-105 transition-all duration-300 ${className}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3/5 h-3/5">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
            </svg>
        </div>
        <span className={`font-extrabold tracking-tight text-slate-900 ${textClassName}`}>
            Pulse<span className="text-primary">Hire</span>
        </span>
    </div>
);
