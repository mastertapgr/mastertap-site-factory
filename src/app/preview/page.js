"use client";

import React from "react";
import { OrganicTemplate } from "@/components/templates/OrganicTemplate";
import { IndustrialTemplate } from "@/components/templates/IndustrialTemplate";
import { JuliaKozTemplate } from "@/components/templates/JuliaKozTemplate";
import { DarkLuxeTemplate } from "@/components/templates/DarkLuxeTemplate";
import { MediCareTemplate } from "@/components/templates/MediCareTemplate";
import { TechProTemplate } from "@/components/templates/TechProTemplate";
import { LanguageSwitcher } from "@/components/widgets/LanguageSwitcher";

export default function SitePreview() {
  const [config, setConfig] = React.useState(null);
  const [projectId, setProjectId] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [activeLang, setActiveLang] = React.useState("el");
  const [editorOpen, setEditorOpen] = React.useState(false);
  const [editorValue, setEditorValue] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [saveMsg, setSaveMsg] = React.useState(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const project = params.get('project');
    const urlLang = params.get('lang');
    setProjectId(project);

    fetch(`/api/config${project ? `?project=${project}` : ''}`)
      .then(res => res.json())
      .then(data => {
        const configData = data || {};
        setConfig(configData);
        // Prioritize URL lang, then config default, then fallback to 'el'
        setActiveLang(urlLang || configData.defaultLanguage || (configData.languages?.[0] || "el"));
        setEditorValue(JSON.stringify(configData, null, 2));
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaveMsg(null);
    try {
      const parsed = JSON.parse(editorValue);
      const res = await fetch(`/api/config?project=${projectId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      const result = await res.json();
      if (!res.ok || result.success === false) throw new Error(result.error || "Save failed");
      setConfig(parsed);
      setSaveMsg({ type: "ok", text: "✅ Αποθηκεύτηκε! Ανανέωση σε 1 δευτερόλεπτο..." });
      setTimeout(() => window.location.reload(), 1200);
    } catch (e) {
      setSaveMsg({ type: "err", text: `❌ Σφάλμα: ${e.message}` });
    }
    setSaving(false);
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
       <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="font-black text-xs uppercase tracking-[0.3em] opacity-40 text-primary">Initialising Site DNA...</p>
       </div>
    </div>
  );

  const theme = config?.theme || { colors: {} };
  const colors = theme.colors || {};

  const dynamicPreviewStyles = {
    '--color-primary': colors.primary || '#1C1C1C',
    '--color-primary-foreground': colors.primaryForeground || '#FFFFFF',
    '--color-secondary': colors.secondary || '#F5F5F7',
    '--color-accent': colors.accent || '#C5A059',
    '--color-background': colors.background || '#FFFFFF',
    '--color-foreground': colors.foreground || '#000000',
    '--primary': colors.primary || '#1C1C1C',
    '--radius-widget': '2rem'
  };

  const handleLangChange = (lang) => {
    const params = new URLSearchParams(window.location.search);
    params.set('lang', lang);
    window.location.search = params.toString();
  };

  const renderTemplate = () => {
    const props = { config, projectId, activeLang, onLangChange: handleLangChange };
    if (theme.style === 'juliakoz') return <JuliaKozTemplate {...props} />;
    if (theme.style === 'tech') return <IndustrialTemplate {...props} />;
    if (theme.style === 'darkluxe') return <DarkLuxeTemplate {...props} />;
    if (theme.style === 'medicare') return <MediCareTemplate {...props} />;
    if (theme.style === 'techpro') return <TechProTemplate {...props} />;
    return <OrganicTemplate {...props} />;
  };

  return (
    <div style={dynamicPreviewStyles}>


      {renderTemplate()}

      {/* Floating Edit Button */}
      <button
        onClick={() => setEditorOpen(true)}
        style={{
          position: "fixed", bottom: "2rem", left: "2rem", zIndex: 9999,
          background: "#1C1C1C", color: "white", border: "none",
          borderRadius: "999px", padding: "0.75rem 1.5rem",
          fontWeight: 800, fontSize: "11px", letterSpacing: "0.15em",
          textTransform: "uppercase", cursor: "pointer",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          display: "flex", alignItems: "center", gap: "8px",
        }}
      >
        ✏️ Edit Config
      </button>

      {/* JSON Editor Panel */}
      {editorOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99999,
          background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "1rem",
        }}>
          <div style={{
            background: "#0F0F0F", borderRadius: "1.5rem", width: "100%",
            maxWidth: "1100px", height: "90vh", display: "flex",
            flexDirection: "column", overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 32px 64px rgba(0,0,0,0.8)",
          }}>
            {/* Header */}
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "1.25rem 1.5rem", borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}>
              <span style={{ color: "white", fontWeight: 900, fontSize: "13px", letterSpacing: "0.1em" }}>
                ✏️ ΕΠΕΞΕΡΓΑΣΙΑ CONFIG.JSON — {projectId}
              </span>
              <button onClick={() => setEditorOpen(false)} style={{
                background: "rgba(255,255,255,0.1)", border: "none", color: "white",
                borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer",
                fontSize: "16px",
              }}>×</button>
            </div>

            {/* Textarea */}
            <textarea
              value={editorValue}
              onChange={e => setEditorValue(e.target.value)}
              spellCheck={false}
              style={{
                flex: 1, background: "#111", color: "#A8FF78",
                fontFamily: "monospace", fontSize: "12px", lineHeight: "1.6",
                padding: "1.5rem", border: "none", outline: "none",
                resize: "none", overflowY: "auto",
              }}
            />

            {/* Footer */}
            <div style={{
              padding: "1rem 1.5rem", borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem",
            }}>
              {saveMsg && (
                <span style={{
                  fontSize: "12px", fontWeight: 700,
                  color: saveMsg.type === "ok" ? "#A8FF78" : "#FF6B6B",
                }}>
                  {saveMsg.text}
                </span>
              )}
              {!saveMsg && <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px" }}>
                Επεξεργάσου το JSON και πάτα Save
              </span>}
              <div style={{ display: "flex", gap: "0.75rem", marginLeft: "auto" }}>
                <button onClick={() => setEditorOpen(false)} style={{
                  background: "transparent", border: "1px solid rgba(255,255,255,0.15)",
                  color: "rgba(255,255,255,0.5)", borderRadius: "999px",
                  padding: "0.6rem 1.4rem", cursor: "pointer", fontSize: "11px", fontWeight: 700,
                }}>Ακύρωση</button>
                <button onClick={handleSave} disabled={saving} style={{
                  background: saving ? "#555" : "#C5A059",
                  border: "none", color: "white", borderRadius: "999px",
                  padding: "0.6rem 1.8rem", cursor: saving ? "not-allowed" : "pointer",
                  fontSize: "11px", fontWeight: 900, letterSpacing: "0.1em",
                }}>
                  {saving ? "Αποθήκευση..." : "💾 SAVE & RELOAD"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
