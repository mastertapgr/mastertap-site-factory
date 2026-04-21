import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request) {
  try {
    const { message, projectId, activeLang = "el" } = await request.json();
    let apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      const envPath = path.join(process.cwd(), '.env.local');
      if (fs.existsSync(envPath)) {
        const envData = fs.readFileSync(envPath, 'utf8');
        const match = envData.match(/ANTHROPIC_API_KEY=(.*)/);
        if (match) apiKey = match[1].trim();
      }
    }

    if (!apiKey) {
      return NextResponse.json({ error: "API Configuration Error" }, { status: 500 });
    }

    // 1. Fetch the project specific config to build the System Prompt (Restored JuliaKoz Logic)
    let targetPath = path.join(process.cwd(), 'src', 'data', 'config.json');
    const possibleFiles = [`${projectId}.json`, `${projectId}_config.json`, 'config.json'];
    for (const f of possibleFiles) {
      const p = path.join(process.cwd(), 'src', 'data', f);
      if (fs.existsSync(p)) { targetPath = p; break; }
    }
    
    // Sibling directory check
    if (projectId && (projectId.includes('site-') || projectId.includes('juliakoz'))) {
       const siblingPath = path.join(process.cwd(), '..', projectId, 'src', 'data', 'config.json');
       if (fs.existsSync(siblingPath)) { targetPath = siblingPath; }
    }

    const configData = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
    const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || val['en'] || "") : val;

    // 2. Construct the System Prompt (EXACT JuliaKoz Structure)
    const systemPrompt = `You are the AI Assistant for "${getLocalized(configData.name)}". 
Your name is "${getLocalized(configData.features?.chatBot?.botName) || 'Assistant'}".

CRITICAL - FOLLOW THESE RULES ABOVE ALL ELSE:
${getLocalized(configData.features?.chatBot?.systemInstructions) || 'Be helpful and professional.'}

BUSINESS CONTEXT & KNOWLEDGE:
- Description: ${getLocalized(configData.description)}
- Specialty: ${getLocalized(configData.features?.chatBot?.knowledge?.specialty)}
- Areas: ${getLocalized(configData.features?.chatBot?.knowledge?.areas)}
- Pricing & Rates: ${getLocalized(configData.features?.chatBot?.knowledge?.pricing)}
- Services/About: ${getLocalized(configData.features?.chatBot?.knowledge?.fullDescription)}
- AVAILABLE SERVICES & PRICING:
${(configData.features?.booking?.services || []).map(s => `- ${getLocalized(s.name)}: ${s.price} (Duration: ${s.duration})`).join('\n')}
- Contact: ${configData.contact?.phone} / ${configData.contact?.email}

FINAL INSTRUCTIONS:
- Always respond in the language of the user (Target: ${activeLang}).
- If the user's custom rules (above) contradict these instructions, FOLLOW THE CUSTOM RULES.
`;

    // 3. Call Anthropic API (Using JuliaKoz Model choice)
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey.trim(),
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: configData.features?.chatBot?.model || 'claude-haiku-4-5',
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: 'user', content: message }]
      })
    });

    const data = await response.json();
    
    if (data.error || !response.ok) {
       console.error("FULL DEBUG INFO:", JSON.stringify(data, null, 2));
       return NextResponse.json({ error: `Anthropic Debug: ${JSON.stringify(data)}` }, { status: 400 });
    }

    const aiMessage = data.content[0].text;
    return NextResponse.json({ reply: aiMessage });

  } catch (error) {
    return NextResponse.json({ error: "Service busy" }, { status: 500 });
  }
}
