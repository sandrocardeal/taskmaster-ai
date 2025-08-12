import React, { useState } from 'react';
import { Palette, Sparkles, Eye, Code, Download, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const Customization = () => {
  const [copiedCode, setCopiedCode] = useState('');

  const copyToClipboard = (code, type) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    toast.success('Código copiado!');
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const colorThemes = [
    {
      name: 'Roxo Moderno',
      primary: '#9333ea',
      description: 'Tema atual - Elegante e moderno',
      code: `primary: {
  50: '#faf5ff',
  100: '#f3e8ff',
  200: '#e9d5ff',
  300: '#d8b4fe',
  400: '#c084fc',
  500: '#a855f7',
  600: '#9333ea',
  700: '#7c3aed',
  800: '#6b21a8',
  900: '#581c87',
}`
    },
    {
      name: 'Verde Natureza',
      primary: '#22c55e',
      description: 'Produtividade e foco',
      code: `primary: {
  50: '#f0fdf4',
  100: '#dcfce7',
  200: '#bbf7d0',
  300: '#86efac',
  400: '#4ade80',
  500: '#22c55e',
  600: '#16a34a',
  700: '#15803d',
  800: '#166534',
  900: '#14532d',
}`
    },
    {
      name: 'Laranja Energia',
      primary: '#f97316',
      description: 'Vibrante e energético',
      code: `primary: {
  50: '#fff7ed',
  100: '#ffedd5',
  200: '#fed7aa',
  300: '#fdba74',
  400: '#fb923c',
  500: '#f97316',
  600: '#ea580c',
  700: '#c2410c',
  800: '#9a3412',
  900: '#7c2d12',
}`
    },
    {
      name: 'Rosa Moderno',
      primary: '#ec4899',
      description: 'Criativo e inovador',
      code: `primary: {
  50: '#fdf2f8',
  100: '#fce7f3',
  200: '#fbcfe8',
  300: '#f9a8d4',
  400: '#f472b6',
  500: '#ec4899',
  600: '#db2777',
  700: '#be185d',
  800: '#9d174d',
  900: '#831843',
}`
    }
  ];

  const componentExamples = [
    {
      name: 'Botão Gradiente',
      component: (
        <button className="btn-gradient px-6 py-3 rounded-lg font-semibold">
          Botão Gradiente
        </button>
      ),
      code: '.btn-gradient {\n  @apply bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-300;\n}'
    },
    {
      name: 'Card Glassmorphism',
      component: (
        <div className="glass-card p-6 w-64">
          <h3 className="font-bold text-gray-800 mb-2">Card Transparente</h3>
          <p className="text-gray-600">Efeito glassmorphism moderno</p>
        </div>
      ),
      code: '.glass-card {\n  @apply backdrop-blur-md bg-white/30 border border-white/20 rounded-xl shadow-xl;\n}'
    },
    {
      name: 'Efeito Neon',
      component: (
        <div className="bg-primary-600 text-white px-6 py-3 rounded-lg neon-glow">
          Efeito Neon
        </div>
      ),
      code: '.neon-glow {\n  box-shadow: 0 0 20px rgba(147, 51, 234, 0.3);\n}'
    },
    {
      name: 'Hover Lift',
      component: (
        <div className="card p-6 hover-lift cursor-pointer">
          <h3 className="font-bold mb-2">Card Interativo</h3>
          <p className="text-gray-600">Passe o mouse para ver o efeito</p>
        </div>
      ),
      code: '.hover-lift {\n  @apply transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg;\n}'
    },
    {
      name: 'Pulso Roxo',
      component: (
        <div className="bg-primary-600 text-white px-6 py-3 rounded-full pulse-purple">
          Animação Pulso
        </div>
      ),
      code: '.pulse-purple {\n  animation: pulse-purple 2s infinite;\n}\n\n@keyframes pulse-purple {\n  0%, 100% { box-shadow: 0 0 0 0 rgba(147, 51, 234, 0.7); }\n  70% { box-shadow: 0 0 0 10px rgba(147, 51, 234, 0); }\n}'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-4">
              <Palette className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Central de Personalização
              </h1>
              <p className="text-gray-300">
                Customize o TaskMaster AI do seu jeito
              </p>
            </div>
          </div>
        </div>

        {/* Temas de Cores */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
            <Sparkles className="w-6 h-6 mr-3 text-primary-400" />
            Temas de Cores
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {colorThemes.map((theme, index) => (
              <div key={index} className="card p-6 hover-lift">
                <div className="flex items-center mb-4">
                  <div 
                    className="w-12 h-12 rounded-lg mr-3"
                    style={{ backgroundColor: theme.primary }}
                  ></div>
                  <div>
                    <h3 className="font-bold text-gray-900">{theme.name}</h3>
                    <p className="text-sm text-gray-600">{theme.description}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <code className="text-xs text-gray-700 whitespace-pre-wrap">
                    {theme.code.substring(0, 100)}...
                  </code>
                </div>
                
                <button
                  onClick={() => copyToClipboard(theme.code, `theme-${index}`)}
                  className="btn btn-outline w-full flex items-center justify-center"
                >
                  {copiedCode === `theme-${index}` ? (
                    <><Check className="w-4 h-4 mr-2" /> Copiado!</>
                  ) : (
                    <><Copy className="w-4 h-4 mr-2" /> Copiar Código</>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Componentes Personalizados */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <Code className="w-6 h-6 mr-3 text-primary-600" />
            Componentes Personalizados
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {componentExamples.map((example, index) => (
              <div key={index} className="card p-6">
                <h3 className="font-bold text-gray-900 mb-4">{example.name}</h3>
                
                {/* Preview */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 mb-4 flex items-center justify-center min-h-[120px]">
                  {example.component}
                </div>
                
                {/* Código */}
                <div className="bg-gray-900 rounded-lg p-3 mb-4">
                  <code className="text-xs text-green-400 whitespace-pre-wrap">
                    {example.code.substring(0, 80)}...
                  </code>
                </div>
                
                <button
                  onClick={() => copyToClipboard(example.code, `component-${index}`)}
                  className="btn btn-primary w-full flex items-center justify-center"
                >
                  {copiedCode === `component-${index}` ? (
                    <><Check className="w-4 h-4 mr-2" /> Copiado!</>
                  ) : (
                    <><Copy className="w-4 h-4 mr-2" /> Copiar CSS</>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Guia de Personalização */}
        <div className="card p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center justify-center">
            <Eye className="w-6 h-6 mr-3 text-primary-600" />
            Como Personalizar
          </h2>
          
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Para aplicar essas personalizações, edite os arquivos de configuração e reinicie o servidor de desenvolvimento.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold mb-2">Copie o Código</h3>
              <p className="text-sm text-gray-600">Clique em "Copiar" nos exemplos acima</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-purple-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold mb-2">Edite os Arquivos</h3>
              <p className="text-sm text-gray-600">Cole no tailwind.config.js ou index.css</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold mb-2">Veja o Resultado</h3>
              <p className="text-sm text-gray-600">Reinicie o servidor para aplicar</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn btn-primary flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Baixar Guia Completo
            </button>
            <button className="btn btn-outline flex items-center">
              <Code className="w-4 h-4 mr-2" />
              Ver Documentação
            </button>
          </div>
        </div>

        {/* Demonstração ao Vivo */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            🎨 Demonstração ao Vivo - Tema Roxo Aplicado
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-6 hover-lift">
              <h3 className="font-bold text-primary-600 mb-3">Botões Primários</h3>
              <div className="space-y-3">
                <button className="btn btn-primary w-full">Botão Primário</button>
                <button className="btn-gradient w-full py-2 px-4 rounded-lg font-semibold">Botão Gradiente</button>
              </div>
            </div>
            
            <div className="card p-6 hover-lift">
              <h3 className="font-bold text-primary-600 mb-3">Elementos Interativos</h3>
              <div className="space-y-3">
                <div className="bg-primary-100 text-primary-800 px-3 py-2 rounded-lg text-center">
                  Badge Primário
                </div>
                <div className="bg-primary-600 text-white px-3 py-2 rounded-lg text-center neon-glow">
                  Com Efeito Neon
                </div>
              </div>
            </div>
            
            <div className="card p-6 hover-lift">
              <h3 className="font-bold text-primary-600 mb-3">Animações</h3>
              <div className="space-y-3">
                <div className="bg-primary-600 text-white px-4 py-2 rounded-full pulse-purple text-center">
                  Pulso Animado
                </div>
                <div className="bg-gradient-primary text-white px-4 py-2 rounded-lg text-center">
                  Gradiente Primário
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customization;