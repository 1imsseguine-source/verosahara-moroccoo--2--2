
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-[#4D2D0C] text-white mt-16">
            <div className="container mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <p className="text-center md:text-left mb-4 md:mb-0">
                        &copy; {currentYear} Vero Sahara Morocco – Todos los derechos reservados.
                    </p>
                    <div className="flex space-x-6">
                        <a href="#home" className="hover:text-[#FBBF24]">Inicio</a>
                        <a href="#tours" className="hover:text-[#FBBF24]">Tours</a>
                        <a href="https://verosaharamorocco.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FBBF24]">Sitio Principal</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
