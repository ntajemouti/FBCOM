import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { api } from '@/lib/api';
import { Check, ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Services — FBCOM Video Production & Événementiel',
  description: 'Gamme complète de services vidéo, communication et événementiel adaptés aux entreprises de toutes tailles.',
};

export default async function ServicesPage() {
  const services = await api.getServices();

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-16">
          <div className="section-bullet mb-3">what we do</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Nos Prestations & Expertises
          </h1>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl">
            Nous concevons et réalisons des solutions sur mesure qui valorisent votre image et maximisent vos conversions.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div 
                key={service.id} 
                className={`bg-gray-50 rounded-3xl p-8 sm:p-12 border border-gray-200 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-[#00ACC5] uppercase tracking-wider block mb-2">
                    Domaine 0{index + 1}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                      Prestations incluses :
                    </h4>
                    {service.deliverables?.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                        <Check className="w-4 h-4 text-[#00ACC5] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/devis"
                    className="btn-framek-primary"
                  >
                    <span>Demander un devis pour {service.title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden bg-black shadow-lg">
                  {service.cover_image && (
                    <Image
                      src={service.cover_image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
