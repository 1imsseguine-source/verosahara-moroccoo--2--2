
import React from 'react';
import { Page, NavigationProps } from '../types';

interface ArticleCardProps extends NavigationProps {
  page: Page;
  image: string;
  title: string;
  excerpt: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ navigate, page, image, title, excerpt }) => {
  
  const handleNavClick = (page: Page) => {
    window.location.hash = page;
  };
    
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-[#BF5B04] mb-2">{title}</h3>
        <p className="text-gray-600 flex-grow">{excerpt}</p>
        <button
          onClick={() => handleNavClick(page)}
          className="mt-4 text-right font-semibold text-[#D97706] hover:text-[#4D2D0C] self-end"
        >
          Leer Más &rarr;
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;
