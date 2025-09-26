import React from 'react';
import { CheckCircle, Truck, Clock, Shield, MessageCircle } from 'lucide-react';

const Rental: React.FC = () => {
  const steps = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Escolha & Reserve",
      description: "Selecione o chopp e a chopeira ideal. Reserve pelo WhatsApp de forma rápida e fácil.",
      color: "from-green-400 to-green-600"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Agendamento",
      description: "Definimos o horário de entrega e retirada conforme sua necessidade.",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Entrega em Casa",
      description: "Levamos tudo limpo, gelado e pronto para usar no dia do seu evento.",
      color: "from-yellow-400 to-yellow-600"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Diversão Garantida",
      description: "Aproveite sua festa! Cuidamos de tudo para que você se divirta sem preocupações.",
      color: "from-purple-400 to-purple-600"
    }
  ];

  const benefits = [
    { icon: <Truck size={24} />, text: "Entrega e Retirada Grátis" },
    { icon: <Clock size={24} />, text: "Chopeira Sempre Limpa" },
    { icon: <Shield size={24} />, text: "Chopp Gelado Garantido" },
    { icon: <CheckCircle size={24} />, text: "Suporte Durante o Evento" }
  ];

  const whatsappLink = "https://wa.me/5521990987536?text=Olá! Gostaria de alugar uma chopeira da LM CHOPP. Podem me ajudar?";

  return (
    <section id="rental" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Como <span className="text-yellow-400">Funciona</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Processo simples e rápido para ter chopp gelado na sua festa. 
            Do pedido à sua porta, cuidamos de tudo!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mt-6"></div>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${step.color} text-white mb-6 transform group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                {step.icon}
              </div>
              <div className="text-2xl font-bold text-yellow-400 mb-2">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Chopeira Images Section */}
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-2xl p-8 mb-16 backdrop-blur-sm">
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Nossas <span className="text-yellow-400">Chopeiras</span> Premium
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden rounded-xl">
              <img 
                src="/chopeira elétrica.png"
                alt="Chopeira LM CHOPP"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-white font-semibold">Chopeira Profissional</span>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl">
              <img 
                src="/chopp casamento.png"
                alt="Evento com chopp"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-white font-semibold">Evento Corporativo</span>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl">
              <img 
                src="/brinde.png"
                alt="Festa com chopeira"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-white font-semibold">Festa Particular</span>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-3 bg-gradient-to-r from-gray-800 to-gray-900 p-4 rounded-xl shadow-lg hover:shadow-yellow-400/20 transition-all duration-300">
              <div className="text-yellow-400">
                {benefit.icon}
              </div>
              <span className="text-white font-medium">{benefit.text}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-12 py-6 rounded-full font-bold text-xl hover:from-green-400 hover:to-green-500 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            <MessageCircle size={24} />
            <span>Alugar Agora pelo WhatsApp</span>
          </a>
          <p className="text-gray-400 mt-4">
            Resposta rápida • Orçamento gratuito • Atendimento personalizado
          </p>
        </div>
      </div>
    </section>
  );
};

export default Rental;