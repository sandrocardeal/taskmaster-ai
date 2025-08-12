import React, { useEffect, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Crown, ArrowRight, Sparkles, Target, Brain, BarChart3 } from 'lucide-react';
import { useAuth } from '../App';
import toast from 'react-hot-toast';

const Success = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // Refresh user data to get updated subscription status
    const updateUserData = async () => {
      try {
        await refreshUser();
        toast.success('Upgrade para Premium realizado com sucesso!');
      } catch (error) {
        console.error('Error refreshing user data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (sessionId) {
      // Wait a moment for Stripe webhook to process
      setTimeout(updateUserData, 2000);
    } else {
      setLoading(false);
    }
  }, [sessionId, refreshUser]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mb-4"></div>
          <p className="text-gray-600">Processando seu upgrade...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-in">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Bem-vindo ao Premium! 🎉
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Seu upgrade foi processado com sucesso
          </p>
          <div className="flex items-center justify-center space-x-2 text-warning-600">
            <Crown className="w-5 h-5" />
            <span className="font-semibold">Conta Premium Ativa</span>
          </div>
        </div>

        {/* Premium Features Unlocked */}
        <div className="card p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Recursos Premium Desbloqueados
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sugestões com IA
              </h3>
              <p className="text-gray-600 text-sm">
                Receba sugestões inteligentes para otimizar suas tarefas
              </p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Analytics Avançados
              </h3>
              <p className="text-gray-600 text-sm">
                Relatórios detalhados sobre sua produtividade
              </p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Tarefas Ilimitadas
              </h3>
              <p className="text-gray-600 text-sm">
                Crie quantas tarefas precisar sem limitações
              </p>
            </div>
          </div>
        </div>

        {/* What's Next */}
        <div className="card p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Próximos Passos
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 font-bold text-sm">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Explore o Dashboard</h3>
                <p className="text-gray-600 text-sm">Comece criando suas primeiras tarefas e experimente as sugestões da IA</p>
              </div>
            </div>
            
            <div className="flex items-center p-4 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center mr-4 font-bold text-sm">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Confira os Analytics</h3>
                <p className="text-gray-600 text-sm">Veja relatórios detalhados sobre sua produtividade e tendências</p>
              </div>
            </div>
            
            <div className="flex items-center p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center mr-4 font-bold text-sm">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Maximize sua Produtividade</h3>
                <p className="text-gray-600 text-sm">Use os insights da IA para otimizar seu fluxo de trabalho</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/dashboard" 
              className="btn btn-primary inline-flex items-center justify-center"
            >
              Ir para Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            
            <Link 
              to="/analytics" 
              className="btn btn-outline inline-flex items-center justify-center"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Ver Analytics
            </Link>
          </div>
          
          <p className="text-sm text-gray-500">
            Precisa de ajuda? Entre em contato conosco pelo email: suporte@taskmaster.com
          </p>
        </div>

        {/* Premium Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full font-semibold shadow-lg">
            <Crown className="w-5 h-5 mr-2" />
            Usuário Premium Ativo
            <Sparkles className="w-4 h-4 ml-2" />
          </div>
        </div>

        {/* Session Info (for debugging) */}
        {sessionId && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 text-center">
              ID da Sessão: {sessionId}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Success;