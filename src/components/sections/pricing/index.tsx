'use client';

import { Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PricingSection() {
  return (
    <section className="py-20 md:py-28 bg-white dark:bg-[#0d213c] overflow-hidden" id="pricing">
      <div className="wrapper">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <h2 className="mb-6 font-bold text-gray-900 text-3xl md:text-5xl dark:text-white">
              <span className="text-primary-500">0 FCFA</span> pour commencer.
              <br />
              Vraiment.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              AHIZAN est conçu pour vous aider à grandir, pas pour vous facturer avant même que vous n'ayez vendu. Notre modèle est basé sur votre réussite.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Création de boutique gratuite",
                "Ajout illimité de produits",
                "Support technique inclus",
                "Commission prélevée uniquement sur les ventes"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 dark:text-gray-200 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/rejoindre"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary-500 text-white font-semibold hover:bg-primary-600 transition shadow-lg hover:shadow-primary-500/25"
            >
              Créer ma boutique gratuitement
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500/20 to-purple-500/20 rounded-[30px] blur-2xl dark:opacity-30"></div>
            <div className="relative bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-[20px] p-8 md:p-12 text-center">
              <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider mb-6">
                Modèle Gagnant-Gagnant
              </span>

              <div className="mb-2 text-gray-500 dark:text-gray-400 font-medium">Frais d'inscription</div>
              <div className="text-6xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">
                0
                <span className="text-2xl md:text-3xl text-gray-500 font-normal ml-2">FCFA</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                Pas de carte bancaire requise. Pas d'abonnement caché.
              </p>

              <div className="relative h-48 w-full rounded-xl overflow-hidden mb-6">
                <Image
                  src="https://loremflickr.com/500/300/african,handshake,business"
                  alt="Partenariat"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white text-sm font-medium">
                  Nous gagnons de l'argent seulement quand VOUS en gagnez.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
