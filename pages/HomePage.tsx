
import React from 'react';
import ArticleCard from '../components/ArticleCard';
import Sidebar from '../components/Sidebar';
import { Page, NavigationProps } from '../types';

const HomePage: React.FC<NavigationProps> = ({ navigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-cover bg-center h-96" style={{ backgroundImage: "url('https://picsum.photos/1600/600?random=1')" }}>
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center">
          <div className="text-center text-white p-4">
            <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">¡La Aventura de Tu Vida te Espera!</h1>
            <p className="text-xl max-w-2xl mx-auto">Descubre la magia de Marruecos con nosotros. Desde las bulliciosas medinas hasta la serena inmensidad del Sahara.</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row">
          {/* Articles Section */}
          <div className="w-full lg:w-2/3">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Desde Nuestro Blog</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <ArticleCard
                navigate={navigate}
                page={Page.Article1}
                image="https://picsum.photos/400/300?random=2"
                title="¡Una Semana Mágica! Descubre las Ciudades Imperiales de Marruecos"
                excerpt="Embárcate en un viaje de 7 días por las joyas históricas de Marruecos. Una experiencia inolvidable te espera en las Ciudades Imperiales."
              />
              <ArticleCard
                navigate={navigate}
                page={Page.Article2}
                image="https://picsum.photos/400/300?random=3"
                title="De Marrakech a Fez: ¡5 Días de Pura Aventura en el Desierto!"
                excerpt="Atraviesa las dunas doradas del Sahara en un emocionante tour de 5 días desde Marrakech. ¡Una aventura que despertará todos tus sentidos!"
              />
              <ArticleCard
                navigate={navigate}
                page={Page.Article3}
                image="https://picsum.photos/400/300?random=4"
                title="La Gran Odisea Marroquí: 13 Días desde Casablanca"
                excerpt="Descubre la diversidad de Marruecos en este completo tour de 13 días. Desde la costa atlántica hasta las profundidades del desierto."
              />
            </div>
             <div className="mt-12 p-6 bg-white rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-[#BF5B04] mb-3">Tu Puerta de Entrada a Marruecos</h3>
                <p className="text-gray-700 leading-relaxed">
                    En <a href="https://verosaharamorocco.com/" target="_blank" rel="noopener noreferrer" className="text-[#D97706] font-semibold hover:underline">Vero Sahara Morocco</a>, nos especializamos en crear experiencias de viaje auténticas e inolvidables. Ya sea que busques una emocionante <a href="https://verosaharamorocco.com/5-day-tour-marrakech-fes-via-sahara-desert/" target="_blank" rel="noopener noreferrer" className="text-[#D97706] font-semibold hover:underline">ruta de 5 días de Marrakech a Fez por el desierto del Sahara</a> o un magnífico <a href="https://verosaharamorocco.com/13-day-tour-to-casablanca-via-desert/" target="_blank" rel="noopener noreferrer" className="text-[#D97706] font-semibold hover:underline">tour de 13 días desde Casablanca</a>, tenemos la aventura perfecta para ti. Explora nuestras <a href="https://verosaharamorocco.com/morocco-day-tours/" target="_blank" rel="noopener noreferrer" className="text-[#D97706] font-semibold hover:underline">excursiones de un día por Marruecos</a> para escapadas más cortas.
                </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-1/3 mt-12 lg:mt-0">
             <Sidebar navigate={navigate} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
