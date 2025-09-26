import React from 'react';
import { MessageCircle, Instagram, MapPin, Clock, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  // 🎯 EDITE AQUI: Links de contato
  const whatsappLink = "https://wa.me/5521990987536?text=Olá! Gostaria de saber mais sobre os serviços da LM CHOPP";
  const instagramLink = "https://instagram.com/lmchoppofficial";

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/istockphoto-1248992999-612x612.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/90"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Pronto para <span className="text-yellow-400">turbinar</span>
            <br />
            sua festa?
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Faça seu pedido agora e transforme seu evento em uma experiência inesquecível!
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mt-6"></div>
        </div>

        {/* Main CTA Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-gray-800/80 to-gray-900/80 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-sm border border-yellow-400/20">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mb-6 animate-pulse">
                <MessageCircle className="w-12 h-12 text-black" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Entre em contato agora mesmo!
              </h3>
              <p className="text-gray-300 text-lg mb-8">
                Atendimento rápido e personalizado para seu evento
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-green-400 hover:to-green-500 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-3"
              >
                <MessageCircle size={24} />
                <span>(21) 99098-7536</span>
              </a>
              <a 
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-pink-400 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-3"
              >
                <Instagram size={24} />
                <span>@lmchoppofficial</span>
              </a>
            </div>

            <div className="text-center text-gray-400">
              <p className="mb-2">📱 Resposta em até 1 hora</p>
              <p className="mb-2">🚚 Entrega em toda a região</p>
              <p>🎉 Orçamento gratuito e sem compromisso</p>
            </div>
          </div>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-6 text-center hover:bg-gradient-to-b hover:from-gray-700 hover:to-gray-800 transition-all duration-300 group">
            <Phone className="w-8 h-8 text-yellow-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h4 className="text-white font-bold mb-2">Telefone</h4>
            <p className="text-gray-400">(21) 99098-7536</p>
          </div>
          
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-6 text-center hover:bg-gradient-to-b hover:from-gray-700 hover:to-gray-800 transition-all duration-300 group">
            <Clock className="w-8 h-8 text-yellow-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h4 className="text-white font-bold mb-2">Horário</h4>
            <p className="text-gray-400">Seg-Dom 8h às 22h</p>
          </div>

          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-6 text-center hover:bg-gradient-to-b hover:from-gray-700 hover:to-gray-800 transition-all duration-300 group">
            <MapPin className="w-8 h-8 text-yellow-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h4 className="text-white font-bold mb-2">Área de Entrega</h4>
            <p className="text-gray-400">Rio de Janeiro e região</p>
          </div>

          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-6 text-center hover:bg-gradient-to-b hover:from-gray-700 hover:to-gray-800 transition-all duration-300 group">
            <Mail className="w-8 h-8 text-yellow-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h4 className="text-white font-bold mb-2">Email</h4>
            <p className="text-gray-400">Disponível no WhatsApp</p>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <div className="mb-8">
            <img 
              src="/437516329_794562035442452_1158897914993019119_n.jpg" 
              alt="LM CHOPP Logo" 
              className="w-20 h-20 mx-auto rounded-full shadow-lg"
            />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">
            <span className="text-yellow-400">LM CHOPP</span> - Seu evento merece o melhor!
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Especialistas em aluguel de chopeiras e venda de chopp para festas e eventos. 
            Qualidade premium, atendimento VIP e entrega garantida.
          </p>
          
          <div className="flex items-center justify-center space-x-4 text-gray-500 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-yellow-400"></div>
            <div className="w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-yellow-400"></div>
          </div>

          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-12 py-6 rounded-full font-bold text-xl hover:from-yellow-300 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            <MessageCircle size={28} />
            <span>Transforme sua festa agora!</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;