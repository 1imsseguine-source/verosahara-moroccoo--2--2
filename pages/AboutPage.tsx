
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-6">Sobre Vero Sahara Morocco</h1>
          <p className="text-lg text-center text-gray-600 mb-12">
            Somos más que una agencia de viajes; somos tus apasionados guías en el corazón de Marruecos.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-2xl">
                <img src="https://picsum.photos/600/700?random=9" alt="Equipo de Vero Sahara Morocco" className="w-full h-full object-cover"/>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#BF5B04] mb-4">Nuestra Misión</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Nuestra misión es simple: compartir la auténtica belleza y hospitalidad de Marruecos contigo. Creemos que viajar es más que visitar lugares; es conectar con culturas, crear recuerdos y transformar perspectivas. Cada tour que diseñamos, desde un <a href="https://verosaharamorocco.com/morocco-day-tours/" className="text-[#D97706] font-semibold">tour de un día por Marruecos</a> hasta una expedición completa, está impregnado de nuestro amor por esta tierra.
              </p>
              <h2 className="text-3xl font-bold text-[#BF5B04] mb-4">¿Por Qué Viajar Con Nosotros?</h2>
              <ul className="list-disc list-inside space-y-3 text-gray-700">
                <li><span className="font-semibold">Expertos Locales:</span> Nacimos y crecimos aquí. Conocemos cada rincón, cada secreto y cada historia.</li>
                <li><span className="font-semibold">Experiencias Auténticas:</span> Te llevamos más allá de lo turístico para que vivas Marruecos como un local.</li>
                <li><span className="font-semibold">Comodidad y Seguridad:</span> Viaja con total tranquilidad en nuestros modernos vehículos y con guías profesionales.</li>
                <li><span className="font-semibold">Flexibilidad Total:</span> Adaptamos nuestros itinerarios a tus sueños y a tu ritmo. Tu aventura, a tu manera.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
