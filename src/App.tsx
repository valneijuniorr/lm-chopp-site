import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Rental from './components/Rental';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    // Update page title
    document.title = 'LM CHOPP - Aluguel de Chopeiras e Venda de Chopp Premium';
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    metaDescription.setAttribute('content', 'LM CHOPP - Especialistas em aluguel de chopeiras e venda de chopp para festas e eventos. Entrega rápida, chopp sempre gelado e atendimento VIP. Rio de Janeiro e região.');
    document.head.appendChild(metaDescription);

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Catalog />
        <Rental />
        <Testimonials />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img 
                src="/437516329_794562035442452_1158897914993019119_n.jpg" 
                alt="LM CHOPP" 
                className="h-10 w-10 rounded-full"
              />
              <div>
                <span className="text-white text-lg font-bold">LM CHOPP</span>
                <p className="text-gray-400 text-sm">Oficial</p>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm mb-1">
                © 2025 LM CHOPP. Todos os direitos reservados.
              </p>
              <p className="text-gray-500 text-xs">
                Desenvolvido com ❤️ para transformar seus eventos
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;