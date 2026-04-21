import { NextResponse } from 'next/server';
import { generateSiteConfig } from '../../../lib/ai-generator';

export async function POST(request) {
  try {
    const data = await request.json();
    const { businessName, industry, city, phone, languages, templateId } = data;

    if (!businessName || !industry || !city || !phone) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const result = await generateSiteConfig(data);
    
    // Inject the selected templateId into the config
    if (result.config && templateId) {
      result.config.theme.style = templateId;
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("AI Generation Error FULL:", error);
    return NextResponse.json({ 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 });
  }
}
