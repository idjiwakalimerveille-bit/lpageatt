"use client";

import { MinusIcon, PlusIcon } from "@/icons/icons";
import { useState } from "react";

// Define the FAQ item type
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FaqAccordion() {
  const [activeItem, setActiveItem] = useState<number | null>(1);

  // FAQ data
  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: "1. Inscription gratuite à la liste d’attente",
      answer:
        "Remplissez le formulaire ci-dessous pour rejoindre la liste d'attente. C'est gratuit et sans engagement. Vous serez prioritaire au lancement.",
    },
    {
      id: 2,
      question: '2. Contact et accompagnement par l’équipe AHIZAN',
      answer:
        'Une fois inscrit, notre équipe vous contactera pour valider votre profil et vous guider dans les premières étapes.',
    },
    {
      id: 3,
      question: "3. Création gratuite de la boutique",
      answer:
        "Nous vous aidons à configurer votre boutique en ligne. Logo, bannière, description : tout est fait pour vous mettre en valeur gratuitement.",
    },
    {
      id: 4,
      question: '4. Ajout gratuit des produits',
      answer:
        'Ajoutez vos produits facilement grâce à nos tutoriels simples. Vous pouvez mettre autant de produits que vous le souhaitez.',
    },
    {
      id: 5,
      question: "5. Vente sur toute la plateforme",
      answer:
        'Vos produits sont instantanément visibles par des milliers d\'acheteurs potentiels à travers tout le Bénin. Recevez des commandes directement.',
    },
    {
      id: 6,
      question: "6. Commission prélevée uniquement après vente",
      answer:
        'Vous ne payez rien avant de vendre. Une petite commission est déduite automatiquement à chaque vente réussie.',
    },
  ];

  const toggleItem = (itemId: number) => {
    setActiveItem(activeItem === itemId ? null : itemId);
  };

  return (
    <section id="faq" className="py-14 md:py-28 dark:bg-[#0d213c]">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-900 text-3xl dark:text-white/90 md:text-title-lg">
            Comment ça marche ?
          </h2>
          <p className="max-w-md mx-auto leading-6 text-gray-600 dark:text-gray-400">
            Démarrer sur AHIZAN est simple et rapide. Suivez ces étapes pour devenir vendeur.
          </p>
        </div>
        <div className="max-w-[600px] mx-auto">
          <div className="space-y-4">
            {faqItems.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isActive={activeItem === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ Item Component
function FAQItem({
  item,
  isActive,
  onToggle,
}: {
  item: FAQItem;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="pb-5 border-b border-gray-200 dark:border-gray-800">
      <button
        type="button"
        className="flex items-center justify-between w-full text-left"
        onClick={onToggle}
        aria-expanded={isActive}
      >
        <span className="text-lg font-medium text-gray-800 dark:text-white/90">
          {item.question}
        </span>
        <span className="flex-shrink-0 ml-6">
          {isActive ? <MinusIcon /> : <PlusIcon />}
        </span>
      </button>
      {isActive && (
        <div className="mt-5">
          <p className="text-base leading-7 text-gray-500 dark:text-gray-400">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}
