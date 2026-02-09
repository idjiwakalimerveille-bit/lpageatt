import Image from "next/image";
import React from "react";

export default function TargetAudience() {
  return (
    <div className="wrapper">
      <div className="max-w-4xl relative z-30 mx-auto pt-14 pb-16 text-center">
        <h2 className="mb-6 font-bold text-gray-900 text-2xl dark:text-white/90 md:text-3xl">
          Qui peut vendre sur AHIZAN ?
        </h2>
        <p className="mb-10 text-gray-600 dark:text-white/50 text-lg">
          Que vous vendiez sur WhatsApp, Facebook, Instagram ou dans une boutique physique, AHIZAN est fait pour vous.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 max-w-6xl mx-auto px-4">
          {[
            { name: "Boutiques Physiques", img: "https://loremflickr.com/400/300/shop,store,african", desc: "Pour ceux qui ont déjà un local et veulent plus de clients." },
            { name: "Vendeurs en Ligne", img: "https://loremflickr.com/400/300/social,media,selling", desc: "Vendez plus facilement que sur WhatsApp ou Facebook." },
            { name: "Commerçants Indépendants", img: "https://loremflickr.com/400/300/market,seller,street", desc: "Développez votre activité sans frais fixes." },
            { name: "PME & Artisans", img: "https://loremflickr.com/400/300/craftsman,artisan,working", desc: "Valorisez votre savoir-faire localement." }
          ].map((profile) => (
            <div key={profile.name} className="group relative overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="h-40 overflow-hidden relative">
                <Image
                  src={profile.img}
                  alt={profile.name}
                  width={400}
                  height={300}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
              </div>
              <div className="p-5 relative">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{profile.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{profile.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
