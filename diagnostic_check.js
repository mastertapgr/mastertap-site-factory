const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Load .env.local
const envPath = path.join(__dirname, '.env.local');
const envConfig = dotenv.parse(fs.readFileSync(envPath));
for (const k in envConfig) { process.env[k] = envConfig[k]; }

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function check() {
  console.log("Checking Supabase connection with URL:", supabaseUrl);
  try {
    const { data, error } = await supabase.from('clients').select('count');
    if (error) {
      console.error("❌ Connection failed:", error.message);
    } else {
      console.log("✅ Success! Supabase is fully connected and reachable.");
    }
  } catch (e) {
    console.error("💥 Error:", e.message);
  }
}

check();
