import { Input } from '@/components/ui/inputs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/inputs/textarea';
import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Contactez-nous - AHIZAN',
  description: 'Une question ? Besoin d\'aide ? Contactez l\'équipe AHIZAN.',
};

export default function ContactPage() {
  return (
    <section className="pt-24 pb-20 relative overflow-hidden">
      <div className="wrapper relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Contactez-nous
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Notre équipe est là pour répondre à toutes vos questions. Que vous soyez vendeur ou acheteur, n'hésitez pas.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-center">
          {/* Contact Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-white/10">
              <Image
                src="/images/generated/contact-support.jpg"
                alt="Service Client AHIZAN"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <p className="text-white font-medium">Une équipe à votre écoute 7j/7</p>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-white/10">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Nos Coordonnées</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block font-medium text-gray-900 dark:text-white mb-1">Adresse</span>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      Cotonou, Bénin<br />
                      Quartier Haie Vive, Rue 123
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block font-medium text-gray-900 dark:text-white mb-1">Email</span>
                    <a href="mailto:contact@ahizan.com" className="text-gray-500 dark:text-gray-400 text-sm hover:text-primary-500">
                      contact@ahizan.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block font-medium text-gray-900 dark:text-white mb-1">Téléphone</span>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      +229 XX XX XX XX
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-gray-200 dark:bg-white/5 rounded-2xl overflow-hidden relative">
              {/* Replace with real map iframe later */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-gray-800">
                <span className="flex flex-col items-center gap-2">
                  <MapPin size={32} />
                  <span className="text-sm font-medium">Carte de localisation</span>
                </span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-dark-primary border border-gray-100 dark:border-white/10 rounded-2xl p-8 md:p-10 shadow-lg shadow-gray-100/50 dark:shadow-none">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Envoyez-nous un message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prénom</Label>
                    <Input id="firstName" type="text" placeholder="Votre prénom" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom</Label>
                    <Input id="lastName" type="text" placeholder="Votre nom" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="votre@email.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Sujet</Label>
                  <Input id="subject" type="text" placeholder="Comment pouvons-nous aider ?" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" rows={5} placeholder="Écrivez votre message ici..." />
                </div>

                <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold h-12 rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
