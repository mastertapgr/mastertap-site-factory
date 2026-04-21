const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Load .env.local manually
const envPath = path.join(__dirname, '.env.local');
const envConfig = dotenv.parse(fs.readFileSync(envPath));
for (const k in envConfig) { process.env[k] = envConfig[k]; }

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log("Testing Supabase with:");
console.log("URL:", supabaseUrl);
console.log("Key Prefix:", supabaseServiceKey?.substring(0, 10));

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function test() {
  const { data, error } = await supabase.from('clients').select('*');
  if (error) {
    console.error("Error connecting to Supabase:", error);
  } else {
    console.log("Success! Data:", data);
  }
}

test();
