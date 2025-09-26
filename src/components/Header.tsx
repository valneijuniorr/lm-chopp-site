import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const whatsappLink = "https://wa.me/5521990987536?text=Olá! Gostaria de saber mais sobre o aluguel de chopeiras da LM CHOPP";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img 
              src="/437516329_794562035442452_1158897914993019119_n.jpg" 
              alt="LM CHOPP" 
              className="h-12 w-12 rounded-full"
            />
            <span className="text-white text-xl font-bold">LM CHOPP</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('catalog')}
              className="text-white hover:text-yellow-400 transition-colors font-medium"
            >
              Catálogo de Chopp
            </button>
            <button 
              onClick={() => scrollToSection('rental')}
              className="text-white hover:text-yellow-400 transition-colors font-medium"
            >
              Como Alugar
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-white hover:text-yellow-400 transition-colors font-medium"
            >
              Contato
            </button>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
          </nav>

          {/* CTA Button Desktop */}
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-3 rounded-full font-bold hover:from-yellow-300 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Peça Seu Chopp Agora
          </a>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('catalog')}
              className="block text-white hover:text-yellow-400 transition-colors font-medium w-full text-left"
            >
              Catálogo de Chopp
            </button>
            <button 
              onClick={() => scrollToSection('rental')}
              className="block text-white hover:text-yellow-400 transition-colors font-medium w-full text-left"
            >
              Como Alugar
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block text-white hover:text-yellow-400 transition-colors font-medium w-full text-left"
            >
              Contato
            </button>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-3 rounded-full font-bold text-center hover:from-yellow-300 hover:to-yellow-500 transition-all duration-300"
            >
              Peça Seu Chopp Agora
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;