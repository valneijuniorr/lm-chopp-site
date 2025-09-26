import React from 'react';
import { Star, Quote, Calendar, Users, MessageCircle } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Carlos Silva",
      event: "Casamento",
      rating: 5,
      text: "LM CHOPP salvou meu casamento! Chopp gelado e serviço impecável. Todos os convidados elogiaram!",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Marina Santos",
      event: "Festa de 15 Anos",
      rating: 5,
      text: "Excelente! A chopeira chegou limpa, o chopp estava perfeito e o atendimento foi nota 10!",
      image: "https://images.pexels.com/photos/3094230/pexels-photo-3094230.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Ricardo Oliveira",
      event: "Evento Corporativo",
      rating: 5,
      text: "Profissionalismo total! Entrega pontual e chopp de qualidade. Recomendo para todos!",
      image: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face"
    }
  ];

  const stats = [
    { icon: <Calendar size={32} />, number: "500+", label: "Eventos Realizados" },
    { icon: <Users size={32} />, number: "98%", label: "Clientes Satisfeitos" },
    { icon: <MessageCircle size={32} />, number: "24h", label: "Atendimento Rápido" },
    { icon: <Star size={32} />, number: "5.0", label: "Avaliação Média" }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full text-black mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Clientes <span className="text-yellow-400">Satisfeitos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Mais de 500 eventos realizados com sucesso. Veja o que nossos clientes falam sobre a LM CHOPP.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl hover:shadow-yellow-400/20 transition-all duration-300 relative group"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-yellow-400/30" />
              
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-yellow-400 text-sm">{testimonial.event}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-2xl p-8 backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Por que escolher a <span className="text-yellow-400">LM CHOPP</span>?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-bold mb-2">Entrega Rápida</h4>
              <p className="text-gray-400">Entregamos na data e horário combinado, sem atrasos</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white font-bold mb-2">Chopp Sempre Gelado</h4>
              <p className="text-gray-400">Sistema de refrigeração profissional garantido</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-white font-bold mb-2">Atendimento VIP</h4>
              <p className="text-gray-400">Suporte personalizado antes, durante e após o evento</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;