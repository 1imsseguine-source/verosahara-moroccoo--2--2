
import React from 'react';
import { Page, NavigationProps } from '../types';

interface SidebarProps extends NavigationProps {
  relatedArticles?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ navigate, relatedArticles = false }) => {
  const handleNavClick = (page: Page) => {
    window.location.hash = page;
  };
  
  return (
    <aside className="w-full lg:w-1/3 lg:pl-8">
      <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <h3 className="text-xl font-bold text-[#BF5B04] mb-4 border-b-2 border-[#FBBF24] pb-2">Nuestros Tours Destacados</h3>
        <ul className="space-y-3 text-gray-700">
          <li><a href="https://verosaharamorocco.com/7-day-trip-imperial-cities-morocco-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D97706] transition">Tour 7 Días Ciudades Imperiales</a></li>
          <li><a href="https://verosaharamorocco.com/5-day-tour-marrakech-fes-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D97706] transition">Tour 5 Días Marrakech a Fez</a></li>
          <li><a href="https://verosaharamorocco.com/13-day-tour-to-casablanca-via-desert/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D97706] transition">Tour 13 Días desde Casablanca</a></li>
          <li><a href="https://verosaharamorocco.com/morocco-day-tours/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D97706] transition">Excursiones de un Día</a></li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <h3 className="text-xl font-bold text-[#BF5B04] mb-4 border-b-2 border-[#FBBF24] pb-2">{relatedArticles ? 'Artículos Relacionados' : 'Artículos Populares'}</h3>
        <ul className="space-y-3">
          <li><a href={`#${Page.Article1}`} onClick={() => handleNavClick(Page.Article1)} className="font-semibold hover:text-[#D97706] transition">¡Una Semana Mágica en Marruecos!</a></li>
          <li><a href={`#${Page.Article2}`} onClick={() => handleNavClick(Page.Article2)} className="font-semibold hover:text-[#D97706] transition">Aventura de 5 Días en el Sahara</a></li>
          <li><a href={`#${Page.Article3}`} onClick={() => handleNavClick(Page.Article3)} className="font-semibold hover:text-[#D97706] transition">La Gran Odisea Marroquí de 13 Días</a></li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-[#D97706] to-[#BF5B04] p-6 rounded-lg shadow-lg text-white text-center">
        <h3 className="text-xl font-bold mb-2">¿Listo para la Aventura?</h3>
        <p className="mb-4">¡Descubre los tours actualizados cada semana!</p>
        <a href="https://verosaharamorocco.com/" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-[#BF5B04] font-bold py-2 px-4 rounded-full hover:bg-gray-200 transition transform hover:scale-105">Visita Vero Sahara Morocco</a>
      </div>
    </aside>
  );
};

export default Sidebar;
