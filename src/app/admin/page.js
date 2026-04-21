"use client";

import React, { useState, useEffect } from "react";
import { 
  Save,
  User, 
  Palette, 
  Wrench, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Layout, 
  Type, 
  CheckCircle2, 
  Loader2,
  Image as ImageIcon,
  ExternalLink,
  Zap,
  Code2,
  Sparkles,
  Globe,
  Smartphone,
  Upload,
  FolderOpen,
  FileImage,
  Calendar,
  Bell,
  ShieldCheck,
  Check,
  XCircle,
  Clock
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function UltimateAdmin() {
  const [activeTab, setActiveTab] = useState("identity");
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [projectId, setProjectId] = useState(null);
  const [editingLang, setEditingLang] = useState("el"); 
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [mediaItems, setMediaItems] = useState([]);
  const [mediaTarget, setMediaTarget] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // Bookings State
  const [appointments, setAppointments] = useState([]);
  const [clientConfig, setClientConfig] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const project = params.get('project');
    setProjectId(project);

    fetch(`/api/config${project ? `?project=${project}` : ''}`)
      .then(res => res.json())
      .then(data => {
        // Migration: If config is old (single string), convert to i18n object
        const migrate = (val) => typeof val === 'string' ? { [data.languages?.[0] || 'el']: val } : (val || {});
        
        if (typeof data.description === 'string') data.description = migrate(data.description);
        if (data.features?.heroTitle && typeof data.features.heroTitle === 'string') data.features.heroTitle = migrate(data.features.heroTitle);
        if (data.features?.tagline && typeof data.features.tagline === 'string') data.features.tagline = migrate(data.features.tagline);
        
        // ChatBot Hardening
        if (data.features?.chatBot) {
          if (typeof data.features.chatBot.botName === 'string') data.features.chatBot.botName = migrate(data.features.chatBot.botName);
          if (typeof data.features.chatBot.welcomeMessage === 'string') data.features.chatBot.welcomeMessage = migrate(data.features.chatBot.welcomeMessage);
          
          if (!data.features.chatBot.knowledge) data.features.chatBot.knowledge = {};
          const k = data.features.chatBot.knowledge;
          if (typeof k.areas === 'string') k.areas = migrate(k.areas);
          if (typeof k.specialty === 'string') k.specialty = migrate(k.specialty);
          if (typeof k.pricing === 'string') k.pricing = migrate(k.pricing);
          if (typeof k.fullDescription === 'string') k.fullDescription = migrate(k.fullDescription);
        }
        
        setConfig(data);
        setEditingLang(data.defaultLanguage || 'el');
        setLoading(false);
      });

    // Fetch Client Config (Telegram, etc)
    fetch(`/api/clients?projectId=${project || 'global'}`)
      .then(res => res.json())
      .then(data => setClientConfig(data));
  }, []);

  const handleSaveClientConfig = async () => {
    setIsSyncing(true);
    
    // Explicit schema-safe mapping with robust defaults
    const fullBookingConfig = {
      manual_mode: clientConfig?.booking_config?.manual_mode ?? true,
      buffer_minutes: parseInt(clientConfig?.booking_config?.buffer_minutes ?? 10),
      min_notice_hours: parseInt(clientConfig?.booking_config?.min_notice_hours ?? 3),
      days_ahead: parseInt(clientConfig?.booking_config?.days_ahead ?? 30),
      notification_language: clientConfig?.booking_config?.notification_language ?? 'el',
      working_hours: {
        start: clientConfig?.booking_config?.working_hours?.start ?? '09:00',
        end: clientConfig?.booking_config?.working_hours?.end ?? '20:00'
      },
      working_days: clientConfig?.booking_config?.working_days ?? [1,2,3,4,5,6]
    };

    console.log('=== DEBUG ===');
    console.log('projectId:', projectId);
    console.log('booking_config received:', JSON.stringify(fullBookingConfig, null, 2));
    console.log('=============');

    const res = await fetch('/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        projectId, 
        telegram_token: clientConfig?.telegram_token,
        telegram_chat_id: clientConfig?.telegram_chat_id,
        booking_config: fullBookingConfig 
      })
    });
    
    if (res.ok) {
      alert("Οι ρυθμίσεις αποθηκεύτηκαν επιτυχώς! ✨");
    } else {
      alert("Σφάλμα κατά την αποθήκευση των ρυθμίσεων.");
    }
    setIsSyncing(false);
  };

  // Fetch Appointments whenever tab is bookings
  useEffect(() => {
    if (activeTab === 'bookings' && projectId) {
      fetch(`/api/bookings?projectId=${projectId}`)
        .then(res => res.json())
        .then(data => {
          console.log("Fetched appointments:", data);
          setAppointments(Array.isArray(data) ? data : []);
        });
    }
  }, [activeTab, projectId]);

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(`/api/config${projectId ? `?project=${projectId}` : ''}`, {
      method: 'POST',
      body: JSON.stringify(config),
      headers: { 'Content-Type': 'application/json' }
    });
    setSaving(false);
    if (res.ok) alert("Οι αλλαγές αποθηκεύτηκαν επιτυχώς! 🚀");
  };

  const updateNested = (path, value) => {
    const newConfig = JSON.parse(JSON.stringify(config));
    let current = newConfig;
    const parts = path.split('.');
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (!current[part] || typeof current[part] !== 'object') {
        current[part] = {};
      }
      current = current[part];
    }
    current[parts[parts.length - 1]] = value;
    setConfig(newConfig);
  };

  const fetchMedia = async () => {
    try {
      const res = await fetch('/api/media');
      const data = await res.json();
      setMediaItems(data);
    } catch (e) { console.error("Media Fetch Error:", e); }
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) {
        fetchMedia();
        if (mediaTarget) updateNested(mediaTarget, data.url);
      }
    } catch (e) { alert("Upload failed!"); }
    setIsUploading(false);
  };

  const selectMedia = (url) => {
    if (mediaTarget) updateNested(mediaTarget, url);
    setIsMediaOpen(false);
  };

  const dynamicAdminStyles = config ? {
    '--color-primary': config.theme.colors.primary,
    '--color-primary-foreground': config.theme.colors.primaryForeground,
    '--color-secondary': config.theme.colors.secondary,
    '--color-accent': config.theme.colors.accent,
    '--color-background': config.theme.colors.background,
    '--color-foreground': config.theme.colors.foreground,
    '--primary': config.theme.colors.primary,
  } : {};

  if (loading) return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center font-serif text-center p-20">
      <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
      <p className="text-xl font-black tracking-tight">Syncing Multi-Lang Engine...</p>
      <p className="text-[10px] font-black uppercase tracking-widest opacity-30 mt-2">v5.1 Command Center</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col md:flex-row" style={dynamicAdminStyles}>
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-80 bg-white border-r border-black/5 p-8 md:fixed h-screen overflow-y-auto z-20">
        <div className="mb-12">
          <Link href="/" className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity mb-4">
            <Globe className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Back to Factory</span>
          </Link>
          <h1 className="text-3xl font-black tracking-tighter">Configurator</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mt-1">v5.1 i18n Ready</p>
        </div>

        {/* Global Language Selector */}
        {config?.languages?.length > 1 && (
          <div className="mb-8 p-4 bg-black/5 rounded-2xl border border-black/5">
            <label className="text-[9px] font-black uppercase tracking-widest opacity-40 mb-2 block">Editing Language</label>
            <div className="flex gap-2">
              {config.languages.map(lang => (
                <button
                  key={lang}
                  onClick={() => setEditingLang(lang)}
                  className={cn(
                    "px-3 py-2 rounded-lg text-[10px] font-black uppercase transition-all",
                    editingLang === lang ? "bg-black text-white shadow-lg" : "bg-white/50 opacity-40 hover:opacity-100"
                  )}
                >
                  {lang === 'el' ? '🇬🇷 GR' : lang === 'en' ? '🇬🇧 EN' : '🇺🇦 UK'}
                </button>
              ))}
            </div>
          </div>
        )}

        <nav className="space-y-3">
          <TabButton id="identity" icon={<User />} label="Identity" active={activeTab === "identity"} onClick={setActiveTab} />
          <TabButton id="design" icon={<ImageIcon />} label="Images & Design" active={activeTab === "design"} onClick={setActiveTab} />
          <TabButton id="services" icon={<Wrench />} label="Services" active={activeTab === "services"} onClick={setActiveTab} />
          <TabButton id="widgets" icon={<Layout />} label="Widget Studio" active={activeTab === "widgets"} onClick={setActiveTab} />
          <TabButton id="bookings" icon={<Calendar />} label="Bookings" active={activeTab === "bookings"} onClick={setActiveTab} />
          <TabButton id="analytics" icon={<Globe />} label="Insights" active={activeTab === "analytics"} onClick={setActiveTab} />
        </nav>

        <div className="mt-12 pt-8 border-t border-black/5 space-y-4 pb-10">
          <Link 
            href={`/preview${projectId ? `?project=${projectId}` : ''}`} 
            target="_blank"
            className="w-full bg-white border border-black/5 text-black py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black hover:text-white transition-all active:scale-95"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Site
          </Link>

          <button 
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:translate-y-[-2px] transition-all active:scale-95 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </div>
      </aside>

      {/* Main Configuration Area */}
      <main className="flex-1 md:ml-80 p-6 md:p-20">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-12">
            <p className="text-muted-foreground mt-2 font-medium">Configure all visible data for the {config.name && typeof config.name === 'object' ? (config.name[editingLang] || config.name['el']) : config.name} project.</p>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 border border-black/5 shadow-sm">
            
            {activeTab === "identity" && (
              <div className="space-y-10">
                  <div className="flex flex-col gap-6 p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-black text-sm text-primary uppercase tracking-tight">Multi-Language Engine</h4>
                        <p className="text-[10px] opacity-60 font-medium">Display the language switcher to your site visitors.</p>
                      </div>
                      <button 
                        onClick={() => updateNested('features.showLanguageSwitcher', !config.features?.showLanguageSwitcher)}
                        className={cn(
                          "w-12 h-6 rounded-full transition-all relative",
                          config.features?.showLanguageSwitcher ? "bg-primary" : "bg-black/10"
                        )}
                      >
                        <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white transition-all", config.features?.showLanguageSwitcher ? "right-1" : "left-1")} />
                      </button>
                    </div>
                    
                    <div className="pt-6 border-t border-primary/10 flex items-center justify-between">
                      <div>
                        <h4 className="font-black text-sm text-primary uppercase tracking-tight">Mobile Web-App Dock</h4>
                        <p className="text-[10px] opacity-60 font-medium">Ενεργοποίηση του floating μενού (Chat, Book, Call) στο κάτω μέρος.</p>
                      </div>
                      <button 
                        onClick={() => updateNested('features.showMobileDock', !config.features?.showMobileDock)}
                        className={cn(
                          "w-12 h-6 rounded-full transition-all relative",
                          config.features?.showMobileDock !== false ? "bg-primary" : "bg-black/10"
                        )}
                      >
                        <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white transition-all", config.features?.showMobileDock !== false ? "right-1" : "left-1")} />
                      </button>
                    </div>

                    {(config.theme?.style === 'tech' || config.theme?.style === 'techpro') && (
                      <div className="pt-6 border-t border-primary/10 space-y-6">
                        <div className="flex flex-col gap-2">
                           <h4 className="font-black text-sm text-primary uppercase tracking-tight">Mobile 3rd Button (TechPro Only)</h4>
                           <p className="text-[10px] opacity-60 font-medium">Επιλέξτε την ενέργεια του δεξιού κουμπιού στο Mobile Dock.</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <SelectGroup 
                            label="Τύπος Ενέργειας"
                            value={config.features?.mobileThirdAction?.type || "none"}
                            onChange={(v) => updateNested('features.mobileThirdAction.type', v)}
                            options={[
                              { value: "none", label: "Κανένα" },
                              { value: "viber", label: "Viber" },
                              { value: "whatsapp", label: "WhatsApp" },
                              { value: "telegram", label: "Telegram" },
                              { value: "email", label: "Email" },
                              { value: "quote", label: "Ζήτηση Προσφοράς" },
                              { value: "emergency", label: "Έκτακτη Ανάγκη" },
                              { value: "vcard", label: "Αποθήκευση Επαφής" }
                            ]}
                          />
                          
                          {config.features?.mobileThirdAction?.type && config.features?.mobileThirdAction?.type !== "none" && (
                            <InputGroup 
                              label={
                                config.features.mobileThirdAction.type === 'viber' || config.features.mobileThirdAction.type === 'whatsapp' ? "Αριθμός Τηλεφώνου" :
                                config.features.mobileThirdAction.type === 'email' ? "Διεύθυνση Email" : "Περιγραφή / Τιμή"
                              }
                              value={config.features?.mobileThirdAction?.value || ""}
                              onChange={(v) => updateNested('features.mobileThirdAction.value', v)}
                              placeholder="Εισάγετε την τιμή..."
                            />
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                <InputGroup label="Brand Name" value={config.name} onChange={(v) => updateNested('name', v)} />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <InputGroup 
                    label={`Hero Title (${editingLang.toUpperCase()})`} 
                    value={config.features?.heroTitle?.[editingLang] || ""} 
                    onChange={(v) => updateNested(`features.heroTitle.${editingLang}`, v)} 
                    placeholder="e.g. Λύσεις | Για Κάθε | Πρόβλημα"
                  />
                  <InputGroup 
                    label={`Hero Tagline (${editingLang.toUpperCase()})`} 
                    value={config.features?.tagline?.[editingLang] || ""} 
                    onChange={(v) => updateNested(`features.tagline.${editingLang}`, v)} 
                    placeholder="e.g. Διαθέσιμοι Τώρα • 24/7 Εξυπηρέτηση"
                  />
                </div>

                <InputGroup 
                  label={`Description (${editingLang.toUpperCase()})`} 
                  value={config.description?.[editingLang] || ""} 
                  onChange={(v) => updateNested(`description.${editingLang}`, v)} 
                  isTextArea 
                />
                <InputGroup 
                  label={`Areas of Service Title (${editingLang.toUpperCase()})`} 
                  value={config.features?.areasTitle?.[editingLang] || ""} 
                  onChange={(v) => updateNested(`features.areasTitle.${editingLang}`, v)} 
                  placeholder="ΕΤΟΙΜΟΙ ΝΑ | ΒΟΗΘΗΣΟΥΜΕ. | ΣΕ ΟΛΗ ΤΗΝ ΑΤΤΙΚΗ."
                />
                <p className="text-[9px] font-black uppercase tracking-widest opacity-20 px-2 -mt-6">Use | for line breaks (TechPro only)</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-black/5 pt-10">
                  <InputGroup label="Phone" value={config.contact.phone} onChange={(v) => updateNested('contact.phone', v)} />
                  <InputGroup label="Email" value={config.contact.email} onChange={(v) => updateNested('contact.email', v)} />
                </div>

                <div className="p-8 bg-black/[0.02] rounded-[2.5rem] border border-black/5 space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-widest opacity-40">Expert Insights / Tips</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputGroup 
                      label={`Tips Header (${editingLang.toUpperCase()})`} 
                      value={config.features.tipsSection?.title?.[editingLang] || ""} 
                      onChange={(v) => updateNested(`features.tipsSection.title.${editingLang}`, v)} 
                    />
                    <InputGroup 
                      label={`Tips Content (${editingLang.toUpperCase()})`} 
                      value={config.features.tipsSection?.content?.[editingLang] || ""} 
                      onChange={(v) => updateNested(`features.tipsSection.content.${editingLang}`, v)} 
                      isTextArea
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputGroup 
                    label={`Address (${editingLang.toUpperCase()})`} 
                    value={config.contact.address?.[editingLang] || ""} 
                    onChange={(v) => updateNested(`contact.address.${editingLang}`, v)} 
                  />
                  <InputGroup label="Google Maps Link" value={config.contact.googleMapsUrl || ""} onChange={(v) => updateNested('contact.googleMapsUrl', v)} placeholder="https://maps.app.goo.gl/..." />
                </div>
                
                <div className="pt-6 border-t border-black/5 mt-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-6">Social Presence</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <InputGroup label="Instagram Link" value={config.contact.socials?.instagram || ""} onChange={(v) => updateNested('contact.socials.instagram', v)} placeholder="https://instagram.com/..." />
                    <InputGroup label="Facebook Link" value={config.contact.socials?.facebook || ""} onChange={(v) => updateNested('contact.socials.facebook', v)} placeholder="https://facebook.com/..." />
                    <InputGroup label="TikTok Link" value={config.contact.socials?.tiktok || ""} onChange={(v) => updateNested('contact.socials.tiktok', v)} placeholder="https://tiktok.com/@..." />
                    <InputGroup label="YouTube Link" value={config.contact.socials?.youtube || ""} onChange={(v) => updateNested('contact.socials.youtube', v)} placeholder="https://youtube.com/@..." />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "design" && (
              <div className="space-y-12">
                {/* Color Section */}
                <div>
                  <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-6">Brand Color</h3>
                  <div className="flex items-center justify-between p-8 bg-black/[0.02] rounded-3xl border border-black/5">
                    <div>
                      <h4 className="font-black text-sm mb-1">Primary Color</h4>
                      <p className="text-xs opacity-40">Επηρεάζει κουμπιά, εικονίδια και accent στοιχεία.</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold opacity-60">{config.theme.colors.primary}</span>
                      <input 
                        type="color" 
                        value={config.theme.colors.primary}
                        onChange={(e) => updateNested('theme.colors.primary', e.target.value)}
                        className="w-16 h-16 rounded-2xl cursor-pointer border-0 p-0"
                      />
                    </div>
                  </div>
                </div>

                {/* Images Section */}
                <div className="border-t border-black/5 pt-12">
                  <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">Image Manager</h3>
                  <p className="text-xs opacity-40 mb-8">Σύρε ή επέλεξε εικόνες για κάθε θέση στο site.</p>

                  {/* Hero Image */}
                  <div className="mb-8">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-4 block">Hero Image (Κύρια Εικόνα)</label>
                    <ImageDropZone
                      currentUrl={config.images?.hero}
                      currentPosition={config.images?.heroPosition}
                      fallbackUrl={(config.theme?.style === 'techpro' || config.theme?.style === 'tech') ? "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop" : "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2070&auto=format&fit=crop"}
                      aspectRatio={(config.theme?.style === 'techpro' || config.theme?.style === 'tech' || config.theme?.style === 'juliakoz') ? "4/5" : "16/9"}
                      onUpload={async (file) => {
                        const fd = new FormData();
                        fd.append('file', file);
                        const res = await fetch('/api/upload', { method: 'POST', body: fd });
                        const data = await res.json();
                        if (data.url) updateNested('images.hero', data.url);
                      }}
                      onPositionChange={(pos) => updateNested('images.heroPosition', pos)}
                    />
                  </div>

                  {/* Gallery Images */}
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-4 block">
                      {(config.theme?.style === 'techpro' || config.theme?.style === 'tech') ? 'Business Assets (Section Visuals)' : 'Gallery (3 Εικόνες)'}
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <div key={idx}>
                          <p className="text-[9px] font-black uppercase tracking-widest opacity-30 mb-2">
                             {idx < 3 ? `Gallery Image ${idx + 1}` : `Highlight Image ${idx - 2}`}
                          </p>
                          <ImageDropZone
                            currentUrl={config.images?.gallery?.[idx]}
                            currentPosition={config.images?.galleryPositions?.[idx]}
                            fallbackUrl={null}
                            aspectRatio="1/1"
                            onUpload={async (file) => {
                              const fd = new FormData();
                              fd.append('file', file);
                              const res = await fetch('/api/upload', { method: 'POST', body: fd });
                              const data = await res.json();
                              if (data.url) {
                                const newGallery = [...(config.images?.gallery || [])];
                                newGallery[idx] = data.url;
                                updateNested('images.gallery', newGallery);
                              }
                            }}
                            onPositionChange={(pos) => {
                              const newPos = [...(config.images?.galleryPositions || [])];
                              newPos[idx] = pos;
                              updateNested('images.galleryPositions', newPos);
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "services" && (
              <div className="space-y-8">
                {config.features.booking.services.map((s, i) => {
                  // Migration logic
                  const localizedName = typeof s.name === 'string' ? { [config.languages?.[0] || 'el']: s.name } : s.name;
                  const localizedDesc = typeof s.description === 'string' ? { [config.languages?.[0] || 'el']: s.description } : s.description;

                  return (
                    <div key={i} className="flex items-center justify-between p-6 bg-black/[0.02] rounded-[2rem] border border-black/5 group">
                      <div className="flex items-center gap-6 flex-1">
                        <div className="w-12 h-12 rounded-xl bg-white border border-black/5 flex items-center justify-center text-primary shrink-0">
                          <Wrench className="w-6 h-6" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <input 
                            type="text" 
                            value={localizedName?.[editingLang] || ""}
                            onChange={(e) => {
                              const newServices = [...config.features.booking.services];
                              newServices[i].name = { ...localizedName, [editingLang]: e.target.value };
                              updateNested('features.booking.services', newServices);
                            }}
                            placeholder={`Service Name (${editingLang.toUpperCase()})`}
                            className="font-bold bg-transparent border-0 outline-none focus:text-primary transition-colors pr-2 w-full text-lg"
                          />
                          <input 
                            type="text" 
                            value={localizedDesc?.[editingLang] || ""}
                            onChange={(e) => {
                              const newServices = [...config.features.booking.services];
                              newServices[i].description = { ...localizedDesc, [editingLang]: e.target.value };
                              updateNested('features.booking.services', newServices);
                            }}
                            placeholder={`Short description (${editingLang.toUpperCase()})`}
                            className="text-xs opacity-50 bg-transparent border-0 outline-none focus:text-primary w-full"
                          />
                          <div className="flex items-center gap-4 mt-2">
                            <input 
                              type="text" 
                              value={s.price}
                              onChange={(e) => {
                                const newServices = [...config.features.booking.services];
                                newServices[i].price = e.target.value;
                                updateNested('features.booking.services', newServices);
                              }}
                              placeholder="Tιμή (π.χ. 45€)"
                              className="text-[10px] font-black uppercase tracking-widest opacity-40 bg-transparent border-0 outline-none focus:text-primary w-24"
                            />
                            <span className="text-[10px] opacity-20 font-black">|</span>
                            <input 
                              type="text" 
                              value={s.duration || ""}
                              onChange={(e) => {
                                const newServices = [...config.features.booking.services];
                                newServices[i].duration = e.target.value;
                                updateNested('features.booking.services', newServices);
                              }}
                              placeholder="Διάρκεια (π.χ. 60')"
                              className="text-[10px] font-black uppercase tracking-widest opacity-40 bg-transparent border-0 outline-none focus:text-primary w-24"
                            />
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const newServices = config.features.booking.services.filter((_, idx) => idx !== i);
                          updateNested('features.booking.services', newServices);
                        }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-3 text-red-500 hover:bg-red-50 rounded-xl"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  );
                })}
                <button 
                  onClick={() => {
                    const newServices = [...config.features.booking.services, { id: Date.now(), name: {}, description: {}, price: "0€", icon: "Wrench" }];
                    updateNested('features.booking.services', newServices);
                  }}
                  className="w-full py-8 border-2 border-dashed border-black/10 rounded-[2rem] flex flex-col items-center justify-center gap-3 text-muted-foreground hover:border-primary hover:text-primary transition-all group"
                >
                  <Plus className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Add New Service</span>
                </button>
              </div>
            )}

            {activeTab === "widgets" && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  
                  {/* Settings Column */}
                  <div className="lg:col-span-12 space-y-10">
                    <div className="flex items-center gap-4 text-primary">
                      <MessageSquare className="w-6 h-6" />
                      <h3 className="text-2xl font-black tracking-tight uppercase">AI ChatBot Studio</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <InputGroup 
                          label={`Bot Name (${editingLang.toUpperCase()})`} 
                          value={config.features.chatBot.botName?.[editingLang] || ""} 
                          onChange={(v) => updateNested(`features.chatBot.botName.${editingLang}`, v)} 
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <InputGroup 
                            label={`Welcome Greeting (${editingLang.toUpperCase()})`} 
                            value={config.features.chatBot.welcomeMessage?.[editingLang] || ""} 
                            onChange={(v) => updateNested(`features.chatBot.welcomeMessage.${editingLang}`, v)} 
                            isTextArea 
                          />
                          <InputGroup 
                            label="Daily Message Limit" 
                            value={config.features.chatBot.messageLimit || 10} 
                            onChange={(v) => updateNested('features.chatBot.messageLimit', parseInt(v) || 0)} 
                          />
                        </div>

                        <SelectGroup 
                          label="AI Power (Model)" 
                          value={config.features.chatBot.model || "claude-haiku-4-5"} 
                          onChange={(v) => updateNested('features.chatBot.model', v)}
                          options={[
                            { value: 'claude-haiku-4-5', label: 'Haiku 4.5 (Lightning Fast - Best for Chat)' },
                            { value: 'claude-sonnet-4-6', label: 'Sonnet 4.6 (Balanced & Smart)' },
                            { value: 'claude-opus-4-7', label: 'Opus 4.7 (Maximum Intelligence)' }
                          ]}
                        />
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 bg-black/[0.02] rounded-3xl border border-black/5">
                          <div>
                            <h4 className="font-black text-[10px] uppercase tracking-widest mb-3 opacity-40">Bot Appearance</h4>
                            <div className="flex items-center gap-6">
                              <input 
                                type="color" 
                                value={config.features.chatBot.primaryColor || config.theme.colors.primary}
                                onChange={(e) => updateNested('features.chatBot.primaryColor', e.target.value)}
                                className="w-14 h-14 rounded-2xl cursor-pointer border-0 p-0"
                              />
                              <div>
                                <p className="text-xs font-bold">Accent Color</p>
                                <p className="text-[10px] opacity-40 font-medium">Custom color for this bot.</p>
                              </div>
                            </div>
                          </div>
                          <div>
                            <InputGroup 
                              label="Bot Avatar URL" 
                              value={config.features.chatBot.avatarUrl || ""} 
                              onChange={(v) => updateNested('features.chatBot.avatarUrl', v)} 
                              placeholder="https://..."
                              onBrowse={() => {
                                setMediaTarget('features.chatBot.avatarUrl');
                                setIsMediaOpen(true);
                                fetchMedia();
                              }}
                            />
                          </div>
                        </div>

                        <InputGroup 
                          label="AI Personality & Instructions (Rules)" 
                          value={config.features.chatBot.systemInstructions || ""} 
                          onChange={(v) => updateNested('features.chatBot.systemInstructions', v)} 
                          isTextArea
                        />
                        <p className="text-[9px] font-medium opacity-40 px-2 leading-relaxed">
                          Define how the AI should behave. Example: "Be professional, focus only on plumbing, and always try to get the user to book a call."
                        </p>
                      </div>
                      <div className="space-y-6">
                        <div className="p-8 bg-black/[0.02] rounded-[2.5rem] border border-black/5 space-y-6">
                            <h4 className="text-[10px] font-black uppercase tracking-widest opacity-40">Knowledge Base (Quick Sync)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <InputGroup 
                                label={`Service Areas (${editingLang.toUpperCase()})`} 
                                value={config.features.chatBot.knowledge.areas?.[editingLang] || ""} 
                                onChange={(v) => updateNested(`features.chatBot.knowledge.areas.${editingLang}`, v)} 
                              />
                              <InputGroup 
                                label={`General Pricing & Fees (${editingLang.toUpperCase()})`} 
                                value={config.features.chatBot.knowledge.pricing?.[editingLang] || ""} 
                                onChange={(v) => updateNested(`features.chatBot.knowledge.pricing.${editingLang}`, v)} 
                                placeholder="e.g. Free estimate, 50€ starting fee..."
                              />
                              <InputGroup 
                                label={`Specialty Focus (${editingLang.toUpperCase()})`} 
                                value={config.features.chatBot.knowledge.specialty?.[editingLang] || ""} 
                                onChange={(v) => updateNested(`features.chatBot.knowledge.specialty.${editingLang}`, v)} 
                              />
                            </div>
                            <div className="pt-6 border-t border-black/5">
                              <InputGroup 
                                label={`Business Wisdom Bio (${editingLang.toUpperCase()})`} 
                                value={config.features.chatBot.knowledge.fullDescription?.[editingLang] || ""} 
                                onChange={(v) => updateNested(`features.chatBot.knowledge.fullDescription.${editingLang}`, v)} 
                                isTextArea
                              />
                              <p className="text-[9px] font-medium opacity-40 mt-3 px-2 leading-relaxed">
                                Tip: Paste your localized "About Us" or specific instructions here for the **{editingLang.toUpperCase()}** version.
                              </p>
                            </div>
                         </div>
                      </div>
                    </div>

                    <div className="pt-12 border-t border-black/5">
                      <div className="flex items-center gap-4 text-primary mb-8">
                        <Code2 className="w-6 h-6" />
                        <h3 className="text-2xl font-black tracking-tight uppercase">Embed Engine</h3>
                      </div>
                      
                      <div className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-6">
                         <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Copy & Paste this code before the closing &lt;/body&gt; tag</p>
                         <div className="bg-black/40 p-6 rounded-xl font-mono text-[10px] text-yellow-400 break-all border border-white/10 select-all">
                            {`<script src="https://mastertap.com/widgets/chatbot.js?id=${projectId || 'global'}"></script>`}
                         </div>
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                              <Sparkles className="w-4 h-4 text-yellow-400" />
                            </div>
                            <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest leading-relaxed">
                              This script automatically loads your latest configuration <br /> without needing to change the code on the client's site.
                            </p>
                         </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {activeTab === "bookings" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* STATUS OVERVIEW */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">ΣΥΝΟΛΟ ΡΑΝΤΕΒΟΥ</p>
                    <p className="text-4xl font-serif italic text-primary">{appointments.length}</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">ΣΕ ΑΝΑΜΟΝΗ</p>
                    <p className="text-4xl font-serif italic text-amber-500">{appointments.filter(a => a.status === 'pending').length}</p>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-sm">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2">ΕΠΙΒΕΒΑΙΩΜΕΝΑ</p>
                    <p className="text-4xl font-serif italic text-green-600">{appointments.filter(a => a.status === 'confirmed').length}</p>
                  </div>
                </div>

                {/* TELEGRAM & CONFIG */}
                <div className="bg-black text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
                  <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <Bell className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif italic">Telegram Notifications Hub</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Σύνδεση Bot για άμεση ενημέρωση</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">BOT TOKEN</label>
                        <input 
                          type="password"
                          value={clientConfig?.telegram_token || ''}
                          onChange={(e) => setClientConfig({...clientConfig, telegram_token: e.target.value})}
                          placeholder="e.g. 123456789:ABCDEF..."
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">CHAT ID</label>
                        <input 
                          type="text"
                          value={clientConfig?.telegram_chat_id || ''}
                          onChange={(e) => setClientConfig({...clientConfig, telegram_chat_id: e.target.value})}
                          placeholder="e.g. -100123456789"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">GLΩSSA NOTIFICATIONS</label>
                        <select 
                          value={clientConfig?.booking_config?.notification_language || 'el'}
                          onChange={(e) => setClientConfig({
                            ...clientConfig, 
                            booking_config: { ...clientConfig?.booking_config, notification_language: e.target.value }
                          })}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none appearance-none"
                        >
                          <option value="el" className="bg-slate-900">🇬🇷 Ελληνικά</option>
                          <option value="en" className="bg-slate-900">🇬🇧 English</option>
                          <option value="uk" className="bg-slate-900">🇺🇦 Українська</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/5">
                      <label className="flex items-center gap-3 cursor-pointer group/toggle">
                        <div className="relative w-12 h-6 bg-white/10 rounded-full transition-colors group-hover:bg-white/20">
                          <div className={cn(
                            "absolute top-1 left-1 w-4 h-4 rounded-full transition-all duration-300",
                            clientConfig?.booking_config?.manual_mode !== false ? "translate-x-6 bg-primary" : "bg-white/40"
                          )} />
                          <input 
                            type="checkbox"
                            className="hidden"
                            checked={clientConfig?.booking_config?.manual_mode !== false}
                            onChange={(e) => setClientConfig({
                              ...clientConfig, 
                              booking_config: { ...clientConfig?.booking_config, manual_mode: e.target.checked }
                            })}
                          />
                        </div>
                        <span className="text-xs font-bold font-serif italic">Manual Mode (Επιβεβαίωση από εμένα)</span>
                      </label>

                      <button 
                        onClick={handleSaveClientConfig}
                        className="ml-auto bg-primary text-white px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2"
                      >
                        {isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        💾 ΑΠΟΘΗΚΕΥΣΗ ΡΥΘΜΙΣΕΩΝ
                      </button>
                    </div>
                  </div>
                </div>

                {/* SCHEDULE & AVAILABILITY CONFIG */}
                <div className="bg-[#FAF9F6] border border-black/5 rounded-[3rem] p-10 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center">
                      <Clock className="w-6 h-6 opacity-40" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif italic">Ρυθμίσεις Ωραρίου & Διαθεσιμότητας</h3>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Ορίστε πότε και πώς δέχεστε ραντεβού</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Time & Days */}
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">ΩΡΑΡΙΟ ΛΕΙΤΟΥΡΓΙΑΣ</label>
                        <div className="flex items-center gap-4">
                          <input 
                            type="time"
                            value={clientConfig?.booking_config?.working_hours?.start || '09:00'}
                            onChange={(e) => setClientConfig({
                              ...clientConfig, 
                              booking_config: { 
                                ...clientConfig?.booking_config, 
                                working_hours: { ...clientConfig?.booking_config?.working_hours, start: e.target.value }
                              }
                            })}
                            className="bg-white border border-black/5 rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                          />
                          <span className="opacity-20 font-black">—</span>
                          <input 
                            type="time"
                            value={clientConfig?.booking_config?.working_hours?.end || '20:00'}
                            onChange={(e) => setClientConfig({
                              ...clientConfig, 
                              booking_config: { 
                                ...clientConfig?.booking_config, 
                                working_hours: { ...clientConfig?.booking_config?.working_hours, end: e.target.value }
                              }
                            })}
                            className="bg-white border border-black/5 rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">ΕΡΓΑΣΙΜΕΣ ΜΕΡΕΣ</label>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { id: 1, label: "ΔΕ" }, { id: 2, label: "ΤΡ" }, { id: 3, label: "ΤΕ" },
                            { id: 4, label: "ΠΕ" }, { id: 5, label: "ΠΑ" }, { id: 6, label: "ΣΑ" }, { id: 7, label: "ΚΥ" }
                          ].map(day => {
                            const activeDays = clientConfig?.booking_config?.working_days || [1,2,3,4,5,6];
                            const isActive = activeDays.includes(day.id);
                            return (
                              <button
                                key={day.id}
                                onClick={() => {
                                  const newDays = isActive 
                                    ? activeDays.filter(d => d !== day.id)
                                    : [...activeDays, day.id].sort();
                                  setClientConfig({
                                    ...clientConfig,
                                    booking_config: { ...clientConfig?.booking_config, working_days: newDays }
                                  });
                                }}
                                className={cn(
                                  "w-12 h-12 rounded-full border text-[10px] font-black transition-all",
                                  isActive ? "bg-black text-white border-black" : "bg-white text-black/20 border-black/5 hover:border-black/20"
                                )}
                              >
                                {day.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Numeric Rules */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">BUFFER (MINS)</label>
                        <input 
                          type="number"
                          value={clientConfig?.booking_config?.buffer_minutes || 10}
                          onChange={(e) => setClientConfig({
                            ...clientConfig, 
                            booking_config: { ...clientConfig?.booking_config, buffer_minutes: parseInt(e.target.value) }
                          })}
                          className="w-full bg-white border border-black/5 rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                        <p className="text-[8px] opacity-30 font-bold px-2 uppercase tracking-tighter italic">Νεκρός χρόνος μεταξύ ραντεβού</p>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">MIN NOTICE (HRS)</label>
                        <input 
                          type="number"
                          value={clientConfig?.booking_config?.min_notice_hours || 3}
                          onChange={(e) => setClientConfig({
                            ...clientConfig, 
                            booking_config: { ...clientConfig?.booking_config, min_notice_hours: parseInt(e.target.value) }
                          })}
                          className="w-full bg-white border border-black/5 rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                        <p className="text-[8px] opacity-30 font-bold px-2 uppercase tracking-tighter italic">Ελάχιστη προειδοποίηση</p>
                      </div>
                      <div className="space-y-3 col-span-full">
                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">DAYS AHEAD</label>
                        <input 
                          type="number"
                          value={clientConfig?.booking_config?.days_ahead || 30}
                          onChange={(e) => setClientConfig({
                            ...clientConfig, 
                            booking_config: { ...clientConfig?.booking_config, days_ahead: parseInt(e.target.value) }
                          })}
                          className="w-full bg-white border border-black/5 rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                        <p className="text-[8px] opacity-30 font-bold px-2 uppercase tracking-tighter italic">Πόσες μέρες μπροστά είναι διαθέσιμο το ημερολόγιο</p>
                      </div>

                      <div className="col-span-full pt-6 border-t border-black/5 flex justify-end">
                        <button 
                          onClick={handleSaveClientConfig}
                          className="bg-black text-white px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2"
                        >
                          {isSyncing ? <Loader2 className="w-4 h-4 animate-spin text-primary" /> : <Save className="w-4 h-4 text-primary" />}
                          💾 ΑΠΟΘΗΚΕΥΣΗ ΩΡΑΡΙΟΥ
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* APPOINTMENTS TABLE */}
                <div className="bg-white rounded-[3rem] border border-black/5 shadow-xl overflow-hidden">
                  <div className="p-8 border-b border-black/5 flex items-center justify-between">
                    <h3 className="text-xl font-serif italic">Λίστα Ραντεβού</h3>
                    <button 
                      onClick={() => {
                        fetch(`/api/bookings?projectId=${projectId}`)
                          .then(res => res.json())
                          .then(data => setAppointments(data));
                      }}
                      className="p-3 hover:bg-black/5 rounded-full transition-all"
                    >
                      <Clock className="w-5 h-5 opacity-40" />
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FAF9F6]">
                          <th className="p-6 text-[10px] font-black uppercase tracking-widest opacity-40">ΠΕΛΑΤΗΣ</th>
                          <th className="p-6 text-[10px] font-black uppercase tracking-widest opacity-40">ΥΠΗΡΕΣΙΑ</th>
                          <th className="p-6 text-[10px] font-black uppercase tracking-widest opacity-40">ΗΜΕΡ/ΝΙΑ & ΩΡΑ</th>
                          <th className="p-6 text-[10px] font-black uppercase tracking-widest opacity-40">STATUS</th>
                          <th className="p-6 text-[10px] font-black uppercase tracking-widest opacity-40 text-right">ΕΝΕΡΓΕΙΕΣ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/5">
                        {appointments.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="p-20 text-center opacity-30 font-serif italic text-lg">
                              Δεν βρέθηκαν ραντεβού...
                            </td>
                          </tr>
                        ) : appointments.map((apt) => {
                          // Standardized ID access
                          const aptId = apt.id || apt._id || apt.appointment_id || apt.ID;
                          
                          return (
                          <tr key={aptId || Math.random()} className="hover:bg-black/[0.02] transition-colors">
                            <td className="p-6">
                              <p className="font-bold text-sm tracking-tight">{apt.customer_name}</p>
                              <p className="text-[10px] opacity-40 font-mono">{apt.customer_phone}</p>
                            </td>
                            <td className="p-6">
                              <span className="px-3 py-1 bg-primary/5 text-primary rounded-full text-[10px] font-black uppercase tracking-widest">
                                {apt.service_name}
                              </span>
                            </td>
                            <td className="p-6">
                              <p className="text-sm font-medium">{apt.appointment_date}</p>
                              <p className="text-xs opacity-40">{apt.appointment_time}</p>
                            </td>
                            <td className="p-6">
                              <div className="flex items-center gap-2">
                                <div className={cn(
                                  "w-2 h-2 rounded-full",
                                  apt.status === 'confirmed' ? "bg-green-500" : 
                                  apt.status === 'pending' ? "bg-amber-500" : "bg-red-500"
                                )} />
                                <span className={cn(
                                  "text-[10px] font-black uppercase tracking-widest",
                                  apt.status === 'confirmed' ? "text-green-600" : 
                                  apt.status === 'pending' ? "text-amber-600" : "text-red-500"
                                )}>
                                  {apt.status === 'pending' ? 'ΣΕ ΑΝΑΜΟΝΗ' : apt.status === 'confirmed' ? 'ΕΠΙΒΕΒΑΙΩΜΕΝΟ' : 'ΑΚΥΡΩΘΗΚΕ'}
                                </span>
                              </div>
                            </td>
                            <td className="p-6 text-right">
                              <div className="flex items-center justify-end gap-2">
                                {apt.status === 'pending' && (
                                  <>
                                    <button 
                                      onClick={async () => {
                                        if (!aptId) return alert("Error: Appointment ID not found");
                                        setUpdatingId(aptId);
                                        try {
                                          const res = await fetch(`/api/appointments/${aptId}`, {
                                            method: 'PATCH',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ status: 'confirmed' })
                                          });
                                          const data = await res.json();
                                          if (res.ok) {
                                            setAppointments(appointments.map(a => (a.id || a.ID) === aptId ? {...a, status: 'confirmed'} : a));
                                          } else {
                                            alert("Σφάλμα: " + (data.error || "Η ενημέρωση απέτυχε"));
                                          }
                                        } catch (e) {
                                          alert("Σφάλμα δικτύου κατά την ενημέρωση");
                                        } finally {
                                          setUpdatingId(null);
                                        }
                                      }}
                                      disabled={updatingId === aptId}
                                      className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-all border border-green-100 disabled:opacity-50"
                                      title="Επιβεβαίωση"
                                    >
                                      {updatingId === aptId ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                    </button>
                                    <button 
                                      onClick={async () => {
                                        if (!aptId) return alert("Error: Appointment ID not found");
                                        setUpdatingId(aptId);
                                        try {
                                          const res = await fetch(`/api/appointments/${aptId}`, {
                                            method: 'PATCH',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ status: 'cancelled' })
                                          });
                                          const data = await res.json();
                                          if (res.ok) {
                                            setAppointments(appointments.map(a => (a.id || a.ID) === aptId ? {...a, status: 'cancelled'} : a));
                                          } else {
                                            alert("Σφάλμα: " + (data.error || "Η ακύρωση απέτυχε"));
                                          }
                                        } catch (e) {
                                          alert("Σφάλμα δικτύου κατά την ακύρωση");
                                        } finally {
                                          setUpdatingId(null);
                                        }
                                      }}
                                      disabled={updatingId === aptId}
                                      className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all border border-red-100 disabled:opacity-50"
                                      title="Ακύρωση"
                                    >
                                      {updatingId === aptId ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                                    </button>
                                  </>
                                )}
                                {(apt.status === 'confirmed' || apt.status === 'cancelled') && (
                                  <div className="flex items-center gap-2">
                                    <button 
                                      onClick={async () => {
                                        if (!aptId) return;
                                        setUpdatingId(aptId);
                                        await fetch(`/api/appointments/${aptId}`, {
                                          method: 'PATCH',
                                          headers: { 'Content-Type': 'application/json' },
                                          body: JSON.stringify({ status: 'pending' })
                                        });
                                        setAppointments(appointments.map(a => (a.id || a.ID) === aptId ? {...a, status: 'pending'} : a));
                                        setUpdatingId(null);
                                      }}
                                      disabled={updatingId === aptId}
                                      className="text-[9px] font-black uppercase tracking-widest opacity-20 hover:opacity-100 transition-all"
                                    >
                                      ΕΠΑΝΑΦΟΡΑ
                                    </button>
                                    <button 
                                      onClick={async () => {
                                        if (!aptId) return;
                                        if (!window.confirm("Είσαι σίγουρος ότι θέλεις να διαγράψεις οριστικά αυτό το ραντεβού;")) return;
                                        
                                        setUpdatingId(aptId);
                                        try {
                                          const res = await fetch(`/api/appointments/${aptId}`, {
                                            method: 'DELETE'
                                          });
                                          if (res.ok) {
                                            setAppointments(appointments.filter(a => (a.id || a.ID) !== aptId));
                                          } else {
                                            const data = await res.json();
                                            alert("Σφάλμα: " + (data.error || "Η διαγραφή απέτυχε"));
                                          }
                                        } catch (e) {
                                          alert("Σφάλμα δικτύου");
                                        } finally {
                                          setUpdatingId(null);
                                        }
                                      }}
                                      disabled={updatingId === aptId}
                                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                      title="Οριστική Διαγραφή"
                                    >
                                      {updatingId === aptId ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                    </button>
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="p-12 text-center opacity-20">
                  <Globe className="w-12 h-12 mx-auto mb-4" />
                  <p className="font-serif italic text-2xl">Analytics Engine is Warming Up...</p>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Media Library Modal */}
      {isMediaOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-4xl h-[80vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">
            <div className="p-8 border-b border-black/5 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black tracking-tighter">Media Library</h3>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mt-1">Select or upload new assets</p>
              </div>
              <div className="flex items-center gap-4">
                <label className="cursor-pointer bg-primary text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:translate-y-[-2px] transition-all">
                  <Upload className="w-4 h-4" />
                  {isUploading ? "Uploading..." : "Upload New"}
                  <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
                </label>
                <button onClick={() => setIsMediaOpen(false)} className="w-12 h-12 rounded-full hover:bg-black/5 flex items-center justify-center transition-colors">
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {mediaItems.map((item, i) => (
                  <div 
                    key={i} 
                    onClick={() => selectMedia(item.url)}
                    className="group relative aspect-square bg-slate-50 rounded-2xl border border-black/5 overflow-hidden cursor-pointer hover:border-primary transition-all shadow-sm"
                  >
                    <img src={item.url} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                ))}
                {mediaItems.length === 0 && (
                  <div className="col-span-full py-20 text-center opacity-30">
                    <FolderOpen className="w-12 h-12 mx-auto mb-4" />
                    <p className="text-xs font-black uppercase tracking-widest">No assets found. Start uploading!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TabButton({ id, icon, label, active, onClick }) {
  return (
    <button 
      onClick={() => onClick(id)}
      className={`
        w-full flex items-center gap-4 px-6 py-5 rounded-2xl font-bold text-sm transition-all
        ${active ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-muted-foreground hover:bg-black/5 hover:text-black'}
      `}
    >
      {React.cloneElement(icon, { className: "w-5 h-5" })}
      {label}
    </button>
  );
}

function InputGroup({ label, value, onChange, isTextArea = false, placeholder = "", onBrowse = null }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-2">
        <label className="text-[10px] font-black uppercase tracking-widest opacity-40">{label}</label>
        {onBrowse && (
          <button 
            onClick={onBrowse}
            className="text-[9px] font-black uppercase tracking-widest text-primary hover:underline flex items-center gap-1"
          >
            <FolderOpen className="w-3 h-3" /> Browse Library
          </button>
        )}
      </div>
      {isTextArea ? (
        <textarea 
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-black/[0.02] border border-black/5 rounded-2xl p-6 outline-none focus:border-primary transition-all font-bold resize-none"
        />
      ) : (
        <input 
          type="text" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-black/[0.02] border border-black/5 rounded-2xl p-6 outline-none focus:border-primary transition-all font-bold"
        />
      )}
    </div>
  );
}

function SelectGroup({ label, value, onChange, options }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest opacity-40 px-2">{label}</label>
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-black/[0.02] border border-black/5 rounded-2xl p-6 outline-none focus:border-primary transition-all font-bold appearance-none cursor-pointer"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

function StyleBtn({ label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
        ${active ? 'bg-white text-black shadow-sm' : 'text-muted-foreground hover:text-black opacity-50'}
      `}
    >
      {label}
    </button>
  );
}

function HeaderToggle({ label, active, onToggle, text, onTextChange }) {
  return (
    <div className={`space-y-4 p-6 rounded-3xl border transition-all ${active ? 'bg-white border-red-100 shadow-md' : 'bg-black/[0.01] border-black/5 opacity-60'}`}>
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-black uppercase tracking-widest opacity-60">{label}</label>
        <button 
          onClick={() => onToggle(!active)}
          className={`w-12 h-6 rounded-full transition-all relative ${active ? 'bg-red-600 shadow-lg shadow-red-600/20' : 'bg-slate-200'}`}
        >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${active ? 'left-7' : 'left-1'}`} />
        </button>
      </div>
      {active && (
        <div className="mt-2 group">
          <input 
            type="text"
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            className="w-full bg-slate-10 border border-slate-200 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-red-600 focus:bg-white transition-all"
            placeholder={`Enter ${label} text...`}
          />
        </div>
      )}
    </div>
  );
}

function ImageDropZone({ currentUrl, currentPosition, onUpload, onPositionChange, aspectRatio = '16/9', fallbackUrl = null }) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [preview, setPreview] = React.useState(currentUrl || fallbackUrl || null);
  const [uploading, setUploading] = React.useState(false);
  const [editorOpen, setEditorOpen] = React.useState(false);
  const inputRef = React.useRef(null);

  // Sync if parent url changes
  React.useEffect(() => { 
    if (currentUrl) setPreview(currentUrl); 
    else if (fallbackUrl) setPreview(fallbackUrl);
  }, [currentUrl, fallbackUrl]);

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);
    setUploading(true);
    await onUpload(file);
    setUploading(false);
  };

  return (
    <>
      <div className="space-y-2">
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFile(e.dataTransfer.files[0]); }}
          className={`relative w-full rounded-[2rem] border-2 border-dashed overflow-hidden transition-all
            ${isDragging ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-black/10 bg-black/[0.02]'}
          `}
          style={{ aspectRatio }}
        >
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />

          {preview ? (
            <>
              <img
                src={preview}
                alt="Preview"
                className={cn("w-full h-full object-cover transition-all", !currentUrl && "grayscale opacity-40")}
                style={{ objectPosition: currentPosition?.pos || 'center center', transform: `scale(${currentPosition?.scale || 1})`, transformOrigin: currentPosition?.pos || 'center center' }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                {!currentUrl && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-black text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    Using Default
                  </div>
                )}
                <button onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
                  className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-[9px] font-black uppercase tracking-widest px-4 py-3 rounded-xl flex items-center gap-2 hover:bg-white/40 transition-all">
                  <Upload className="w-3 h-3" /> {currentUrl ? 'Αλλαγή' : 'Ανέβασμα'}
                </button>
                <button onClick={(e) => { e.stopPropagation(); setEditorOpen(true); }}
                  className="bg-primary/80 backdrop-blur-sm border border-primary/50 text-white text-[9px] font-black uppercase tracking-widest px-4 py-3 rounded-xl flex items-center gap-2 hover:bg-primary transition-all">
                  <Sparkles className="w-3 h-3" /> Ρύθμιση
                </button>
              </div>
            </>
          ) : (
            <div onClick={() => inputRef.current?.click()} className="flex flex-col items-center justify-center h-full gap-4 py-12 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-black/5 flex items-center justify-center">
                <FileImage className="w-7 h-7 opacity-30" />
              </div>
              <div className="text-center">
                <p className="text-xs font-black opacity-40">Σύρε εδώ ή κλίκ για επιλογή</p>
                <p className="text-[9px] opacity-20 font-medium mt-1">JPG, PNG, WEBP</p>
              </div>
            </div>
          )}

          {uploading && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          )}
        </div>

        {/* Adjust button below the zone */}
        {preview && !uploading && (
          <button onClick={() => setEditorOpen(true)}
            className="w-full py-2 text-[9px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 flex items-center justify-center gap-2 transition-all hover:text-primary">
            <Sparkles className="w-3 h-3" /> ✏️ Ρύθμιση Εικόνας (zoom / θέση)
          </button>
        )}
      </div>

      {/* Position Editor Modal */}
      {editorOpen && preview && (
        <ImagePositionEditor
          src={preview}
          currentPosition={currentPosition}
          aspectRatio={aspectRatio}
          onSave={(pos) => { onPositionChange?.(pos); setEditorOpen(false); }}
          onClose={() => setEditorOpen(false)}
        />
      )}
    </>
  );
}

function ImagePositionEditor({ src, currentPosition, onSave, onClose, aspectRatio = '16/9' }) {
  const [pos, setPos] = React.useState(currentPosition?.pos || '50% 50%');
  const [scale, setScale] = React.useState(currentPosition?.scale || 1);
  const [isDragging, setIsDragging] = React.useState(false);
  const containerRef = React.useRef(null);

  // Parse initial x/y from pos string like "40% 60%"
  const parsePos = (p) => {
    const parts = (p || '50% 50%').split(' ');
    return { x: parseFloat(parts[0]) || 50, y: parseFloat(parts[1]) || 50 };
  };
  const [xy, setXy] = React.useState(parsePos(pos));

  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setXy({ x, y });
    setPos(`${x.toFixed(0)}% ${y.toFixed(0)}%`);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[99999] flex items-center justify-center p-6" onClick={onClose}>
      <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="p-6 border-b border-black/5 flex items-center justify-between">
          <div>
            <h3 className="font-black text-lg tracking-tight">✏️ Ρύθμιση Εικόνας</h3>
            <p className="text-[10px] font-bold opacity-40 mt-0.5">Σύρε για εστίαση • Το πλαίσιο δείχνει τι θα φαίνεται</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full hover:bg-black/5 flex items-center justify-center text-xl transition-all">×</button>
        </div>

        {/* Image Preview — adjusted container aspect ratio */}
        <div className="p-6">
          <div className="relative w-full overflow-hidden rounded-2xl border border-black/5 bg-black/10 group">
            <div
              ref={containerRef}
              className="relative w-full cursor-crosshair select-none overflow-hidden transition-all duration-300"
              style={{ aspectRatio, maxHeight: '60vh' }}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={src}
                alt="Edit"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none transition-none"
                style={{ objectPosition: pos, transform: `scale(${scale})`, transformOrigin: pos }}
              />
              
              {/* Guidelines / Safe Zone Overlay */}
              <div className="absolute inset-0 pointer-events-none border-2 border-white/20 flex items-center justify-center">
                <div className="absolute inset-0 border border-black/10" />
                <div className="w-[1px] h-full bg-white/20 absolute left-1/3" />
                <div className="w-[1px] h-full bg-white/20 absolute right-1/3" />
                <div className="h-[1px] w-full bg-white/20 absolute top-1/3" />
                <div className="h-[1px] w-full bg-white/20 absolute bottom-1/3" />
              </div>

              {/* Crosshair indicator */}
              <div
                className="absolute w-6 h-6 border-2 border-white rounded-full shadow-lg pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-none"
                style={{ left: `${xy.x}%`, top: `${xy.y}%`, boxShadow: '0 0 0 2px rgba(0,0,0,0.5)' }}
              />
              
              <div className="absolute top-3 left-3 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full">
                <p className="text-white text-[8px] font-bold uppercase tracking-widest">Format: {aspectRatio.replace('/', ':')}</p>
              </div>

              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/80 text-[9px] font-black uppercase tracking-widest bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                {isDragging ? '🎯 Zoom & Focus Active' : '↕↔ Σύρετε για εστίαση'}
              </p>
            </div>
          </div>

          {/* Zoom Slider */}
          <div className="mt-8 space-y-4 px-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <Sparkles className="w-3 h-3 text-primary" />
                 <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Επίπεδο Zoom</label>
              </div>
              <span className="text-[10px] font-black px-2 py-1 bg-black/5 rounded-md">{(scale * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="0.01"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-full accent-primary h-1.5 bg-black/5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[9px] opacity-20 font-bold px-1">
              <span>Original</span>
              <span>Ultra Zoom</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-black/5 flex gap-3 justify-end bg-slate-50/50">
          <button onClick={onClose}
            className="px-6 py-3 border border-black/10 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black/5 transition-all">
            Ακύρωση
          </button>
          <button onClick={() => onSave({ pos, scale })}
            className="px-8 py-3 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
            💾 Αποθήκευση & Κλείσιμο
          </button>
        </div>
      </div>
    </div>
  );
}
