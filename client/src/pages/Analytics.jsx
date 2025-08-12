import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { BarChart3, TrendingUp, Clock, Target, Calendar, Brain, Crown, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import InteractiveChart from '../components/InteractiveChart';
import RealTimeMetrics from '../components/RealTimeMetrics';

const Analytics = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.subscription !== 'premium') {
      setLoading(false);
      return;
    }
    fetchAnalytics();
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/analytics');
      setAnalytics(response.data);
    } catch (error) {
      toast.error('Erro ao carregar analytics');
    } finally {
      setLoading(false);
    }
  };

  // Mock data for charts (in a real app, this would come from the API)
  const weeklyData = [
    { day: 'Seg', completed: 4, created: 6 },
    { day: 'Ter', completed: 6, created: 8 },
    { day: 'Qua', completed: 8, created: 10 },
    { day: 'Qui', completed: 5, created: 7 },
    { day: 'Sex', completed: 9, created: 12 },
    { day: 'Sáb', completed: 3, created: 4 },
    { day: 'Dom', completed: 2, created: 3 }
  ];

  const priorityData = [
    { name: 'Alta', value: 30, color: '#ef4444' },
    { name: 'Média', value: 45, color: '#f59e0b' },
    { name: 'Baixa', value: 25, color: '#22c55e' }
  ];

  const productivityTrend = [
    { week: 'Sem 1', score: 65 },
    { week: 'Sem 2', score: 72 },
    { week: 'Sem 3', score: 78 },
    { week: 'Sem 4', score: 85 },
    { week: 'Sem 5', score: 82 },
    { week: 'Sem 6', score: 88 }
  ];

  if (user?.subscription !== 'premium') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="glass-card p-12 fade-in-up">
              <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-6 float-animation" />
              <h2 className="text-2xl font-bold text-white mb-4 shimmer-effect">
                Analytics Premium Necessário
              </h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Os analytics avançados estão disponíveis apenas para usuários Premium. 
                Faça upgrade para ter acesso a relatórios detalhados sobre sua produtividade.
              </p>
              <div className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
                  <div className="text-center p-4 glass-card slide-in-right hover:scale-105 transition-transform">
                    <BarChart3 className="w-8 h-8 text-blue-400 mx-auto mb-2 pulse-animation" />
                    <p className="text-sm font-medium text-white">Relatórios Detalhados</p>
                  </div>
                  <div className="text-center p-4 glass-card slide-in-right hover:scale-105 transition-transform" style={{animationDelay: '0.2s'}}>
                    <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2 pulse-animation" />
                    <p className="text-sm font-medium text-white">Tendências de Produtividade</p>
                  </div>
                  <div className="text-center p-4 glass-card slide-in-right hover:scale-105 transition-transform" style={{animationDelay: '0.4s'}}>
                    <Brain className="w-8 h-8 text-purple-400 mx-auto mb-2 pulse-animation" />
                    <p className="text-sm font-medium text-white">Insights com IA</p>
                  </div>
                </div>
                <Link to="/pricing" className="btn-gradient inline-flex items-center glow-effect">
                  <Crown className="w-4 h-4 mr-2" />
                  Fazer Upgrade para Premium
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner glow-effect mb-4"></div>
          <div className="loading-dots mb-4"></div>
          <p className="text-white fade-in-up">Carregando analytics avançados...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 fade-in-up">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2 flex items-center shimmer-effect">
                <BarChart3 className="w-8 h-8 mr-3 text-green-400 float-animation" />
                Analytics Premium
              </h1>
              <p className="text-gray-300">
                Insights detalhados sobre sua produtividade
              </p>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full glow-effect">
              <Crown className="w-4 h-4 pulse-animation" />
              <span className="text-sm font-medium">Premium Ativo</span>
            </div>
          </div>
        </div>

        {/* Real-Time Metrics */}
        <div className="mb-8">
          <RealTimeMetrics tasks={analytics?.tasks || []} />
        </div>

        {/* Interactive Chart */}
        <div className="mb-8">
          <InteractiveChart tasks={analytics?.tasks || []} />
        </div>

        {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Taxa de Conclusão</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics?.productivityScore || 0}%
              </p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tarefas Concluídas</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics?.completedTasks || 0}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tarefas Pendentes</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics?.pendingTasks || 0}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total de Tarefas</p>
              <p className="text-2xl font-bold text-gray-900">
                {analytics?.totalTasks || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Weekly Performance */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-primary-600" />
            Performance Semanal
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completed" fill="#22c55e" name="Concluídas" />
              <Bar dataKey="created" fill="#3b82f6" name="Criadas" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-primary-600" />
            Distribuição por Prioridade
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Productivity Trend */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
            Tendência de Produtividade
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={productivityTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis domain={[0, 100]} />
              <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insights */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-primary-600" />
            Insights da IA
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start">
                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-blue-900 mb-1">Pico de Produtividade</h4>
                  <p className="text-sm text-blue-700">
                    Você é mais produtivo entre 9h-11h. Agende tarefas importantes neste horário.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-start">
                <div className="p-2 bg-green-100 rounded-lg mr-3">
                  <Target className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-green-900 mb-1">Padrão de Conclusão</h4>
                  <p className="text-sm text-green-700">
                    Tarefas de prioridade média têm 85% de taxa de conclusão. Continue assim!
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-start">
                <div className="p-2 bg-yellow-100 rounded-lg mr-3">
                  <AlertCircle className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-medium text-yellow-900 mb-1">Sugestão de Melhoria</h4>
                  <p className="text-sm text-yellow-700">
                    Considere dividir tarefas grandes em subtarefas menores para melhor controle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Tempo Médio</h3>
          <p className="text-3xl font-bold text-gray-900 mb-2">2.5h</p>
          <p className="text-sm text-gray-600">Por tarefa concluída</p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Melhoria</h3>
          <p className="text-3xl font-bold text-gray-900 mb-2">+23%</p>
          <p className="text-sm text-gray-600">Vs. mês anterior</p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Meta Mensal</h3>
          <p className="text-3xl font-bold text-gray-900 mb-2">87%</p>
          <p className="text-sm text-gray-600">Do objetivo alcançado</p>
        </div>
      </div>

        {/* Export Options */}
        <div className="mt-8 glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Exportar Relatórios
              </h3>
              <p className="text-gray-300">
                Baixe seus dados de produtividade em diferentes formatos
              </p>
            </div>
            <div className="flex space-x-3">
              <button className="btn-modern">
                Exportar PDF
              </button>
              <button className="btn-modern">
                Exportar CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;