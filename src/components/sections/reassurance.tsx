import { ShieldCheck, Wallet, Lock, TrendingUp, Handshake } from 'lucide-react';

export default function Reassurance() {
    const points = [
        {
            icon: <Wallet className="text-primary-500" size={32} />,
            title: "100% Gratuit à l'inscription",
            desc: "Créez votre boutique et ajoutez vos produits sans payer un seul franc. Aucun frais cachés."
        },
        {
            icon: <Handshake className="text-primary-500" size={32} />,
            title: "Commission au succès",
            desc: "Vous ne payez une commission que si vous vendez. Si vous ne vendez pas, vous ne payez rien."
        },
        {
            icon: <Lock className="text-primary-500" size={32} />,
            title: "Zéro Risque & Sécurisé",
            desc: "Vos données sont protégées. Testez la plateforme sans engagement et sans risque financier."
        },
        {
            icon: <TrendingUp className="text-primary-500" size={32} />,
            title: "Phase de Lancement",
            desc: "Profitez d'une visibilité accrue en rejoignant AHIZAN dès maintenant au début de l'aventure."
        }
    ];

    return (
        <section className="py-20 bg-white dark:bg-dark-secondary border-t border-gray-100 dark:border-white/5">
            <div className="container px-4 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">Confiance & Transparence</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-6">
                        Pourquoi vendre sur AHIZAN ?
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                        Nous avons levé tous les freins pour vous permettre de vous lancer sereinement.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {points.map((point, idx) => (
                        <div key={idx} className="bg-gray-50 dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-white/5 hover:-translate-y-1 transition-transform duration-300">
                            <div className="mb-6 bg-white dark:bg-white/10 w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
                                {point.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{point.title}</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                                {point.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
