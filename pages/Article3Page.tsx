
import React from 'react';
import Sidebar from '../components/Sidebar';
import { Page, NavigationProps } from '../types';

const Article3Page: React.FC<NavigationProps> = ({ navigate }) => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row">
        <main className="w-full lg:w-2/3 lg:pr-8">
          <article className="bg-white p-8 rounded-lg shadow-lg">
            <header className="mb-8 border-b pb-4">
              <h1 className="text-4xl font-extrabold text-gray-800 mb-3">La Gran Odisea Marroquí: 13 Días desde Casablanca Hacia el Corazón del Desierto</h1>
              <div className="text-sm text-gray-500">
                <span>Publicado el 15 de Julio, 2024</span> | <span>Categoría: Grandes Viajes</span>
              </div>
            </header>
            
            <img src="https://picsum.photos/800/400?random=12" alt="Viaje por Marruecos" className="w-full rounded-lg mb-8" />
            
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              <p className="text-xl">
                Para aquellos que no quieren perderse nada, para los viajeros insaciables que buscan la inmersión total: el <strong>tour de 13 días por Marruecos desde Casablanca</strong> es la odisea definitiva. Un viaje épico que te lleva desde la costa atlántica hasta las dunas del Sahara, pasando por ciudades imperiales y montañas imponentes.
              </p>
              
              <h2 className="text-2xl font-bold text-[#BF5B04] mt-8 mb-4">Un Mosaico de Experiencias</h2>
              <p>
                Este no es un simple tour, es un mosaico de todo lo que Marruecos puede ofrecer. Comenzando en la moderna Casablanca y la capital Rabat, te sumergirás en la historia en las medinas de Fez y Marrakech, sentirás la adrenalina en el desierto del Sahara y te maravillarás con la belleza de las gargantas del Todra y del Dades.
              </p>
              
              <h2 className="text-2xl font-bold text-[#BF5B04] mt-8 mb-4">Más Allá de lo Conocido</h2>
              <p>
                Lo que hace especial a un <strong>tour de 13 días por Marruecos</strong> es el tiempo para explorar más allá. Conocerás pueblos bereberes auténticos, compartirás un té con una familia local y descubrirás paisajes que la mayoría de los turistas nunca llegan a ver. Es un viaje en profundidad, una conexión real con el país y su gente.
              </p>
              
              <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Claves para un Viaje de 13 Días Exitoso</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Haz la Maleta de Forma Inteligente:</strong> Necesitarás ropa para diferentes climas, desde el calor del desierto hasta el frescor de las montañas.</li>
                <li><strong>Mantén un Ritmo Sostenible:</strong> Es un viaje largo. Descansa bien, hidrátate y déjate llevar por el ritmo marroquí.</li>
                <li><strong>Lleva un Diario de Viaje:</strong> Con tantas experiencias, querrás recordar cada detalle. ¡Anota tus impresiones!</li>
              </ul>
              
              <div className="mt-10 p-6 bg-amber-50 border-l-4 border-[#D97706] rounded-r-lg">
                <h3 className="text-xl font-bold text-[#BF5B04] mb-2">¿Estás Preparado para el Viaje de tu Vida?</h3>
                <p>
                  Si realmente quieres conocer Marruecos en toda su diversidad y esplendor, el <a href="https://verosaharamorocco.com/13-day-tour-to-casablanca-via-desert/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">tour de 13 días desde Casablanca</a> es tu aventura. Es la experiencia más completa que ofrecemos, una que te marcará para siempre.
                </p>
                <a href="https://verosaharamorocco.com/13-day-tour-to-casablanca-via-desert/" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 bg-[#D97706] text-white font-bold py-2 px-5 rounded-lg hover:bg-[#BF5B04] transition-colors">Descubre la Gran Odisea</a>
              </div>
            </div>
          </article>
        </main>
        
        <Sidebar navigate={navigate} relatedArticles={true} />
      </div>
    </div>
  );
};

export default Article3Page;
