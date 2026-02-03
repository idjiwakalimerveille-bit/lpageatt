import { getCurrentYear } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900 border-t border-gray-800">
      <div className="relative z-10 py-10 lg:py-12">
        <div className="container px-5 mx-auto sm:px-7">
          <div className="grid gap-y-8 gap-x-6 lg:grid-cols-12">
            <div className="lg:col-span-4 xl:col-span-5">
              <Link href="/" className="block mb-6">
                <Image
                  src="/images/logo-white.svg"
                  alt="logo"
                  width={128}
                  height={32}
                />
              </Link>
              <p className="block text-sm text-gray-400 mb-6 max-w-sm">
                AHIZAN est la première marketplace 100% béninoise conçue pour digitaliser le commerce local. Simple, gratuit et accessible à tous.
              </p>
              <div className="text-gray-400 text-sm mb-6 space-y-1">
                <p>Contact: +229 00 00 00 00</p>
                <p>Email: contact@ahizan.com</p>
              </div>
            </div>

            <div className="lg:col-span-3 xl:col-span-3">
              <span className="block mb-6 text-sm font-semibold text-gray-200 uppercase tracking-wider">
                Liens Utiles
              </span>
              <nav className="flex flex-col space-y-3">
                <Link href="/rejoindre" className="text-sm font-normal text-gray-400 transition hover:text-white">
                  Devenir Vendeur
                </Link>
                <Link href="/" className="text-sm font-normal text-gray-400 transition hover:text-white">
                  Acheter un produit
                </Link>
                <Link href="/signin" className="text-sm font-normal text-gray-400 transition hover:text-white">
                  Se connecter
                </Link>
                <Link href="/about" className="text-sm font-normal text-gray-400 transition hover:text-white">
                  À Propos
                </Link>
                <Link href="/contact" className="text-sm font-normal text-gray-400 transition hover:text-white">
                  Contact
                </Link>
              </nav>
            </div>

            <div className="lg:col-span-5 xl:col-span-4">
              <span className="block mb-6 text-sm font-semibold text-gray-200 uppercase tracking-wider">
                Catégories Disponibles
              </span>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { name: "Alimentaire", image: "/images/generated/category-food.jpg" },
                  { name: "Mode", image: "/images/generated/category-fashion.jpg" },
                  { name: "Maison", image: "/images/generated/category-home.jpg" },
                  { name: "Beauté", image: "/images/generated/category-beauty.jpg" },
                  { name: "Tech", image: "/images/generated/category-tech.jpg" },
                  { name: "Épicerie", image: "/images/hero/hero-market.jpg" },
                  { name: "Artisanat", image: "/images/generated/category-artisanat.jpg" },
                  { name: "Services", image: "/images/generated/category-services.jpg" }
                ].map((cat, i) => (
                  <Link href="/rejoindre" key={i} className="group flex flex-col items-center justify-start gap-1">
                    <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-gray-700 group-hover:border-gray-500 transition shadow-sm">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="80px"
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 group-hover:text-white truncate w-full text-center">{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="container relative z-10 px-5 mx-auto sm:px-7">
          <div className="py-4 text-center">
            <p className="text-xs text-gray-500">
              &copy; {getCurrentYear()} AHIZAN. Fait avec ❤️ au Bénin.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
