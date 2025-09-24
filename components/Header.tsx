
import React from 'react';
import { Page } from '../types';

interface HeaderProps {
    navigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ navigate }) => {
    const navLinkClasses = "text-gray-700 hover:text-[#D97706] transition duration-300 ease-in-out font-semibold tracking-wider";

    const handleNavClick = (page: Page) => {
        window.location.hash = page;
    };

    return (
        <header className="bg-white/80 shadow-md backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="text-2xl font-bold text-[#BF5B04] cursor-pointer" onClick={() => handleNavClick(Page.Home)}>
                    Vero Sahara Morocco Blog
                </div>
                <nav className="hidden md:flex space-x-8">
                    <a href="#home" onClick={(e) => {e.preventDefault(); handleNavClick(Page.Home)}} className={navLinkClasses}>Inicio</a>
                    <a href="#tours" onClick={(e) => {e.preventDefault(); handleNavClick(Page.Tours)}} className={navLinkClasses}>Tours</a>
                    <a href="#about" onClick={(e) => {e.preventDefault(); handleNavClick(Page.About)}} className={navLinkClasses}>Sobre Nosotros</a>
                    <a href="#contact" onClick={(e) => {e.preventDefault(); handleNavClick(Page.Contact)}} className={navLinkClasses}>Contacto</a>
                </nav>
                <div className="md:hidden">
                  {/* Mobile menu button can be added here */}
                </div>
            </div>
        </header>
    );
};

export default Header;
