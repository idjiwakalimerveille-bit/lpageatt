'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Store, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import SignupForm from './signup-form';

export default function SignupFlow() {
    redirect('/rejoindre');

    if (role === 'choice') {
        return (
            <section className="py-20 md:py-32 relative overflow-hidden bg-gray-50/50 dark:bg-black/20">
                <div className="wrapper relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-16">
                            <span className="inline-block py-1 px-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 text-xs font-bold tracking-wider uppercase mb-4">
                                Bienvenue sur AHIZAN
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                                Comment souhaitez-vous utiliser AHIZAN ?
                            </h2>
                            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                                Choisissez le profil qui vous correspond pour commencer l'expérience.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto px-4">
                            {/* Card Acheteur */}
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                whileHover={{ y: -5 }}
                                onClick={() => setRole('client')}
                                className="group relative bg-white dark:bg-dark-secondary p-8 md:p-10 rounded-3xl border border-gray-100 dark:border-white/5 hover:border-blue-500/30 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 text-left flex flex-col items-center text-center h-full"
                            >
                                <div className="w-24 h-24 bg-blue-50/80 dark:bg-blue-900/20 text-blue-600 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                                    <ShoppingBag size={48} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors">
                                        Acheter des produits
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
                                        Parcourez des milliers de produits locaux, comparez les prix et commandez en toute simplicité.
                                    </p>
                                    <ul className="text-left space-y-3 mb-8 text-sm text-gray-600 dark:text-gray-400 mx-auto max-w-[260px]">
                                        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-500" /> Comparaison de prix</li>
                                        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-500" /> Commande directe</li>
                                        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-blue-500" /> Avis vérifiés</li>
                                    </ul>
                                </div>
                                <div className="w-full py-4 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white rounded-xl font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center gap-2">
                                    Créer un compte Client <ArrowRight size={20} className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                </div>
                            </motion.button>

                            {/* Card Vendeur */}
                            <motion.button
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                whileHover={{ y: -5 }}
                                onClick={() => router.push('/rejoindre')}
                                className="group relative bg-white dark:bg-dark-secondary p-8 md:p-10 rounded-3xl border border-gray-100 dark:border-white/5 hover:border-primary-500/30 shadow-xl hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 text-left flex flex-col items-center text-center h-full"
                            >
                                <div className="absolute top-6 right-6 bg-green-100 text-green-700 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide border border-green-200">
                                    Gratuit
                                </div>
                                <div className="w-24 h-24 bg-orange-50/80 dark:bg-orange-900/20 text-orange-600 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                                    <Store size={48} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-500 transition-colors">
                                        Vendre mes produits
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
                                        Créez votre boutique en ligne en quelques minutes et touchez des milliers de clients au Bénin.
                                    </p>
                                    <ul className="text-left space-y-3 mb-8 text-sm text-gray-600 dark:text-gray-400 mx-auto max-w-[260px]">
                                        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary-500" /> Boutique gratuite</li>
                                        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary-500" /> Gestion simplifiée</li>
                                        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary-500" /> Visibilité accrue</li>
                                    </ul>
                                </div>
                                <div className="w-full py-4 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white rounded-xl font-bold text-lg group-hover:bg-primary-500 group-hover:text-white transition-all flex items-center justify-center gap-2">
                                    Créer une Boutique <ArrowRight size={20} className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                </div>
                            </motion.button>
                        </div>

                        <div className="mt-16 text-gray-500 dark:text-gray-400">
                            Déjà inscris ? <Link href="/signin" className="text-primary-500 font-bold hover:underline">Se connecter</Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // Original Client Signup View with minimal polish
    return (
        <section className="py-28 relative overflow-hidden">
            <div className="wrapper">
                <div className="relative max-w-[600px] mx-auto">
                    {/* Back button */}
                    <button
                        onClick={() => setRole('choice')}
                        className="absolute -top-12 left-0 text-sm text-gray-500 hover:text-primary-500 flex items-center gap-1 transition font-medium"
                    >
                        ← Retour au choix du profil
                    </button>

                    <div className="contact-wrapper border p-10 md:p-14 relative z-30 bg-white dark:bg-dark-secondary dark:border-white/10 border-gray-100 rounded-3xl shadow-xl">
                        <div className="text-center mb-8">
                            <h3 className="text-gray-900 dark:text-white font-bold text-3xl mb-2">
                                Inscription Client
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400">
                                Créez votre compte pour acheter sur AHIZAN
                            </p>
                        </div>

                        <SignupForm />

                        <div className="mt-6 text-center">
                            <p className="text-gray-600 dark:text-gray-400 font-normal text-sm">
                                Déjà un compte ?{' '}
                                <Link
                                    href="/signin"
                                    className="text-sm font-semibold text-primary-500 hover:underline"
                                >
                                    Se connecter
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
