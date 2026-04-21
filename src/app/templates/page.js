"use client";

import React from "react";
import { 
  Globe, 
  Folders, 
  BarChart3, 
  Settings2, 
  Plus, 
  PlusCircle, 
  Layout, 
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Search,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

export default function TemplatesPage() {
  const templates = [
    {
      id: "juliakoz",
      name: "Luxe Boutique",
      description: "High-end, serif-driven design with integrated app-like mobile navigation. Ideal for beauty studios, clinics, and luxury boutiques.",
      tags: ["Luxury", "Premium", "App-Like"],
      color: "bg-[#C5A059]",
      accent: "text-[#C5A059]",
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      id: "organic",
      name: "Organic Luxe",
      description: "Minimalist, high-end design with fluid shapes and serif typography. Perfect for studios, clinics, and luxury brands.",
      tags: ["Minimal", "Serif", "High-End"],
      color: "bg-indigo-600",
      accent: "text-indigo-600",
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      id: "tech",
      name: "Industrial Pro",
      description: "Bold, high-contrast design inspired by local service excellence. Features urgency bars and category-specific badges.",
      tags: ["Services", "Bold", "Conversion"],
      color: "bg-red-600",
      accent: "text-red-600",
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      id: "darkluxe",
      name: "Dark Luxe",
      description: "Minimalist, obsidian-gold design for extreme luxury and exclusivity. Perfect for high-end boutique studios and clinical spaces.",
      tags: ["Minimal", "Dark Mode", "Exclusive"],
      color: "bg-[#0A0A0A]",
      accent: "text-[#D4AF37]",
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      id: "medicare",
      name: "MediCare Pro",
      description: "Pristine clinical design with high whitespace and teal accents. Designed for doctors, dentists, and professional medical centers.",
      tags: ["Medical", "Teal", "Clean"],
      color: "bg-[#0891B2]",
      accent: "text-[#0891B2]",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
    },
    {
      id: "techpro",
      name: "TechPro Elite",
      description: "High-urgency industrial design with safety orange accents. Optimized for plumbers, electricians, and 24/7 technical services.",
      tags: ["Industrial", "Urgency", "Orange"],
      color: "bg-[#F97316]",
      accent: "text-[#F97316]",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    }
  ];

  return (
    <div className="flex h-screen bg-[#FBFBFB] text-slate-900 font-sans selection:bg-black selection:text-white">
      {/* Sidebar (Consistent with Dashboard) */}
      <aside className="w-80 bg-white border-r border-slate-100 p-10 flex flex-col gap-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white rotate-3 shadow-xl">
            <Layout className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tighter leading-none">MasterTap</h1>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">Site Factory</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <Link href="/"><NavItem icon={<Folders />} label="Projects" /></Link>
          <NavItem icon={<BarChart3 />} label="Analytics" />
          <Link href="/templates"><NavItem icon={<Globe />} label="Templates" active /></Link>
          <NavItem icon={<Settings2 />} label="Settings" />
        </nav>

        <div className="p-8 bg-slate-50 rounded-[2.5rem] relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">Pro Support</p>
            <p className="text-sm font-bold leading-tight">Need a custom<br />template?</p>
            <button className="mt-4 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group-hover:text-black transition-colors opacity-40 group-hover:opacity-100">
              Contact Agency <PlusCircle className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-black/5 rounded-full blur-2xl group-hover:bg-black/10 transition-all" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-20">
        <header className="flex items-center justify-between mb-20">
          <div>
             <h2 className="text-5xl font-black tracking-tight mb-4">Template Library</h2>
             <p className="text-slate-400 font-medium">Choose the DNA of your next successful site.</p>
          </div>
          <div className="flex items-center gap-6">
             <div className="relative group">
                <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity" />
                <input 
                  type="text" 
                  placeholder="Search styles..." 
                  className="bg-white border-2 border-slate-100 rounded-full py-5 pl-14 pr-8 text-sm font-bold w-80 outline-none focus:border-black transition-all shadow-sm"
                />
             </div>
             <button className="bg-black text-white px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-2xl shadow-black/20 hover:scale-105 transition-all active:scale-95">
               <Plus className="w-4 h-4" /> Custom Build
             </button>
          </div>
        </header>

        {/* Template Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
          {templates.map((t) => (
            <div key={t.id} className="bg-white rounded-[3rem] border-2 border-slate-100 p-2 shadow-sm hover:shadow-2xl hover:border-black/5 transition-all group overflow-hidden">
               {/* Template Preview placeholder */}
               <div className={`aspect-[16/10] ${t.color} rounded-[2.5rem] mb-8 relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                  <div className="relative text-white flex flex-col items-center gap-4 text-center p-10">
                     <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/30 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                        {React.cloneElement(t.icon, { className: "w-10 h-10" })}
                     </div>
                     <h3 className="text-3xl font-black tracking-tighter uppercase">{t.name}</h3>
                  </div>
                  
                  {/* Floating Live Preview Badges */}
                  {['juliakoz', 'organic', 'tech', 'darkluxe', 'medicare', 'techpro'].includes(t.id) && (
                    <Link 
                      href={`/preview?project=${t.id === 'darkluxe' ? 'luxe_config' : t.id === 'medicare' ? 'medicare_config' : t.id === 'techpro' ? 'techpro_config' : t.id}`} 
                      className="absolute bottom-8 right-8 bg-white text-black px-6 py-4 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all cursor-pointer shadow-2xl"
                    >
                      Live Preview <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
               </div>

               <div className="p-8">
                  <div className="flex gap-2 mb-6">
                    {t.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-slate-50 text-[9px] font-black uppercase tracking-widest text-slate-400 rounded-lg">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-lg font-bold leading-relaxed mb-10 text-slate-600">
                    {t.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-slate-50 pt-8">
                     <div className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${t.accent}`} />
                        <span className="text-xs font-bold text-slate-400 italic">Universal Compatibility</span>
                     </div>
                     <Link href={`/create?template=${t.id}`} className="text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-2 transition-transform">
                        Select DNA <ArrowRight className="w-4 h-4" />
                     </Link>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <div className={`
      flex items-center gap-4 p-5 rounded-2xl cursor-pointer transition-all group
      ${active ? 'bg-black text-white shadow-xl rotate-0' : 'text-slate-400 hover:bg-slate-50 hover:text-black hover:translate-x-2'}
    `}>
      <div className={`transition-all ${active ? 'scale-110' : 'group-hover:scale-110 opacity-40 group-hover:opacity-100'}`}>
        {icon}
      </div>
      <span className="font-black text-[11px] uppercase tracking-widest">{label}</span>
    </div>
  );
}
