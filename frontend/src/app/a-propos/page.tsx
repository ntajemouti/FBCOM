import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'À Propos — FBCOM',
  description: 'Présentation générale, histoire et valeurs de FBCOM SARL AU.',
};

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        
        <div className="mb-12">
          <div className="section-bullet mb-3">introduction</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            PRÉSENTATION GÉNÉRALE
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Acteur dynamique et innovant dans les domaines de l’événementiel, de la communication et de la production.
          </p>
        </div>

        <div className="bg-gray-50 rounded-3xl p-8 sm:p-12 border border-gray-200 mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">FBCOM, c’est quoi ?</h2>
          <p className="text-gray-600 text-base leading-relaxed">
            <strong className="text-gray-900">FBCOM Sarl AU</strong> est une entreprise spécialisée dans la communication, 
            l’événementiel et la production audiovisuelle. Son activité repose sur la conception et la réalisation de projets 
            destinés à valoriser l’image, les événements, les marques et les organisations.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Depuis notre création, nous nous sommes engagés à transformer les idées en réalités marquantes, en fournissant 
            des services de haute qualité qui dépassent les attentes de nos clients. Qu’il s’agisse d’un congrès international, 
            d’une campagne de sensibilisation nationale ou d’un film corporate cinématique, nous mettons notre expertise 
            technique et créative au service de votre message.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Notre Vision</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Être le partenaire créatif de référence pour valoriser le patrimoine, l’innovation et l’image des institutions 
              et entreprises au Maroc et à l’international.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Nos Engagements</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Excellence cinématique, respect strict des plannings, transparence commerciale et créativité sans limites.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link href="/devis" className="btn-framek-primary">
            <span>Démarrer un projet avec FBCOM</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
