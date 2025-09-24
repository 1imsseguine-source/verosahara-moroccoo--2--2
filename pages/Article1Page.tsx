
import React from 'react';
import Sidebar from '../components/Sidebar';
import { Page, NavigationProps } from '../types';

const Article1Page: React.FC<NavigationProps> = ({ navigate }) => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row">
        <main className="w-full lg:w-2/3 lg:pr-8">
          <article className="bg-white p-8 rounded-lg shadow-lg">
            <header className="mb-8 border-b pb-4">
              <h1 className="text-4xl font-extrabold text-gray-800 mb-3">¡Una Semana Mágica! Descubre las Ciudades Imperiales de Marruecos</h1>
              <div className="text-sm text-gray-500">
                <span>Publicado el 24 de Julio, 2024</span> | <span>Categoría: Viajes Culturales</span>
              </div>
            </header>
            
            <img src="https://picsum.photos/800/400?random=10" alt="Ciudades Imperiales de Marruecos" className="w-full rounded-lg mb-8" />
            
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              <p className="text-xl">
                ¿Alguna vez has soñado con viajar en el tiempo? Un <strong>viaje de una semana por Marruecos</strong>, explorando sus Ciudades Imperiales, es lo más parecido. Prepárate para una explosión de historia, cultura y belleza que te dejará sin palabras. ¡Esta es la aventura que estabas esperando!
              </p>
              
              <h2 className="text-2xl font-bold text-[#BF5B04] mt-8 mb-4">El Comienzo del Sueño: Marrakech, la Ciudad Roja</h2>
              <p>
                Tu viaje comienza en la vibrante Marrakech. Piérdete en el laberinto de la Medina, déjate maravillar por la Plaza Jemaa el-Fna al atardecer y descubre la tranquilidad de los Jardines de Majorelle. Cada rincón es una postal viviente, un festín para los sentidos.
              </p>
              
              <h2 className="text-2xl font-bold text-[#BF5B04] mt-8 mb-4">El Corazón Intelectual: Fez</h2>
              <p>
                Desde Marrakech, nos adentramos en Fez, el corazón espiritual e intelectual de Marruecos. Su medina, declarada Patrimonio de la Humanidad, es la más grande del mundo. Aquí, el tiempo parece haberse detenido entre sus curtidurías, madrazas y zocos ancestrales.
              </p>
              
              <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Consejos para tu Aventura de 7 Días</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Calzado Cómodo:</strong> ¡Vas a caminar mucho! Es la mejor forma de descubrir los secretos de las medinas.</li>
                <li><strong>Abre tu Mente y Paladar:</strong> Prueba el tajín, el cuscús y el té de menta. La gastronomía es una parte esencial del viaje.</li>
                <li><strong>Regatea con una Sonrisa:</strong> En los zocos, el regateo es un arte. ¡Disfrútalo como parte de la experiencia cultural!</li>
              </ul>
              
              <div className="mt-10 p-6 bg-amber-50 border-l-4 border-[#D97706] rounded-r-lg">
                <h3 className="text-xl font-bold text-[#BF5B04] mb-2">¡No Esperes Más!</h3>
                <p>
                  Este <a href="https://verosaharamorocco.com/7-day-trip-imperial-cities-morocco-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">viaje de 7 días por las ciudades imperiales</a> es más que unas vacaciones, es una inmersión total en un mundo mágico. Si buscas una experiencia cultural profunda, esta es tu oportunidad. También ofrecemos fantásticas <a href="https://verosaharamorocco.com/morocco-day-tours/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">excursiones de un día por Marruecos</a> si dispones de menos tiempo.
                </p>
                <a href="https://verosaharamorocco.com/7-day-trip-imperial-cities-morocco-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 bg-[#D97706] text-white font-bold py-2 px-5 rounded-lg hover:bg-[#BF5B04] transition-colors">Reserva Tu Aventura Ahora</a>
              </div>
            </div>
          </article>
        </main>
        
        <Sidebar navigate={navigate} relatedArticles={true} />
      </div>
    </div>
  );
};

export default Article1Page;
