
import React from 'react';

const TourCard: React.FC<{ title: string; description: string; link: string; image: string }> = ({ title, description, link, image }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
        <img src={image} alt={title} className="w-full h-56 object-cover" />
        <div className="p-6">
            <h2 className="text-2xl font-bold text-[#BF5B04] mb-3">{title}</h2>
            <p className="text-gray-600 mb-4">{description}</p>
            <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#D97706] hover:text-[#4D2D0C]">
                Ver Detalles del Tour &rarr;
            </a>
        </div>
    </div>
);

const ToursPage: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-800">Nuestras Aventuras Inolvidables</h1>
                <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
                    Cada uno de nuestros tours está diseñado para sumergirte en la cultura, la historia y la belleza natural de Marruecos. ¡Elige tu próxima gran aventura!
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <TourCard 
                    title="Tour de 7 Días: Ciudades Imperiales"
                    description="Un viaje fascinante a través de la historia de Marruecos, explorando las majestuosas ciudades de Fez, Marrakech, Meknes y Rabat."
                    link="https://verosaharamorocco.com/7-day-trip-imperial-cities-morocco-via-sahara-desert/"
                    image="https://picsum.photos/400/300?random=5"
                />
                <TourCard 
                    title="Tour de 5 Días: Marrakech al Desierto"
                    description="La aventura definitiva en el Sahara. Cabalga en camello por las dunas de Erg Chebbi y duerme bajo un manto de estrellas."
                    link="https://verosaharamorocco.com/5-day-tour-marrakech-fes-via-sahara-desert/"
                    image="https://picsum.photos/400/300?random=6"
                />
                <TourCard 
                    title="Tour de 13 Días: La Gran Odisea"
                    description="El tour más completo. Desde la cosmopolita Casablanca hasta el corazón del desierto, pasando por montañas y antiguas kasbahs."
                    link="https://verosaharamorocco.com/13-day-tour-to-casablanca-via-desert/"
                    image="https://picsum.photos/400/300?random=7"
                />
                 <TourCard 
                    title="Excursiones de un Día"
                    description="¿Poco tiempo? ¡No hay problema! Descubre la magia de los alrededores de las grandes ciudades con nuestras excursiones de un día."
                    link="https://verosaharamorocco.com/morocco-day-tours/"
                    image="https://picsum.photos/400/300?random=8"
                />
            </div>
        </div>
    );
};

export default ToursPage;
