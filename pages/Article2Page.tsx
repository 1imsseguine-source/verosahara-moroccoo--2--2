
import React from 'react';
import Sidebar from '../components/Sidebar';
import { Page, NavigationProps } from '../types';

const Article2Page: React.FC<NavigationProps> = ({ navigate }) => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row">
        <main className="w-full lg:w-2/3 lg:pr-8">
          <article className="bg-white p-8 rounded-lg shadow-lg">
            <header className="mb-8 border-b pb-4">
              <h1 className="text-4xl font-extrabold text-gray-800 mb-3">De Marrakech a Fez: ¡5 Días de Pura Aventura en el Desierto del Sahara!</h1>
              <div className="text-sm text-gray-500">
                <span>Publicado el 20 de Julio, 2024</span> | <span>Categoría: Aventura y Desierto</span>
              </div>
            </header>
            
            <img src="https://picsum.photos/800/400?random=11" alt="Desierto del Sahara" className="w-full rounded-lg mb-8" />
            
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              <p className="text-xl">
                Imagina el sol dorado cayendo sobre un mar de dunas infinitas, el silencio absoluto solo roto por el suave paso de los camellos. Esto no es una película, es la realidad de un <strong>tour de 5 días de Marrakech a Fez</strong>, una de las experiencias más transformadoras que puedes vivir.
              </p>
              
              <h2 className="text-2xl font-bold text-[#BF5B04] mt-8 mb-4">Cruzando el Atlas: Un Espectáculo de la Naturaleza</h2>
              <p>
                El viaje comienza atravesando las majestuosas montañas del Alto Atlas por el paso de Tizi n'Tichka. Los paisajes cambian drásticamente, desde valles verdes hasta cañones áridos. Hacemos una parada en la famosa Kasbah de Ait Ben Haddou, un escenario de película que te transportará a otra época.
              </p>
              
              <h2 className="text-2xl font-bold text-[#BF5B04] mt-8 mb-4">La Magia del Desierto: Erg Chebbi</h2>
              <p>
                El punto culminante es, sin duda, la llegada a las dunas de Erg Chebbi. Aquí, cambiarás el coche por un dromedario y te adentrarás en el corazón del Sahara para pasar una noche inolvidable en un campamento bereber. La cena bajo las estrellas y la música tradicional crearán un recuerdo imborrable. Este es el alma de los <strong>tours de 5 días desde Marrakech</strong>.
              </p>
              
              <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Estrategias para Disfrutar del Desierto al Máximo</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Vístete en Capas:</strong> Las temperaturas en el desierto varían enormemente. Lleva ropa ligera para el día y algo de abrigo para la noche.</li>
                <li><strong>Protección Solar es Clave:</strong> No olvides gafas de sol, sombrero y un buen protector solar.</li>
                <li><strong>Desconecta para Conectar:</strong> La cobertura móvil es limitada. Aprovéchalo para desconectar del mundo y conectar contigo mismo y con la naturaleza.</li>
              </ul>
              
              <div className="mt-10 p-6 bg-amber-50 border-l-4 border-[#D97706] rounded-r-lg">
                <h3 className="text-xl font-bold text-[#BF5B04] mb-2">¿Sientes la Llamada del Desierto?</h3>
                <p>
                  Si buscas aventura, paisajes espectaculares y una conexión profunda, el <a href="https://verosaharamorocco.com/5-day-tour-marrakech-fes-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">tour de 5 días de Marrakech a Fez por el desierto del Sahara</a> está hecho para ti. Es una de nuestras experiencias más solicitadas y una aventura que te cambiará la vida.
                </p>
                <a href="https://verosaharamorocco.com/5-day-tour-marrakech-fes-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 bg-[#D97706] text-white font-bold py-2 px-5 rounded-lg hover:bg-[#BF5B04] transition-colors">¡Quiero Vivir la Aventura!</a>
              </div>
            </div>
          </article>
        </main>
        
        <Sidebar navigate={navigate} relatedArticles={true} />
      </div>
    </div>
  );
};

export default Article2Page;
