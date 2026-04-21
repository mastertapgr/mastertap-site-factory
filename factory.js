const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * MasterTap Site Factory - Generator Script
 * Usage: node factory.js "Client Name"
 */

const clientName = process.argv[2];
const template = process.argv[3] || 'organic';

if (!clientName) {
  console.error('Error: Please provide a Client Name. Usage: node factory.js "Client Name"');
  process.exit(1);
}

const safeName = clientName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/^site-/, '');
const targetDir = path.join(__dirname, '..', `site-${safeName}`);

console.log(`🚀 Spawning new site: ${clientName} [Template: ${template}]...`);

// 1. Create directory
if (fs.existsSync(targetDir)) {
  console.error(`Error: Directory ${targetDir} already exists.`);
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });

// 2. Define files/folders to copy (excluding generator itself and node_modules)
const ignoreList = ['node_modules', '.next', 'factory.js', '.git', 'package-lock.json', 'site-factory-plan.md', 'mastertap-logo.png'];

function copyFolderSync(from, to) {
  fs.mkdirSync(to, { recursive: true });
  fs.readdirSync(from).forEach(element => {
    if (ignoreList.includes(element)) return;

    if (fs.lstatSync(path.join(from, element)).isDirectory()) {
      copyFolderSync(path.join(from, element), path.join(to, element));
    } else {
      fs.copyFileSync(path.join(from, element), path.join(to, element));
    }
  });
}

copyFolderSync(__dirname, targetDir);

// 3. Customize src/data/config.json (Modern System)
const configPath = path.join(targetDir, 'src', 'data', 'config.json');
if (fs.existsSync(configPath)) {
  let config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  
  // Update name
  config.name = clientName;
  config.description = `Καλώς ήρθατε στην ${clientName}. Προσφέρουμε υπηρεσίες υψηλής ποιότητας.`;
  
  // Force i18n standards during "Birth"
  if (!config.languages) config.languages = ["el", "en"];
  if (!config.defaultLanguage) config.defaultLanguage = "el";
  if (config.showLanguageSwitcher === undefined) config.showLanguageSwitcher = true;
  
  // Set Template / DNA
  if (template === 'juliakoz') {
    if (!config.contact) config.contact = {};
    config.contact.socials = {
      "instagram": "https://www.instagram.com/juliakoz_beauty_studio/",
      "facebook": "https://www.facebook.com/JuliaKozBeautyStudio",
      "tiktok": "https://www.tiktok.com/@juliakoz",
      "youtube": "https://www.youtube.com/@juliakoz"
    };
    config.contact.googleMapsUrl = "https://maps.app.goo.gl/9uE8L5U5X5U5X5U5";
    config.theme.style = 'juliakoz'; // Activation key for JuliaKozTemplate
    config.theme.colors.primary = '#C5A059';
    config.theme.typography = 'classic';
    
    // Set Beauty Bot Defaults
    config.features.chatBot.botName = "Luxe Assistant";
    config.features.chatBot.welcomeMessage = "Καλώς ήρθατε στο studio μας! Είμαι η ψηφιακή σας βοηθός. Πώς μπορώ να σας εξυπηρετήσω σήμερα;";
    config.features.chatBot.model = "claude-haiku-4-5";
    config.features.chatBot.knowledge = {
      "areas": "Τοπική περιοχή & περίχωρα",
      "specialty": "High-end υπηρεσίες αισθητικής",
      "pricing": "Premium υπηρεσίες σε ανταγωνιστικές τιμές"
    };

    // Set Default Beauty Services
    config.features.booking.services = [
      { "id": 1, "name": "Lash Lift", "price": "45€", "duration": "60'", "icon": "Sparkles" },
      { "id": 2, "name": "Brow Lamination", "price": "40€", "duration": "45'", "icon": "User" }
    ];
  } else if (template === 'tech-pro') {
    config.theme.style = 'tech';
    config.theme.colors.primary = '#DC2626';
    config.theme.typography = 'modern';
  } else {
    config.theme.style = 'organic';
    config.theme.colors.primary = '#4F46E5';
    config.theme.typography = 'modern';
  }

  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
}

// 4. Also update the old site.config.js for legacy compatibility
const legacyConfigPath = path.join(targetDir, 'src', 'site.config.js');
if (fs.existsSync(legacyConfigPath)) {
  let content = fs.readFileSync(legacyConfigPath, 'utf8');
  content = content.replace(/name: ".*"/, `name: "${clientName}"`);
  content = content.replace(/heroTitle: ".*"/, `heroTitle: "Καλώς ήρθατε στην ${clientName}"`);
  fs.writeFileSync(legacyConfigPath, content);
}

// 5. Update package.json name
const pkgPath = path.join(targetDir, 'package.json');
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.name = `site-${safeName}`;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
}

console.log(`✅ Success! Site generated at: ${targetDir}`);
console.log(`\nNext steps for your team:`);
console.log(`1. cd ${path.relative(__dirname, targetDir)}`);
console.log(`2. npm install`);
console.log(`3. npm run dev`);
console.log(`\nReady to conquer 2027! 🚀`);
