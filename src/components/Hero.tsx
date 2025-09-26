import React from 'react';
import { ArrowRight, Sparkles, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToCatalog = () => {
    const element = document.getElementById('catalog');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToRental = () => {
    const element = document.getElementById('rental');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappLink = "https://wa.me/5521990987536?text=Olá! Gostaria de saber mais sobre o aluguel de chopeiras da LM CHOPP";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/foto capa.jpg"
          alt="Chopp sendo servido"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-20 left-10 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-2 h-2 bg-white rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 left-20 w-4 h-4 bg-yellow-400/50 rounded-full animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {/* 🎯 EDITE AQUI: Título principal */}
            <span className="text-yellow-400">LM CHOPP</span>
            <br />
            <span className="text-3xl md:text-4xl lg:text-5xl">
              Seu evento merece chopp
            </span>
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              gelado e de qualidade!
            </span>
          </h1>
        </div>

        {/* 🎯 EDITE AQUI: Subtítulo */}
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
          Catálogo completo de chopps especiais com entrega rápida. 
          <br className="hidden md:block" />
          Transforme sua festa em um evento inesquecível!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={scrollToCatalog}
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-8 py-4 rounded-full font-bold text-lg hover:from-yellow-300 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center space-x-2"
          >
            <span>Ver Catálogo</span>
            <ArrowRight size={20} />
          </button>
          <button 
            onClick={scrollToRental}
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Alugar Chopeira
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-white/80">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm md:text-base">Entrega Rápida</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm md:text-base">Chopp Sempre Gelado</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-sm md:text-base">Atendimento VIP</span>
          </div>
        </div>

        {/* Quick Contact */}
        <div className="mt-8">
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-green-400 hover:text-green-300 transition-colors"
          >
            <Phone size={20} />
            <span className="text-lg font-semibold">(21) 99098-7536</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;