import React from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Brain, BarChart3, Zap, Star, ArrowRight, Check } from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "IA Inteligente",
      description: "Sugestões personalizadas para otimizar suas tarefas e aumentar produtividade"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics Avançados",
      description: "Relatórios detalhados sobre seu desempenho e padrões de produtividade"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Automação Inteligente",
      description: "Automatize tarefas repetitivas e foque no que realmente importa"
    }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Gerente de Projetos",
      content: "Aumentei minha produtividade em 40% usando o TaskMaster AI. As sugestões da IA são incríveis!",
      rating: 5
    },
    {
      name: "João Santos",
      role: "Desenvolvedor",
      content: "Finalmente encontrei uma ferramenta que entende como eu trabalho. Recomendo!",
      rating: 5
    },
    {
      name: "Ana Costa",
      role: "Empreendedora",
      content: "O analytics me ajudou a identificar gargalos que eu nem sabia que existiam.",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: "Gratuito",
      price: "R$ 0",
      period: "/mês",
      features: [
        "Até 10 tarefas",
        "Organização básica",
        "Suporte por email"
      ],
      cta: "Começar Grátis",
      popular: false
    },
    {
      name: "Premium",
      price: "R$ 29,90",
      period: "/mês",
      features: [
        "Tarefas ilimitadas",
        "IA com sugestões personalizadas",
        "Analytics avançados",
        "Automação inteligente",
        "Suporte prioritário"
      ],
      cta: "Começar Teste Grátis",
      popular: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700">
      {/* Header */}
      <header className="bg-dark-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-100">TaskMaster AI</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-gray-300 hover:text-gray-100 font-medium">
                Entrar
              </Link>
              <Link to="/register" className="btn btn-primary">
                Começar Grátis
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 via-emerald-600/20 to-green-600/20 shimmer-effect"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="float-animation mb-6">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-100 mb-6 fade-in-up">
                Revolucione sua
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-500 to-emerald-500 shimmer-effect"> Produtividade</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed slide-in-right">
              TaskMaster AI combina inteligência artificial avançada com gestão intuitiva de tarefas 
              para maximizar sua eficiência e transformar sua forma de trabalhar.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center fade-in-up">
              <Link to="/register" className="btn-gradient group">
                <span className="relative z-10">Começar Grátis</span>
                <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/pricing" className="btn-neon text-lg px-8 py-3 group">
                Ver Planos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-dark-700 to-dark-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
              Recursos que fazem a 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-500">diferença</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Descubra como nossa IA pode transformar sua forma de trabalhar
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="glass-card text-center p-8 group fade-in-up" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg group-hover:shadow-xl transition-shadow float-animation glow-effect">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-100 mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
              O que nossos usuários dizem
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-card p-6 slide-in-right" style={{animationDelay: `${index * 0.3}s`}}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current pulse-animation" style={{animationDelay: `${i * 0.1}s`}} />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-gray-100">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-dark-700 via-dark-600 to-dark-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
              Planos que se 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-500">adaptam</span> a você
            </h2>
            <p className="text-xl text-gray-300">
              Comece grátis e evolua conforme suas necessidades
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`relative group ${
                plan.popular ? 'glass-card glow-effect pulse-animation' : 'glass-card'
              } p-10 text-center fade-in-up`} style={{animationDelay: `${index * 0.2}s`}}>
                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-accent-500 to-primary-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      ⭐ Mais Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-gray-100 mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold bg-gradient-to-r from-primary-400 to-blue-500 bg-clip-text text-transparent">{plan.price}</span>
                    <span className="text-gray-300 text-lg ml-1">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-6 h-6 text-success-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-200 text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/register" 
                  className={`w-full text-lg py-4 ${
                    plan.popular ? 'btn-gradient' : 'btn-neon'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-600 via-accent-600 to-primary-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 via-accent-600/20 to-primary-600/20 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="floating absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
          <div className="floating absolute bottom-10 right-10 w-32 h-32 bg-accent-400/20 rounded-full blur-2xl" style={{animationDelay: '1s'}}></div>
          <div className="floating absolute top-1/2 left-1/4 w-16 h-16 bg-primary-400/20 rounded-full blur-lg" style={{animationDelay: '2s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="bounce-in">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Pronto para 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300 shimmer">revolucionar</span>
              <br />sua produtividade?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
              Junte-se a milhares de profissionais que já transformaram sua forma de trabalhar
            </p>
            <div className="glow-effect inline-block">
              <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 text-xl px-12 py-4 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 font-bold group">
                Começar Agora - É Grátis
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">TaskMaster AI</span>
            </div>
            <p className="text-gray-400 text-center md:text-right">
              © 2024 TaskMaster AI. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;