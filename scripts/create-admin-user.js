const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load .env.local manually
const envPath = path.resolve(__dirname, '../.env.local');
const envConfig = require('dotenv').parse(fs.readFileSync(envPath));

const supabaseUrl = envConfig.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = envConfig.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Erreur: Impossible de lire les clés Supabase dans .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createAdmin() {
  const email = 'admin2@exemple.com'; // CHANGEZ CECI
  const password = 'password123';    // CHANGEZ CECI
  const userData = {
    nom: 'Super',
    prenom: 'Admin',
    poste: 'Directeur',
    phone: '+229 00 00 00 00',
    role: 'admin',          // Important pour l'accès
    profile: 'admin_dashboard_user',
    full_name: 'Super Admin'
  };

  console.log(`Tentative de création de l'utilisateur ${email}...`);

  const { data, error } = await supabase.auth.admin.createUser({
    email: email,
    password: password,
    email_confirm: true,
    user_metadata: userData
  });

  if (error) {
    console.error('Erreur lors de la création:', error.message);
  } else {
    console.log('Succès ! Utilisateur créé :');
    console.log('ID:', data.user.id);
    console.log('Email:', data.user.email);
    console.log('Role:', data.user.user_metadata.role);
    console.log('\nVous pouvez maintenant vous connecter avec ces identifiants.');
  }
}

createAdmin();
