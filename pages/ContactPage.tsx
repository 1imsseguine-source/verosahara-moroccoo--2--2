
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-800">¡Hablemos de Tu Próxima Aventura!</h1>
          <p className="text-lg text-gray-600 mt-4">
            ¿Tienes preguntas o estás listo para reservar el viaje de tus sueños? Nuestro equipo está aquí para ayudarte.
          </p>
        </div>

        <div className="mt-12 bg-white p-8 rounded-lg shadow-2xl flex flex-col md:flex-row gap-12">
          {/* Form */}
          <div className="w-full md:w-1/2">
            <form>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Nombre</label>
                <input type="text" id="name" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]" placeholder="Tu nombre completo" />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
                <input type="email" id="email" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]" placeholder="tu.email@ejemplo.com" />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Mensaje</label>
                <textarea id="message" rows={5} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]" placeholder="Cuéntanos sobre el viaje que imaginas..."></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-br from-[#D97706] to-[#BF5B04] text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity duration-300">
                Enviar Mensaje
              </button>
            </form>
          </div>
          {/* Info */}
          <div className="w-full md:w-1/2 text-gray-700">
            <h3 className="text-2xl font-bold text-[#BF5B04] mb-4">Información de Contacto</h3>
            <p className="mb-4">
              También puedes contactarnos directamente a través de estos canales. ¡Estamos deseando escucharte!
            </p>
            <div className="space-y-4">
              <p className="flex items-center">
                <svg className="w-6 h-6 mr-3 text-[#D97706]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <span>info@verosaharamorocco.com</span>
              </p>
              <p className="flex items-center">
                <svg className="w-6 h-6 mr-3 text-[#D97706]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span>+212 123 456 789 (WhatsApp)</span>
              </p>
               <p className="flex items-center">
                <svg className="w-6 h-6 mr-3 text-[#D97706]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>Marrakech, Marruecos</span>
              </p>
            </div>
             <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-xl font-bold text-[#BF5B04] mb-3">Visita Nuestro Sitio Principal</h3>
                <p>Para ver todos nuestros tours y opciones de reserva, visita nuestro sitio web completo.</p>
                <a href="https://verosaharamorocco.com/" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 font-bold text-[#D97706] hover:underline">
                  verosaharamorocco.com
                </a>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
