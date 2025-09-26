import React from 'react';
import { ShoppingCart, Star, MessageCircle } from 'lucide-react';

const Catalog: React.FC = () => {
  // 🎯 EDITE AQUI: Adicione, remova ou modifique chopps
  const chopps = [
    {
      id: 1,
      name: "Heineken",              // ← Nome do chopp
      price: "R$ 12,00/L",           // ← Preço
      image: "/chop-heineken.jpg",
      description: "Premium holandesa, sabor suave e refrescante", // ← Descrição
      popular: true                  // ← true = badge "Popular"
    },
    {
      id: 2,
      name: "Brahma",
      price: "R$ 8,00/L",
      image: "/brahma 400x300.jpeg",
      description: "Clássica brasileira, ideal para grandes eventos",
      popular: false
    },
    {
      id: 3,
      name: "Belco",
      price: "R$ 15,00/L",
      image: "/chopp-belco.png",
      description: "Belga premium com sabor encorpado",
      popular: true
    },
    {
      id: 4,
      name: "Gouda",
      price: "R$ 9,00/L",
      image: "/gouda-400x300.png",
      description: "Alemã autêntica com tradição secular",
      popular: false
    },
    {
      id: 5,
      name: "Brasser",
      price: "R$ 7,00/L",
      image: "/brasser.png",
      description: "Nacional refrescante para todos os gostos",
      popular: false
    },
    {
      id: 6,
      name: "Vinho Artesanal",
      price: "R$ 25,00/L",
      image: "/chopp_de_vinho.png",
      description: "Seleção especial de vinhos premium",
      popular: true
    }
  ];

  const whatsappOrderLink = (choppName: string) => {
    return `https://wa.me/5521990987536?text=Olá! Quero o ${choppName} da LM CHOPP para meu evento. Podem me dar mais informações?`;
  };

  return (
    <section id="catalog" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-yellow-400">Catálogo</span> Premium
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Seleção especial de chopps e bebidas para tornar seu evento inesquecível. 
            Qualidade premium com preços justos.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {chopps.map((chopp) => (
            <div 
              key={chopp.id}
              className="group relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300 transform hover:-translate-y-2"
            >
              {chopp.popular && (
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                  <Star size={14} fill="currentColor" />
                  <span>Popular</span>
                </div>
              )}

              <div className="relative overflow-hidden">
                <img 
                  src={chopp.image}
                  alt={chopp.name}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent group-hover:from-black/30 transition-all duration-300"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{chopp.name}</h3>
                <p className="text-gray-400 mb-4 text-sm">{chopp.description}</p>
                
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-bold text-yellow-400">{chopp.price}</span>
                  <div className="flex items-center space-x-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>

                <a
                  href={whatsappOrderLink(chopp.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-full font-bold hover:from-green-400 hover:to-green-500 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                >
                  <MessageCircle size={20} />
                  <span>Quero esse Chopp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-300 mb-6">
            Não encontrou o que procura? Entre em contato!
          </p>
          <a 
            href="https://wa.me/5521990987536?text=Olá! Gostaria de ver outras opções de chopp da LM CHOPP"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-8 py-4 rounded-full font-bold hover:from-yellow-300 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            <MessageCircle size={20} />
            <span>Solicitar Catálogo Completo</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Catalog;