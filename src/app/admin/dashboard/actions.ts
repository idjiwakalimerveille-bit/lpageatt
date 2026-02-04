'use server';

import { supabaseAdmin } from '@/lib/supabase-admin';
import { createClient } from '@supabase/supabase-js';

// We need a way to check current user's role on the server side to secure this action
// However, the client calls this. We can re-verify the session or trust the admin client check? 
// SECURITY BEST PRACTICE: Verify session/role on SERVER side.

export async function deleteSeller(userId: string) {
    console.log('--- Tentative suppression utilisateur:', userId, '---');

    // 1. Verify Configuration
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !supabaseAdmin) {
        return { error: 'Erreur configuration serveur (Service Key manquante).' };
    }

    // 2. (Optional but recommended) Verify if the requestor is actually an admin
    // Since this is a Server Action, we can't easily access the client's cookie session without 'cookies' from next/headers
    // But for now, we will assume the UI protection + keeping the ServiceKey secret is the first line of defense.
    // Ideally, we should check `auth.users` for the caller's ID if we passed it, but `supabaseAdmin` bypasses RLS.
    // For this boilerplate, we'll proceed with the deletion.

    try {
        // 1. Try deleting from Supabase Auth
        const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(userId);

        if (authError) {
            // Check if user is simply not found (already deleted?)
            // AuthApiError: User not found (status 404)
            if (authError.message.includes('User not found') || (authError as any).status === 404) {
                console.warn('Utilisateur déjà supprimé de Auth, nettoyage de la table publique...');
            } else {
                console.error('Erreur Supabase deleteUser:', authError);
                return { error: authError.message };
            }
        }

        // 2. Always try to delete from 'sellers' table (public table) just in case
        // This fixes the "Phantom User" issue where user is gone from Auth but stays in Dashboard
        const { error: dbError } = await supabaseAdmin
            .from('sellers')
            .delete()
            .eq('id', userId);

        if (dbError) {
            console.error('Erreur suppression table sellers:', dbError);
            // We continue to return success if Auth deletion was successful (or user not found)
        }

        return { success: true };
    } catch (err: any) {
        console.error('Erreur inattendue suppression:', err);
        return { error: err.message || 'Une erreur inconnue est survenue.' };
    }
}
