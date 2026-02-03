import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'À Propos de AHIZAN',
    description: 'Découvrez la mission de AHIZAN, la première marketplace 100% béninoise.',
};

export default function AboutPage() {
    return (
        <section className="pt-24 pb-20 relative overflow-hidden">
            <div className="wrapper relative z-10">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                            Notre Mission
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Digitaliser le commerce local au Bénin, simplement et gratuitement.
                        </p>
                    </div>

                    {/* Content Block 1 */}
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                        <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-white/10">
                            <Image
                                src="/images/generated/about-market.jpg"
                                alt="Marché Béninois"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                Pourquoi AHIZAN ?
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                Le commerce au Bénin est vibrant, dynamique, mais manque souvent de visibilité en ligne. Beaucoup de vendeurs, artisans et PME n'ont pas les moyens ni les compétences techniques pour créer leur propre site web.
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                C'est là qu'intervient AHIZAN. Nous avons créé une plateforme centralisée où chaque vendeur peut avoir sa boutique en quelques clics, sans frais d'entrée.
                            </p>
                        </div>
                    </div>

                    {/* Content Block 2 */}
                    <div className="bg-gray-50 dark:bg-white/5 p-10 rounded-3xl border border-gray-100 dark:border-white/5 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                            Nos Valeurs
                        </h2>
                        <div className="grid sm:grid-cols-3 gap-8 text-left">
                            <div>
                                <h3 className="text-lg font-semibold text-primary-500 mb-2">Accessibilité</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Une plateforme simple, utilisable même sur mobile, pour que la technologie ne soit jamais un frein.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-primary-500 mb-2">Local</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Pensé par des béninois, pour des béninois. Nous comprenons les réalités de notre marché.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-primary-500 mb-2">Confiance</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Nous tiers de confiance pour sécuriser les transactions et rassurer les acheteurs.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
