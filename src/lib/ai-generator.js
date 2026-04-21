import Anthropic from "@anthropic-ai/sdk";
import fs from 'fs';
import path from 'path';
import { jsonrepair } from 'jsonrepair';

const getClient = () => {
  let apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    try {
      const envPath = path.join(process.cwd(), '.env.local');
      if (fs.existsSync(envPath)) {
        const envData = fs.readFileSync(envPath, 'utf8');
        const match = envData.match(/ANTHROPIC_API_KEY=(.*)/);
        if (match) apiKey = match[1].trim();
      }
    } catch (e) {}
  }
  
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY not found.");
  return new Anthropic({ apiKey });
};

const SYSTEM_PROMPT = `You are an elite conversion copywriter for MasterTap Site Factory.
Transform business data into HIGH-CONVERTING site configurations.

CRITICAL - MULTI-LANGUAGE REQUIREMENT:
Translate ALL translatable fields into the SPECIFIED languages.
Translatable fields must be objects with language code keys (e.g., "el", "en", "uk").

DETECT INDUSTRY & APPLY TONE:
- Beauty/Wellness/Aesthetic: Emotional, desire-driven, transformation. Example style: "Ξύπνησε με το βλέμμα που πάντα ήθελες."
- Medical/Dental/Clinical: Trust, safety, expertise. Example style: "Εμπιστευτείτε την υγεία σας σε χέρια με 15 χρόνια εμπειρίας."
- Technical/Plumbing/Electric: Direct, result-focused, guarantee. Example style: "Βλάβη; Καλέστε τώρα. Φτάνουμε σήμερα."
- Food/Restaurant/Cafe: Sensory, warm, experiential. Example style: "Κάθε μπουκιά έχει την ιστορία της."
- Fitness/Sport: Energetic, motivational, challenge. Example style: "Το σώμα που θέλεις ξεκινά με μία απόφαση."

COPYWRITING RULES:
1. DESCRIPTION: Max 3 sentences. No fluff. Every word earns its place.
2. SENTENCE STRUCTURE: Problem or desire → Solution → Result or CTA.
3. SERVICES: One sentence per service. Benefit-focused, not feature-focused.
4. REVIEWS: Specific results only. Never generic praise.
5. NO CLICHÉS: Never use "αξιοπιστία", "ποιότητα", "επαγγελματισμός" as standalone claims.
6. HERO TITLE: Max 6 total words. Bold promise. 
   - For Technical/Plumbing/Electric (TechPro), use '|' to split into 3 lines (e.g. "ΛΥΣΕΙΣ ΓΙΑ|ΚΑΘΕ ΤΕΧΝΙΚΟ|ΠΡΟΒΛΗΜΑ."). The last part after the final '|' MUST be the main action or urgency word as it will be highlighted in primary color.
   - For other templates, use <span class='italic'> on ONE key word.
7. TAGLINE: Max 8 words. Urgent or intriguing.

Respond with ONLY a clean JSON object with these exact keys:
- name: Full Business Name (String)
- heroTitle: { langCode: "Strategic partitioning with | for TechPro" }
- tagline: { langCode: "Max 8 words" }
- description: { langCode: "Max 3 sentences following SENTENCE STRUCTURE" }
- services: Array of { 
    name: { langCode: "name" }, 
    description: { langCode: "One sentence, benefit-focused" },
    price: "String", 
    duration: "String" 
  } (Max 5)
- reviews: Array of { 
    author, 
    text: { langCode: "Specific result, max 2 sentences" }, 
    rating 
  } (Max 4)
- tips: { 
    title: { langCode: "Max 5 words" }, 
    content: { langCode: "One powerful insight sentence" } 
  }
- primaryColor: Hex code matching industry
- city: { langCode: "City Name" }
- email: found email or empty
- address: { langCode: "Full Address" }

NEVER use placeholders. NEVER write more than specified limits. ALWAYS use formatting rules for TechPro titles.`;

export async function generateSiteConfig(clientData) {
  const client = getClient();
  const { businessName, industry, city, phone, address, services, extraInfo, languages = ['el'] } = clientData;

  const userPrompt = `Target Languages: ${languages.join(', ')}
Extract from this RAW data for a ${industry}:
Business: ${businessName}
Location: ${city}, ${address}
Raw Data: ${services} ${extraInfo}`;

  const response = await client.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 4000, // Increased for multi-lang
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userPrompt }],
  });

  const rawText = response.content[0].text.trim();
  
  try {
    const start = rawText.indexOf('{');
    const end = rawText.lastIndexOf('}');
    const jsonSlice = rawText.substring(start, end + 1);
    
    const repaired = jsonrepair(jsonSlice);
    const extracted = JSON.parse(repaired);

    // Template-Specific DNA Calibration
    const templateDefaults = {
      techpro: {
        primary: "#F97316",
        secondary: "#0F172A",
        accent: "#EAB308",
        background: "#0F172A",
        foreground: "#FFFFFF",
        mode: "dark",
        typography: "sans-serif"
      },
      industrial: {
        primary: "#F97316",
        secondary: "#111827",
        accent: "#FBBF24",
        background: "#111827",
        foreground: "#FFFFFF",
        mode: "dark",
        typography: "sans-serif"
      },
      darkluxe: {
        primary: "#C5A059",
        secondary: "#000000",
        accent: "#1A1A1A",
        background: "#000000",
        foreground: "#FFFFFF",
        mode: "dark",
        typography: "serif"
      },
      medicare: {
        primary: "#0891B2",
        secondary: "#F0F9FF",
        accent: "#EC4899",
        background: "#FFFFFF",
        foreground: "#111827",
        mode: "light",
        typography: "sans-serif"
      },
      organic: {
        primary: "#4F46E5",
        secondary: "#F9FAFB",
        accent: "#10B981",
        background: "#FFFFFF",
        foreground: "#111827",
        mode: "light",
        typography: "serif"
      },
      juliakoz: {
        primary: "#C5A059",
        secondary: "#1C1C1C",
        accent: "#FAF9F6",
        background: "#FFFFFF",
        foreground: "#1C1C1C",
        mode: "light",
        typography: "serif"
      }
    };

    const selectedStyle = clientData.templateId || "juliakoz";
    const defaults = templateDefaults[selectedStyle] || templateDefaults.juliakoz;

    // Assembly Pipeline
    const config = {
      name: extracted.name || businessName,
      description: extracted.description || {},
      languages: languages,
      defaultLanguage: languages[0] || 'el',
      contact: {
        email: extracted.email || "",
        phone: phone,
        address: extracted.address || {},
        socials: { instagram: "#", facebook: "#", tiktok: "#" },
        googleMapsUrl: "#"
      },
      theme: {
        mode: defaults.mode,
        style: selectedStyle,
        typography: defaults.typography,
        colors: {
          primary: selectedStyle === 'techpro' ? "#F97316" : (extracted.primaryColor || defaults.primary),
          primaryForeground: "#FFFFFF",
          secondary: defaults.secondary,
          accent: defaults.accent,
          background: defaults.background,
          foreground: defaults.foreground
        }
      },
      features: {
        showLanguageSwitcher: true,
        tagline: extracted.tagline || {},
        heroTitle: extracted.heroTitle || {},
        servicesHeader: { el: "Οι Υπηρεσίες μας", en: "Our Services", uk: "Наші послуги" },
        testimonialsTitle: { el: "Τι λένε οι πελάτες μας", en: "What our clients say", uk: "Що говорять наші клієτοи" },
        tipsSection: extracted.tips || { 
          title: { el: "Συμβουλές", en: "Insights", uk: "Поради" }, 
          content: { el: "Η ποιότητα μετράει.", en: "Quality matters.", uk: "Якість має значення." } 
        },
        booking: {
          enabled: true,
          serviceName: { el: "Υπηρεσίες", en: "Services", uk: "Послуги" },
          services: (extracted.services || []).map((s, i) => ({
            id: i + 1,
            name: s.name || {},
            price: s.price,
            duration: s.duration,
            icon: "Sparkles",
            description: s.description || {}
          }))
        },
        reviews: (extracted.reviews || []).map(r => ({
          ...r,
          text: typeof r.text === 'object' ? r.text : { [languages[0]]: r.text }
        })),
        chatBot: {
          enabled: true,
          botName: { el: `${extracted.name || businessName} Βοηθός`, en: `${extracted.name || businessName} Assistant`, uk: `${extracted.name || businessName} Помічник` },
          welcomeMessage: { 
            el: `Γεια σας! Είμαι ο βοηθός του ${extracted.name || businessName}. Πώς μπορώ να σας εξυπηρετήσω;`,
            en: `Hello! I am the assistant of ${extracted.name || businessName}. How can I help you?`,
            uk: `Привіт! Я помічник ${extracted.name || businessName}. Чим я можу вам допомогти?`
          },
          avatarUrl: "/avatars/beauty-assistant.png",
          model: "claude-haiku-4-5",
          knowledge: {
            areas: city,
            specialty: industry,
            pricing: "Consult us for current rates.",
            owner: extracted.name || businessName,
            vibe: "Professional and welcoming",
            fullDescription: extracted.description || {}
          }
        }
      }
    };

    return { config, usage: response.usage, cost: calculateCost(response.usage) };
  } catch (e) {
    throw new Error(`Extraction failed: ${e.message}`);
  }
}

function calculateCost(usage) {
  const inputCost = (usage.input_tokens / 1000000) * 3.0;
  const outputCost = (usage.output_tokens / 1000000) * 15.0;
  return inputCost + outputCost;
}
