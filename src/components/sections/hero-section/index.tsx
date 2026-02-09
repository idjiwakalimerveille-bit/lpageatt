import Image from 'next/image';
import Link from 'next/link';
import HeroLogos from '../hero-logos';
import { Subheading } from './subheading';

export default function HeroSection() {
  return (
    <section className="pt-16 relative overflow-hidden dark:bg-[#0d213c]">
      <div className="max-w-[120rem] mx-auto relative">
        <div className="wrapper">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center pb-16">
              <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-green-100 text-green-700 hover:bg-green-100/80 mb-6">
                100% GRATUIT
              </div>

              <h1 className="text-gray-900 mx-auto font-bold mb-4 text-4xl sm:text-[50px] dark:text-white/90 sm:leading-[64px] max-w-[800px]">
                AHIZAN – Le marché béninois gratuit en ligne
              </h1>
              <p className="max-w-[600px] text-center mx-auto dark:text-gray-300 text-gray-600 text-lg leading-relaxed">
                Vendez vos produits partout au Bénin, en toute confiance, sans aucun frais.
              </p>

              <div className="mt-9 flex sm:flex-row flex-col gap-3 relative z-30 items-center justify-center">
                <Link
                  href="/signup"
                  className="bg-primary-500 transition h-14 inline-flex items-center justify-center hover:bg-primary-600 px-8 py-3 rounded-full text-white text-base font-semibold shadow-lg shadow-primary-500/20"
                >
                  Acheter un produit
                </Link>
                <Link
                  href="/rejoindre"
                  className="bg-white dark:bg-transparent dark:text-white dark:border-white/20 border border-gray-200 transition h-14 inline-flex items-center justify-center hover:bg-gray-50 dark:hover:bg-white/10 px-8 py-3 rounded-full text-gray-700 text-base font-semibold"
                >
                  Rejoindre la liste d'attente
                </Link>
              </div>
              <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                Aucun frais – Commission uniquement après vente
              </p>
            </div>
          </div>
          {/* Removed IntroVideo and HeroImg for now to focus on simple clean landing, or we can keep the image container if needed. 
              The user mentioned "Illustration / icône". Keeping the container structure for potential future image but hiding for now or using placeholder.
          */}
          <div className="max-w-[1000px] mx-auto relative">
            <div className="p-3 sm:p-[18px] relative z-30 rounded-[32px] border border-white/30 dark:border-white/10 bg-white/20 overflow-hidden h-[400px] sm:h-[500px]">
              <Image
                src="/images/hero/hero-market.jpg"
                alt="Étalages de fruits et légumes frais - Marché Ahizan"
                className="w-full h-full object-cover"
                width={1000}
                height={600}
                priority
              />
            </div>
            {/* Gradient glow behind image */}
            <div className="absolute hidden lg:block z-10 -top-20 -translate-y-20 left-1/2 -translate-x-1/2">
              <svg
                width="1300"
                height="1001"
                viewBox="0 0 1300 1001"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.7" filter="url(#filter0_f_9279_7148)">
                  <circle cx="800" cy="500.03" r="300" fill="#d8263e" />
                </g>
                <g opacity="0.3" filter="url(#filter1_f_9279_7148)">
                  <circle cx="500" cy="500.03" r="300" fill="#0d213c" />
                </g>
                <defs>
                  <filter
                    id="filter0_f_9279_7148"
                    x="300"
                    y="0.029541"
                    width="1000"
                    height="1000"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="100"
                      result="effect1_foregroundBlur_9279_7148"
                    />
                  </filter>
                  <filter
                    id="filter1_f_9279_7148"
                    x="0"
                    y="0.029541"
                    width="1000"
                    height="1000"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="100"
                      result="effect1_foregroundBlur_9279_7148"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        {/* Floating shapes - keeping them for animation but maybe we should remove them if they don't fit "African market" vibe. 
             User asked to keep animations. I'll keep them. 
         */}
        <div className="max-[1100px]:hidden">
          <Image
            src="/images/hero/shape-left-1.svg"
            className="absolute top-14 left-16 floating-1"
            alt=""
            width={85}
            height={22}
          />
          <Image
            src="/images/hero/shape-left-2.svg"
            className="absolute left-[145px] top-[298px] floating-2 max-[1240px]:left-[80px]"
            alt=""
            width={90}
            height={22}
          />
          <Image
            src="/images/hero/shape-right-1.svg"
            className="absolute right-16 top-[108px] floating-3"
            alt=""
            width={88}
            height={22}
          />
          <Image
            src="/images/hero/shape-right-2.svg"
            className="absolute top-[316px] right-[200px] floating-4 max-[1240px]:right-[80px] max-[1350px]:right-[150px] max-[1500px]:right-[200px]"
            alt=""
            width={90}
            height={22}
          />
        </div>
      </div>
      <div className="hero-glow-bg pointer-events-none w-full h-167.5 absolute z-10 bottom-0"></div>
      <HeroLogos />
    </section >
  );
}
