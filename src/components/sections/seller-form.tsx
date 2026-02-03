'use client';

import { useState } from 'react';
import { Check, Store, Globe, MapPin, Phone, Mail, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';

const CATEGORIES = [
    "Produits alimentaires",
    "Épicerie",
    "Électroménager",
    "Mode & accessoires",
    "Maison & déco",
    "Beauté & cosmétique",
    "High-tech",
    "Autres"
];

const CITIES = [
    "Cotonou",
    "Porto-Novo",
    "Parakou",
    "Abomey-Calavi",
    "Bohicon",
    "Djougou",
    "Autre"
];

const ONLINE_PLATFORMS = [
    "WhatsApp",
    "Facebook",
    "Instagram",
    "Autre"
];

export default function SellerForm() {
    const [formData, setFormData] = useState({
        lastName: '',
        firstName: '',
        shopName: '',
        shopType: 'physique', // 'physique' | 'enligne'
        category: '',
        categoryOther: '',
        city: '',
        quarter: '',
        locationDetails: '',
        phone: '',
        email: '',
        onlinePlatforms: [] as string[],
        onlineHandle: ''
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('sellers')
                .insert([
                    {
                        last_name: formData.lastName,
                        first_name: formData.firstName,
                        shop_name: formData.shopName,
                        shop_type: formData.shopType,
                        category: formData.category,
                        category_other: formData.categoryOther || null,
                        city: formData.city,
                        quarter: formData.quarter,
                        location_details: formData.locationDetails || null,
                        phone: formData.phone,
                        email: formData.email,
                        online_platforms: formData.onlinePlatforms.length > 0 ? formData.onlinePlatforms : null,
                        online_handle: formData.onlineHandle || null,
                        status: 'pending' // Default status
                    }
                ]);

            if (error) throw error;

            setLoading(false);
            setStatus('success');
        } catch (error) {
            console.error('Error submitting form:', error);
            setLoading(false);
            setStatus('error');
            // Optionally show error toast here
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlatformChange = (platform: string) => {
        setFormData(prev => {
            const platforms = prev.onlinePlatforms.includes(platform)
                ? prev.onlinePlatforms.filter(p => p !== platform)
                : [...prev.onlinePlatforms, platform];
            return { ...prev, onlinePlatforms: platforms };
        });
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    };

    if (status === 'success') {
        return (
            <section className="py-20 bg-gray-50 dark:bg-white/5">
                <div className="wrapper max-w-2xl mx-auto text-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white dark:bg-dark-secondary p-8 rounded-2xl border border-green-200 dark:border-green-900 shadow-sm"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                        >
                            <Check size={40} strokeWidth={3} />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-green-600 mb-4">Inscription Reçue !</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                            Merci <strong>{formData.firstName}</strong> ! Votre demande pour la boutique <br />
                            <span className="font-semibold text-primary-500">{formData.shopName}</span> a bien été enregistrée.
                            <br />Notre équipe vous contactera très prochainement sur WhatsApp.
                        </p>
                        <button
                            onClick={() => setStatus('idle')}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-medium transition transform hover:scale-105 active:scale-95"
                        >
                            Inscrire une autre boutique
                        </button>
                    </motion.div>
                </div>
            </section>
        )
    }

    return (
        <section className="py-20 bg-gray-50 dark:bg-white/5" id="join-form">
            <div className="wrapper max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white dark:bg-dark-secondary p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 dark:border-white/10"
                >
                    <div className="text-center mb-12">
                        <span className="inline-block py-1 px-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 text-xs font-bold tracking-wider uppercase mb-4">
                            Espace Vendeur
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Rejoignez la liste d'attente
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-lg">
                            Remplissez ce formulaire pour créer votre boutique gratuitement.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-10"
                        >
                            {/* 1. Informations Personnelles */}
                            <motion.div variants={itemVariants} className="space-y-6">
                                <h4 className="flex items-center gap-3 font-semibold text-xl text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/10 pb-4">
                                    <div className="p-2 bg-primary-50 dark:bg-white/5 rounded-lg text-primary-500">
                                        <User size={20} />
                                    </div>
                                    Informations Personnelles
                                </h4>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Nom *</label>
                                        <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="form-input" placeholder="Votre nom" />
                                    </div>
                                    <div className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Prénom *</label>
                                        <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="form-input" placeholder="Votre prénom" />
                                    </div>
                                </div>
                            </motion.div>

                            {/* 2. Informations Boutique */}
                            <motion.div variants={itemVariants} className="space-y-6">
                                <h4 className="flex items-center gap-3 font-semibold text-xl text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/10 pb-4">
                                    <div className="p-2 bg-primary-50 dark:bg-white/5 rounded-lg text-primary-500">
                                        <Store size={20} />
                                    </div>
                                    Informations Boutique
                                </h4>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Nom de la boutique *</label>
                                        <input type="text" name="shopName" required value={formData.shopName} onChange={handleChange} className="form-input" placeholder="Ex: Boutique Élégance" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type de boutique *</label>
                                        <div className="flex gap-4">
                                            <label className={`flex-1 border rounded-xl p-4 cursor-pointer transition-all duration-200 flex items-center justify-center gap-2 ${formData.shopType === 'physique' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 shadow-md transform scale-[1.02]' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}>
                                                <input type="radio" name="shopType" value="physique" checked={formData.shopType === 'physique'} onChange={handleChange} className="hidden" />
                                                <Store size={20} /> Physique
                                            </label>
                                            <label className={`flex-1 border rounded-xl p-4 cursor-pointer transition-all duration-200 flex items-center justify-center gap-2 ${formData.shopType === 'enligne' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 shadow-md transform scale-[1.02]' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}>
                                                <input type="radio" name="shopType" value="enligne" checked={formData.shopType === 'enligne'} onChange={handleChange} className="hidden" />
                                                <Globe size={20} /> En ligne
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {formData.shopType === 'enligne' && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl space-y-5 border border-gray-100 dark:border-white/5">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Plateformes utilisées</label>
                                                    <div className="flex flex-wrap gap-3">
                                                        {ONLINE_PLATFORMS.map(platform => (
                                                            <label key={platform} className={`flex items-center gap-2 px-4 py-2 rounded-full border cursor-pointer transition-all ${formData.onlinePlatforms.includes(platform) ? 'bg-primary-500 text-white border-primary-500 shadow-md' : 'bg-white dark:bg-white/10 border-gray-200 dark:border-white/10 hover:border-gray-300'}`}>
                                                                <input
                                                                    type="checkbox"
                                                                    checked={formData.onlinePlatforms.includes(platform)}
                                                                    onChange={() => handlePlatformChange(platform)}
                                                                    className="hidden"
                                                                />
                                                                <span className="text-sm font-medium">{platform}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="group">
                                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Lien ou Nom du compte (Optionnel)</label>
                                                    <div className="relative">
                                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                                                        <input type="text" name="onlineHandle" value={formData.onlineHandle} onChange={handleChange} className="form-input pl-8" placeholder="boutique_elegance" />
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="group">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Catégorie de produits *</label>
                                    <select name="category" required value={formData.category} onChange={handleChange} className="form-input">
                                        <option value="">Choisir une catégorie</option>
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                {formData.category === 'Autres' && (
                                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Précisez la catégorie *</label>
                                        <input type="text" name="categoryOther" required value={formData.categoryOther} onChange={handleChange} className="form-input" placeholder="Ex: Artisanat local" />
                                    </motion.div>
                                )}
                            </motion.div>

                            {/* 3. Localisation */}
                            <motion.div variants={itemVariants} className="space-y-6">
                                <h4 className="flex items-center gap-3 font-semibold text-xl text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/10 pb-4">
                                    <div className="p-2 bg-primary-50 dark:bg-white/5 rounded-lg text-primary-500">
                                        <MapPin size={20} />
                                    </div>
                                    Localisation
                                </h4>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Ville *</label>
                                        <select name="city" required value={formData.city} onChange={handleChange} className="form-input">
                                            <option value="">Choisir une ville</option>
                                            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Quartier *</label>
                                        <input type="text" name="quarter" required value={formData.quarter} onChange={handleChange} className="form-input" placeholder="Ex: Haie Vive" />
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Indication complémentaire (Optionnel)</label>
                                    <input type="text" name="locationDetails" value={formData.locationDetails} onChange={handleChange} className="form-input" placeholder="Ex: Derrière la pharmacie X" />
                                </div>
                            </motion.div>

                            {/* 4. Contact */}
                            <motion.div variants={itemVariants} className="space-y-6">
                                <h4 className="flex items-center gap-3 font-semibold text-xl text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/10 pb-4">
                                    <div className="p-2 bg-primary-50 dark:bg-white/5 rounded-lg text-primary-500">
                                        <Phone size={20} />
                                    </div>
                                    Contact
                                </h4>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Téléphone (WhatsApp) *</label>
                                        <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="form-input" placeholder="Ex: 97 XX XX XX" />
                                    </div>
                                    <div className="group">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-primary-500 transition-colors">Email *</label>
                                        <input type="email" name="email" required value={formData.email} onChange={handleChange} className="form-input" placeholder="Ex: votre@email.com" />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-5 rounded-xl shadow-lg shadow-primary-500/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-8 text-lg"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                        Traitement en cours...
                                    </span>
                                ) : 'Rejoindre la liste d\'attente'}
                            </motion.button>
                            <p className="text-xs text-center text-gray-500 mt-4">
                                En cliquant sur ce bouton, vous acceptez nos conditions d'utilisation.
                            </p>
                        </motion.div>
                    </form>
                </motion.div>
            </div>
            <style jsx global>{`
                .form-input {
                    width: 100%;
                    padding: 0.875rem 1rem;
                    border-radius: 0.75rem;
                    border-width: 2px;
                    border-color: #E5E7EB;
                    background-color: #FAFAFA;
                    color: #111827;
                    outline: none;
                    transition: all 0.2s;
                }
                .dark .form-input {
                    background-color: #1e293b;
                    border-color: #334155;
                    color: white;
                }
                .form-input:focus {
                    border-color: #d8263e;
                    background-color: white;
                    box-shadow: 0 0 0 4px rgba(216, 38, 62, 0.1);
                }
                .dark .form-input:focus {
                    background-color: #0f172a;
                }
            `}</style>
        </section>
    );
}
