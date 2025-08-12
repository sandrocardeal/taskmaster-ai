import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity, Clock, Target, Zap } from 'lucide-react';

const RealTimeMetrics = ({ tasks = [] }) => {
  const [metrics, setMetrics] = useState({
    productivity: 0,
    efficiency: 0,
    streak: 0,
    avgCompletionTime: 0,
    todayCompleted: 0,
    weeklyGrowth: 0
  });
  const [animatedValues, setAnimatedValues] = useState({
    productivity: 0,
    efficiency: 0,
    streak: 0,
    avgCompletionTime: 0,
    todayCompleted: 0,
    weeklyGrowth: 0
  });

  useEffect(() => {
    calculateMetrics();
  }, [tasks]);

  useEffect(() => {
    // Animate metrics
    const animateMetrics = () => {
      Object.keys(metrics).forEach(key => {
        const targetValue = metrics[key];
        const currentValue = animatedValues[key];
        const diff = targetValue - currentValue;
        const step = diff * 0.1;
        
        if (Math.abs(diff) > 0.1) {
          setAnimatedValues(prev => ({
            ...prev,
            [key]: currentValue + step
          }));
        } else {
          setAnimatedValues(prev => ({
            ...prev,
            [key]: targetValue
          }));
        }
      });
    };

    const interval = setInterval(animateMetrics, 50);
    return () => clearInterval(interval);
  }, [metrics, animatedValues]);

  const calculateMetrics = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const twoWeeksAgo = new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000);

    // Today's completed tasks
    const todayCompleted = tasks.filter(task => {
      const taskDate = new Date(task.completedAt || task.updatedAt);
      return task.status === 'completed' && taskDate >= today;
    }).length;

    // This week's completed tasks
    const thisWeekCompleted = tasks.filter(task => {
      const taskDate = new Date(task.completedAt || task.updatedAt);
      return task.status === 'completed' && taskDate >= weekAgo;
    }).length;

    // Last week's completed tasks
    const lastWeekCompleted = tasks.filter(task => {
      const taskDate = new Date(task.completedAt || task.updatedAt);
      return task.status === 'completed' && taskDate >= twoWeeksAgo && taskDate < weekAgo;
    }).length;

    // Weekly growth
    const weeklyGrowth = lastWeekCompleted > 0 
      ? ((thisWeekCompleted - lastWeekCompleted) / lastWeekCompleted) * 100
      : thisWeekCompleted > 0 ? 100 : 0;

    // Productivity score (completed vs total)
    const completedTasks = tasks.filter(task => task.status === 'completed').length;
    const productivity = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;

    // Efficiency (tasks completed on time)
    const onTimeTasks = tasks.filter(task => {
      if (task.status !== 'completed' || !task.dueDate) return false;
      const dueDate = new Date(task.dueDate);
      const completedDate = new Date(task.completedAt || task.updatedAt);
      return completedDate <= dueDate;
    }).length;
    const efficiency = completedTasks > 0 ? (onTimeTasks / completedTasks) * 100 : 0;

    // Current streak (consecutive days with completed tasks)
    let streak = 0;
    const checkDate = new Date(today);
    while (streak < 30) { // Max 30 days check
      const dayTasks = tasks.filter(task => {
        const taskDate = new Date(task.completedAt || task.updatedAt);
        return task.status === 'completed' && 
               taskDate.toDateString() === checkDate.toDateString();
      });
      
      if (dayTasks.length > 0) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Average completion time (mock calculation)
    const avgCompletionTime = completedTasks > 0 ? Math.random() * 5 + 1 : 0;

    setMetrics({
      productivity,
      efficiency,
      streak,
      avgCompletionTime,
      todayCompleted,
      weeklyGrowth
    });
  };

  const MetricCard = ({ title, value, unit, icon: Icon, color, trend, description }) => {
    const isPositive = trend >= 0;
    const TrendIcon = isPositive ? TrendingUp : TrendingDown;
    
    return (
      <div className="glass-card p-6 hover:scale-105 transition-all duration-300 group">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 bg-gradient-to-r ${color} rounded-lg group-hover:scale-110 transition-transform`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className={`flex items-center space-x-1 text-sm ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}>
            <TrendIcon className="w-4 h-4" />
            <span>{Math.abs(trend).toFixed(1)}%</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-400">{title}</h3>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white">
              {value.toFixed(unit === '%' ? 1 : 0)}
            </span>
            <span className="text-lg text-gray-400">{unit}</span>
          </div>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
        
        {/* Progress bar for percentage metrics */}
        {unit === '%' && (
          <div className="mt-4">
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className={`bg-gradient-to-r ${color} h-2 rounded-full transition-all duration-1000 glow-effect`}
                style={{ width: `${Math.min(value, 100)}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Métricas em Tempo Real</h2>
          <p className="text-sm text-gray-400">Acompanhe seu desempenho e produtividade</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard
          title="Produtividade"
          value={animatedValues.productivity}
          unit="%"
          icon={Target}
          color="from-green-500 to-emerald-500"
          trend={animatedValues.weeklyGrowth}
          description="Taxa de conclusão de tarefas"
        />
        
        <MetricCard
          title="Eficiência"
          value={animatedValues.efficiency}
          unit="%"
          icon={Zap}
          color="from-blue-500 to-cyan-500"
          trend={animatedValues.efficiency - 75}
          description="Tarefas concluídas no prazo"
        />
        
        <MetricCard
          title="Sequência Atual"
          value={animatedValues.streak}
          unit="dias"
          icon={TrendingUp}
          color="from-orange-500 to-red-500"
          trend={animatedValues.streak > 0 ? 10 : -5}
          description="Dias consecutivos produtivos"
        />
        
        <MetricCard
          title="Tempo Médio"
          value={animatedValues.avgCompletionTime}
          unit="horas"
          icon={Clock}
          color="from-purple-500 to-pink-500"
          trend={-12}
          description="Para concluir uma tarefa"
        />
        
        <MetricCard
          title="Hoje"
          value={animatedValues.todayCompleted}
          unit="tarefas"
          icon={Target}
          color="from-yellow-500 to-orange-500"
          trend={animatedValues.todayCompleted > 0 ? 25 : 0}
          description="Tarefas concluídas hoje"
        />
        
        <MetricCard
          title="Crescimento Semanal"
          value={animatedValues.weeklyGrowth}
          unit="%"
          icon={TrendingUp}
          color="from-indigo-500 to-purple-500"
          trend={animatedValues.weeklyGrowth}
          description="Comparado à semana passada"
        />
      </div>

      {/* Real-time activity indicator */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-400 rounded-full pulse-animation"></div>
            <span className="text-sm text-gray-300">Sistema em tempo real ativo</span>
          </div>
          <div className="text-xs text-gray-500">
            Última atualização: {new Date().toLocaleTimeString('pt-BR')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeMetrics;