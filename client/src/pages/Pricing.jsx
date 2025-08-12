import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../App';
import { Check, Crown, Zap, Brain, BarChart3, Star, ArrowRight } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import toast from 'react-hot-toast';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const Pricing = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      toast.error('Faça login para fazer upgrade');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/create-checkout-session', {
        plan: 'premium'
      });
      
      const stripe = await stripePromise;
      window.location.href = response.data.url;
    } catch (error) {
      toast.error('Erro ao processar pagamento');
    } finally {
      setLoading(false);
    }
  };

  const plans = [
    {
      name: 'Gratuito',
      price: 'R$ 0',
      period: '/mês',
      description: 'Perfeito para começar',
      features: [
        'Até 10 tarefas',
        'Organização básica',
        'Interface moderna',
        'Suporte por email',
        'Sincronização na nuvem'
      ],
      limitations: [
        'Sem sugestões de IA',
        'Sem analytics avançados',
        'Sem automação'
      ],
      cta: user ? 'Plano Atual' : 'Começar Grátis',
      ctaLink: '/register',
      popular: false,
      current: user?.subscription === 'free'
    },
    {
      name: 'Premium',
      price: 'R$ 29,90',
      period: '/mês',
      description: 'Para profissionais produtivos',
      features: [
        'Tarefas ilimitadas',
        'IA com sugestões personalizadas',
        'Analytics avançados',
        'Automação inteligente',
        'Relatórios de produtividade',
        'Templates personalizados',
        'Integração com calendário',
        'Suporte prioritário',
        'Backup automático',
        'Modo offline'
      ],
      cta: user?.subscription === 'premium' ? 'Plano Atual' : 'Fazer Upgrade',
      popular: true,
      current: user?.subscription === 'premium'
    }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "IA Inteligente",
      description: "Sugestões personalizadas baseadas no seu padrão de trabalho",
      premium: true
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics Avançados",
      description: "Relatórios detalhados sobre produtividade e performance",
      premium: true
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Automação",
      description: "Automatize tarefas repetitivas e workflows",
      premium: true
    }
  ];

  const testimonials = [
    {
      name: "Carlos Mendes",
      role: "Product Manager",
      content: "O upgrade para Premium foi a melhor decisão. A IA realmente entende como eu trabalho!",
      rating: 5,
      avatar: "CM"
    },
    {
      name: "Fernanda Lima",
      role: "Designer",
      content: "Os analytics me ajudaram a identificar quando sou mais produtiva. Incrível!",
      rating: 5,
      avatar: "FL"
    },
    {
      name: "Roberto Silva",
      role: "Desenvolvedor",
      content: "A automação economiza horas do meu dia. Vale cada centavo!",
      rating: 5,
      avatar: "RS"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">TaskMaster AI</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-gray-900">
                    Entrar
                  </Link>
                  <Link to="/register" className="btn btn-primary">
                    Cadastrar
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Escolha o plano ideal para você
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Comece grátis e faça upgrade quando precisar de recursos avançados com IA
          </p>
          
          {user?.subscription === 'premium' && (
            <div className="inline-flex items-center px-4 py-2 bg-success-100 text-success-800 rounded-full text-sm font-medium mb-8">
              <Crown className="w-4 h-4 mr-2" />
              Você já é Premium! Aproveite todos os recursos.
            </div>
          )}
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <div key={index} className={`card p-8 relative ${
                plan.popular ? 'ring-2 ring-primary-500 shadow-xl' : 'shadow-lg'
              } ${plan.current ? 'bg-gray-50' : 'bg-white'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Mais Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center mb-4">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-500 ml-1">{plan.period}</span>
                  </div>
                </div>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Incluído:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-success-600 mr-3 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {plan.limitations && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Limitações:</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="flex items-center text-sm">
                            <div className="w-4 h-4 border border-gray-300 rounded mr-3 flex-shrink-0" />
                            <span className="text-gray-500">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                
                {plan.current ? (
                  <button className="btn btn-secondary w-full" disabled>
                    Plano Atual
                  </button>
                ) : plan.name === 'Premium' ? (
                  <button 
                    onClick={handleUpgrade}
                    disabled={loading}
                    className="btn btn-primary w-full flex items-center justify-center"
                  >
                    {loading ? (
                      <div className="loading-spinner mr-2"></div>
                    ) : (
                      <Crown className="w-4 h-4 mr-2" />
                    )}
                    {loading ? 'Processando...' : plan.cta}
                  </button>
                ) : (
                  <Link to={plan.ctaLink} className="btn btn-outline w-full text-center">
                    {plan.cta}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Features */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Recursos Premium que fazem a diferença
            </h2>
            <p className="text-xl text-gray-600">
              Descubra como a IA pode revolucionar sua produtividade
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {feature.description}
                </p>
                {feature.premium && (
                  <span className="inline-flex items-center px-3 py-1 bg-warning-100 text-warning-800 rounded-full text-sm font-medium">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              O que nossos usuários Premium dizem
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-600 italic">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
          </div>
          
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                Posso cancelar minha assinatura a qualquer momento?
              </h3>
              <p className="text-gray-600">
                Sim! Você pode cancelar sua assinatura Premium a qualquer momento. Você continuará tendo acesso aos recursos Premium até o final do período pago.
              </p>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                Como funciona a IA do TaskMaster?
              </h3>
              <p className="text-gray-600">
                Nossa IA analisa seus padrões de trabalho, prioridades e histórico de tarefas para fornecer sugestões personalizadas que aumentam sua produtividade.
              </p>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                Existe desconto para pagamento anual?
              </h3>
              <p className="text-gray-600">
                Sim! Oferecemos 20% de desconto para assinaturas anuais. Entre em contato conosco para mais informações.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pronto para aumentar sua produtividade?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Junte-se a milhares de profissionais que já transformaram sua forma de trabalhar
          </p>
          
          {user?.subscription !== 'premium' && (
            <button 
              onClick={handleUpgrade}
              disabled={loading}
              className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3 inline-flex items-center"
            >
              {loading ? (
                <div className="loading-spinner mr-2"></div>
              ) : (
                <Crown className="w-5 h-5 mr-2" />
              )}
              {loading ? 'Processando...' : 'Fazer Upgrade Agora'}
              {!loading && <ArrowRight className="w-5 h-5 ml-2" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pricing;