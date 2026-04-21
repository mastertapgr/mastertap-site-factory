import { generateSiteConfig } from './src/lib/ai-generator.js';

const testData = {
  businessName: "Physiovellios",
  industry: "Φυσικοθεραπευτής",
  city: "Αγρίνιο",
  phone: "2641023113",
  address: "Σκαλτσοδήμου 4, Αγρίνιο 301 31",
  services: "3d38.626184!4d21.4105026!16s%2Fg%2F11f3yOfd8k?entry=ttu&g_ep=EgoyMDI2MDQ... vellioszap@gmail.com , https://www.facebook.com/julia.salons"
};

async function debug() {
  console.log("Starting ESM Debug Generation...");
  try {
    const result = await generateSiteConfig(testData);
    console.log("SUCCESS! Generated JSON length:", JSON.stringify(result.config).length);
  } catch (err) {
    console.error("DEBUG FAILED!");
    console.error("Error Message:", err.message);
  }
}

debug();
