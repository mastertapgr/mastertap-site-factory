"use client";

import React, { useState } from "react";
import { 
  Sparkles, 
  Send, 
  MapPin, 
  Phone, 
  Briefcase, 
  Dna, 
  Loader2, 
  CheckCircle2, 
  Terminal,
  ArrowRight,
  Globe,
  Rocket,
  Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function GenerationCenter() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [result, setResult] = useState(null);
  const [spawning, setSpawning] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("juliakoz");
  const [languages, setLanguages] = useState(["el"]);
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    city: "",
    phone: "",
    address: "",
    services: "",
    extraInfo: ""
  });

  const templates = [
    { id: "juliakoz", name: "Luxe Boutique", icon: <Sparkles />, color: "bg-[#C5A059]" },
    { id: "organic", name: "Organic Luxe", icon: <Globe />, color: "bg-indigo-600" },
    { id: "tech", name: "Industrial Pro", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>, color: "bg-red-600" },
    { id: "darkluxe", name: "Dark Luxe", icon: <Sparkles />, color: "bg-black" },
    { id: "medicare", name: "MediCare Pro", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>, color: "bg-[#0891B2]" },
    { id: "techpro", name: "TechPro Elite", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>, color: "bg-[#F97316]" }
  ];

  const toggleLanguage = (lang) => {
    setLanguages(prev => 
      prev.includes(lang) 
        ? (prev.length > 1 ? prev.filter(l => l !== lang) : prev) 
        : [...prev, lang]
    );
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setSuccess(false);

    try {
      const res = await fetch('/api/generate-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          templateId: selectedTemplate,
          languages: languages
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setResult(data);
      setSuccess(true);
    } catch (err) {
      alert("σφάλμα: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSpawn = async () => {
    if (!result) return;
    setSpawning(true);
    try {
      const res = await fetch('/api/spawn-site', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          clientName: formData.businessName,
          config: result.config 
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      alert("✅ Site Spawned Successfully! Path: " + data.path);
    } catch (err) {
      alert("Spawn Error: " + err.message);
    } finally {
      setSpawning(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1C1C1C] font-sans">
      
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header Section */}
        <div className="mb-12 md:mb-20 space-y-4">
          <div className="flex items-center gap-3 bg-white w-fit px-4 py-2 rounded-full border border-black/5 shadow-sm">
            <Rocket className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Factory Command Center v5.1 i18n</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-serif tracking-tighter leading-[0.85]">
            Generate <span className="italic block text-primary">Master Sites</span> <br />
            <span className="font-light">with AI intelligence.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
          
          {/* Input Form Column */}
          <div className="lg:col-span-5 space-y-8 md:space-y-12">
            <form onSubmit={handleGenerate} className="space-y-8 bg-white p-6 md:p-10 rounded-[3rem] border border-black/5 shadow-xl shadow-black/[0.02]">
              
              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-40 px-2 text-primary">
                  <Dna className="w-4 h-4" />
                  <label className="text-[10px] font-black uppercase tracking-widest">Select Template DNA</label>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {templates.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTemplate(t.id)}
                      className={cn(
                        "flex flex-col items-center gap-3 p-4 rounded-3xl border-2 transition-all",
                        selectedTemplate === t.id ? "border-primary bg-primary/5 shadow-lg" : "border-black/5 opacity-50 grayscale hover:grayscale-0"
                      )}
                    >
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", t.color)}>
                        {t.icon}
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest">{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-40 px-2 text-primary">
                  <Globe className="w-4 h-4" />
                  <label className="text-[10px] font-black uppercase tracking-widest">Target Languages</label>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "el", label: "Ελληνικά", flag: "🇬🇷" },
                    { id: "en", label: "English", flag: "🇬🇧" },
                    { id: "uk", label: "Українська", flag: "🇺🇦" }
                  ].map(l => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => toggleLanguage(l.id)}
                      className={cn(
                        "px-4 py-3 rounded-2xl flex items-center gap-2 text-[11px] font-black transition-all",
                        languages.includes(l.id) ? "bg-[#1C1C1C] text-white shadow-xl" : "bg-black/5 opacity-40"
                      )}
                    >
                      <span>{l.flag}</span>
                      <span className="uppercase tracking-widest">{l.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-black/5 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <InputGroup 
                    label="Business Name" 
                    icon={<Globe />} 
                    value={formData.businessName} 
                    onChange={(v) => setFormData({...formData, businessName: v})} 
                    placeholder="π.χ. Barber Shop"
                  />
                   <InputGroup 
                    label="Industry" 
                    icon={<Briefcase />} 
                    value={formData.industry} 
                    onChange={(v) => setFormData({...formData, industry: v})} 
                    placeholder="π.χ. Κομμωτήριο"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <InputGroup 
                    label="City" 
                    icon={<MapPin />} 
                    value={formData.city} 
                    onChange={(v) => setFormData({...formData, city: v})} 
                    placeholder="π.χ. Αγρίνιο"
                  />
                   <InputGroup 
                    label="Phone" 
                    icon={<Phone />} 
                    value={formData.phone} 
                    onChange={(v) => setFormData({...formData, phone: v})} 
                    placeholder="69x..."
                  />
                </div>

                <InputGroup 
                  label="Services / Info (Optional)" 
                  value={formData.services} 
                  onChange={(v) => setFormData({...formData, services: v})} 
                  placeholder="Tell us everything about the business. Products, vibes, history..."
                  isTextArea
                />
              </div>

              <button 
                type="submit"
                disabled={loading || !formData.businessName || !formData.industry}
                className="w-full bg-primary text-white py-6 rounded-full font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-4 shadow-2xl shadow-primary/30 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                {loading ? "Neural Synthesis..." : "Generate Site DNA"}
              </button>
            </form>

            <div className="p-10 bg-[#1C1C1C] text-white rounded-[3rem] space-y-6">
              <h4 className="text-xl font-serif italic">Generation Stats</h4>
              <div className="space-y-4 opacity-70">
                <div className="flex justify-between text-xs font-bold border-b border-white/10 pb-2">
                  <span>Engine</span>
                  <span className="text-primary">Claude 3.5/4.6 Sonnet</span>
                </div>
                <div className="flex justify-between text-xs font-bold border-b border-white/10 pb-2">
                  <span>Avg. latency</span>
                  <span>14.2s</span>
                </div>
                <div className="flex justify-between text-xs font-bold">
                  <span>Avg. Cost</span>
                  <span>€0.03 / generation</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results/Monitor Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!result && !loading ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[500px] border-2 border-dashed border-black/10 rounded-[4rem] flex flex-col items-center justify-center text-center p-20 opacity-20"
                >
                  <Dna className="w-20 h-20 mb-8 animate-pulse" />
                  <p className="text-xl font-serif italic">Enter business data to begin the <br /> MasterTap Generation Pipeline.</p>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  {/* Results Display */}
                  <div className="bg-white rounded-[3.5rem] border border-black/5 shadow-2xl overflow-hidden flex flex-col h-full max-h-[800px]">
                    <div className="p-8 border-b border-black/5 bg-[#1C1C1C] text-white flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Terminal className="w-5 h-5 text-primary" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Generated Config.json</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         <span className="text-[10px] font-bold opacity-60">Ready to Spawn</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-10 bg-slate-50 font-mono text-[11px] leading-relaxed text-slate-800">
                       {loading ? (
                         <div className="flex items-center gap-4 animate-pulse">
                            <Zap className="w-5 h-5 text-primary" />
                            <span>Claude is conceptualizing the business...</span>
                         </div>
                       ) : (
                         <pre>{JSON.stringify(result.config, null, 2)}</pre>
                       )}
                    </div>

                    {!loading && result && (
                      <div className="p-10 bg-white border-t border-black/5 flex items-center justify-between">
                         <div className="space-y-1">
                            <p className="text-[9px] font-black opacity-30 uppercase tracking-[0.2em]">Usage Analytics</p>
                            <p className="text-xs font-bold text-primary">Cost: €{(result.cost * 0.92).toFixed(4)}</p>
                         </div>
                         <button 
                           onClick={handleSpawn}
                           disabled={spawning}
                           className="bg-black text-white px-8 py-5 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:translate-y-[-2px] transition-all shadow-xl active:scale-95 disabled:opacity-50"
                         >
                           {spawning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4 text-primary" />}
                           {spawning ? "Spawning..." : "Spawn Full Project Folders"}
                         </button>
                      </div>
                    )}
                  </div>

                  {/* Contextual Success Message */}
                  {success && (
                    <div className="p-10 bg-green-50 rounded-[3rem] border-2 border-green-100 flex items-center gap-8">
                       <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-green-500/20">
                          <CheckCircle2 className="w-8 h-8" />
                       </div>
                       <div>
                          <h5 className="font-serif text-xl">Generation Successful</h5>
                          <p className="text-sm opacity-60 mt-1">
                            Full semantic profile created for **{formData.businessName}**. 
                            You can now spawn the directory or edit the JSON manually.
                          </p>
                       </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>
    </div>
  );
}

function InputGroup({ label, value, onChange, icon, isTextArea = false, placeholder = "" }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 opacity-40 px-2 text-primary">
        {icon}
        <label className="text-[10px] font-black uppercase tracking-widest">{label}</label>
      </div>
      {isTextArea ? (
        <textarea 
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-[#FAF9F6] border border-black/5 rounded-3xl p-6 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-bold text-sm resize-none"
        />
      ) : (
        <input 
          type="text" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-[#FAF9F6] border border-black/5 rounded-3xl p-6 outline-none focus:ring-2 focus:ring-primary/10 transition-all font-bold text-sm"
        />
      )}
    </div>
  );
}
