'use server';

import { supabaseAdmin } from '@/lib/supabase-admin';


// ... (imports)

export async function createUser(formData: FormData) {
    const nom = formData.get('nom') as string;
    const prenom = formData.get('prenom') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string; // New field
    const poste = formData.get('poste') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (password !== confirmPassword) {
        return { error: 'Les mots de passe ne correspondent pas' };
    }

    console.log('--- Debug creation utilisateur ---');
    console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
    // console.log('Key defined:', !!process.env.SUPABASE_SERVICE_ROLE_KEY); // Redundant

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !supabaseAdmin) {
        console.error('SUPABASE_SERVICE_ROLE_KEY is missing');
        return { error: 'Configuration serveur : Clé ADMIN manquante. Vérifiez votre fichier .env.local et redémarrez le serveur.' };
    }

    if (process.env.SUPABASE_SERVICE_ROLE_KEY === process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        console.error('ERREUR CRITIQUE: La clé Service Role est identique à la clé Anon/Public.');
        return { error: 'Erreur Config : Vous avez copié la clé publique (anon) au lieu de la clé secrète (service_role) dans .env.local !' };
    }

    try {
        const { data, error } = await supabaseAdmin.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            phone: phone || undefined, // Supabase standard phone field
            user_metadata: {
                nom,
                prenom,
                poste,
                phone, // Also keeping in metadata for easier access in JSON
                full_name: `${prenom} ${nom}`,
                role: 'standard', // Requested by user: "all users... will have role standard"
                profile: 'admin_dashboard_user' // Requested by user
            }
        });

        if (error) {
            console.error('Supabase CreateUser Error:', error);
            return { error: `Erreur Supabase: ${error.message}` };
        }

        return { success: true, user: data.user };
    } catch (err: any) {
        console.error('Unexpected Action Error:', err);
        return { error: `Erreur inattendue: ${err.message || String(err)}` };
    }
}
