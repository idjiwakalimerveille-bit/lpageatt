import React from "react";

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

export default function Categories() {
    return (
        <section className="py-20 bg-gray-50 dark:bg-white/5">
            <div className="wrapper text-center">
                <h2 className="mb-4 font-bold text-gray-900 text-3xl dark:text-white/90">
                    Catégories Disponibles
                </h2>
                <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
                    Tout ce que vous pouvez vendre et acheter sur AHIZAN.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto px-4">
                    {[
                        { name: "Produits alimentaires", color: "bg-orange-100 text-orange-600" },
                        { name: "Épicerie", color: "bg-green-100 text-green-600" },
                        { name: "Électroménager", color: "bg-blue-100 text-blue-600" },
                        { name: "Mode & accessoires", color: "bg-pink-100 text-pink-600" },
                        { name: "Maison & déco", color: "bg-purple-100 text-purple-600" },
                        { name: "Beauté & cosmétique", color: "bg-rose-100 text-rose-600" },
                        { name: "High-tech", color: "bg-indigo-100 text-indigo-600" },
                        { name: "Autres", color: "bg-gray-100 text-gray-600" }
                    ].map((cat) => (
                        <div
                            key={cat.name}
                            className="group p-6 bg-white dark:bg-dark-secondary rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg transition-all cursor-default flex flex-col items-center gap-3 hover:-translate-y-1"
                        >
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${cat.color} dark:bg-white/10 dark:text-white mb-2`}>
                                {/* Placeholder Icon - could be replaced with real icons later */}
                                <span className="text-xl font-bold">{cat.name.charAt(0)}</span>
                            </div>
                            <span className="font-semibold text-gray-800 dark:text-gray-200 text-sm md:text-base">{cat.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
