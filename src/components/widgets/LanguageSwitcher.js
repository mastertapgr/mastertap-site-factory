"use client";

import React from "react";
import { Globe, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ languages, activeLang, onLangChange, className }) {
  const [isOpen, setIsOpen] = React.useState(false);

  if (!languages || languages.length <= 1) return null;

  const langNames = {
    el: { label: "Ελληνικά", flag: "🇬🇷", code: "GR" },
    en: { label: "English", flag: "🇬🇧", code: "EN" },
    uk: { label: "Українська", flag: "🇺🇦", code: "UK" }
  };

  return (
    <div className={cn("relative", className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-white/5 hover:bg-white/10 backdrop-blur-2xl border border-white/10 px-4 py-2.5 rounded-2xl transition-all active:scale-95 group shadow-2xl"
      >
        <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[12px] group-hover:bg-[var(--color-primary)] transition-all duration-500">
          <Globe className="w-3.5 h-3.5 text-white opacity-40 group-hover:opacity-100 transition-colors" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 text-white">
          <span className="opacity-60">{langNames[activeLang]?.flag}</span>
          <span>{langNames[activeLang]?.code}</span>
        </span>
        <ChevronDown className={cn("w-3 h-3 text-white opacity-20 transition-transform duration-500", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-3 right-0 w-56 bg-[#0F172A]/90 backdrop-blur-3xl border border-white/10 rounded-[2rem] shadow-[0_32px_64px_rgba(0,0,0,0.5)] overflow-hidden z-[1001] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-2.5 space-y-1.5">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  onLangChange(lang);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group",
                  activeLang === lang 
                  ? "bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/20" 
                  : "hover:bg-white/5 text-white/40 hover:text-white"
                )}
              >
                <div className="flex items-center gap-4">
                  <span className="text-lg group-hover:scale-110 transition-transform duration-500">{langNames[lang]?.flag}</span>
                  <div className="flex flex-col items-start leading-none gap-1">
                    <span className="text-[10px] font-black uppercase tracking-widest">{langNames[lang]?.label}</span>
                    <span className="text-[8px] font-bold opacity-30 group-hover:opacity-60 uppercase">{langNames[lang]?.code} System</span>
                  </div>
                </div>
                {activeLang === lang ? (
                  <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-white/5 group-hover:bg-white/20 transition-colors" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
