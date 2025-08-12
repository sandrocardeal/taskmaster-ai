import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Calendar, Clock } from 'lucide-react';

const InteractiveChart = ({ tasks = [] }) => {
  const [chartData, setChartData] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    generateChartData();
    // Animate chart bars
    const timer = setTimeout(() => {
      setAnimationProgress(100);
    }, 500);
    return () => clearTimeout(timer);
  }, [tasks, selectedPeriod]);

  const generateChartData = () => {
    const now = new Date();
    const data = [];
    
    if (selectedPeriod === 'week') {
      // Last 7 days
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dayTasks = tasks.filter(task => {
          const taskDate = new Date(task.createdAt || task.dueDate);
          return taskDate.toDateString() === date.toDateString();
        });
        
        data.push({
          label: date.toLocaleDateString('pt-BR', { weekday: 'short' }),
          completed: dayTasks.filter(t => t.status === 'completed').length,
          pending: dayTasks.filter(t => t.status === 'pending').length,
          total: dayTasks.length
        });
      }
    } else {
      // Last 12 months
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now);
        date.setMonth(date.getMonth() - i);
        const monthTasks = tasks.filter(task => {
          const taskDate = new Date(task.createdAt || task.dueDate);
          return taskDate.getMonth() === date.getMonth() && 
                 taskDate.getFullYear() === date.getFullYear();
        });
        
        data.push({
          label: date.toLocaleDateString('pt-BR', { month: 'short' }),
          completed: monthTasks.filter(t => t.status === 'completed').length,
          pending: monthTasks.filter(t => t.status === 'pending').length,
          total: monthTasks.length
        });
      }
    }
    
    setChartData(data);
  };

  const maxValue = Math.max(...chartData.map(d => d.total), 1);

  return (
    <div className="glass-card p-6 fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Produtividade</h3>
            <p className="text-sm text-gray-400">Análise de tarefas concluídas</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedPeriod('week')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              selectedPeriod === 'week'
                ? 'bg-green-500 text-white'
                : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
            }`}
          >
            <Calendar className="w-4 h-4 inline mr-1" />
            Semana
          </button>
          <button
            onClick={() => setSelectedPeriod('year')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              selectedPeriod === 'year'
                ? 'bg-green-500 text-white'
                : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
            }`}
          >
            <TrendingUp className="w-4 h-4 inline mr-1" />
            Ano
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64">
        <div className="flex items-end justify-between h-full space-x-2">
          {chartData.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center group">
              <div className="relative w-full h-full flex flex-col justify-end">
                {/* Completed tasks bar */}
                <div 
                  className="w-full bg-gradient-to-t from-green-500 to-emerald-400 rounded-t-lg transition-all duration-1000 ease-out hover:from-green-400 hover:to-emerald-300 glow-effect"
                  style={{
                    height: `${(item.completed / maxValue) * animationProgress}%`,
                    minHeight: item.completed > 0 ? '4px' : '0'
                  }}
                >
                  <div className="tooltip">
                    <span className="tooltip-text">
                      {item.completed} concluídas
                    </span>
                  </div>
                </div>
                
                {/* Pending tasks bar */}
                <div 
                  className="w-full bg-gradient-to-t from-yellow-500 to-orange-400 transition-all duration-1000 ease-out hover:from-yellow-400 hover:to-orange-300"
                  style={{
                    height: `${(item.pending / maxValue) * animationProgress}%`,
                    minHeight: item.pending > 0 ? '4px' : '0'
                  }}
                >
                  <div className="tooltip">
                    <span className="tooltip-text">
                      {item.pending} pendentes
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Label */}
              <div className="mt-2 text-xs text-gray-400 font-medium group-hover:text-white transition-colors">
                {item.label}
              </div>
              
              {/* Total count */}
              <div className="text-xs text-green-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                {item.total}
              </div>
            </div>
          ))}
        </div>
        
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 -ml-8">
          <span>{maxValue}</span>
          <span>{Math.floor(maxValue * 0.75)}</span>
          <span>{Math.floor(maxValue * 0.5)}</span>
          <span>{Math.floor(maxValue * 0.25)}</span>
          <span>0</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"></div>
          <span className="text-sm text-gray-300">Concluídas</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-400 rounded-full"></div>
          <span className="text-sm text-gray-300">Pendentes</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-700">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400 pulse-animation">
            {chartData.reduce((sum, item) => sum + item.completed, 0)}
          </div>
          <div className="text-xs text-gray-400">Total Concluídas</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {chartData.reduce((sum, item) => sum + item.pending, 0)}
          </div>
          <div className="text-xs text-gray-400">Total Pendentes</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-400">
            {Math.round(
              (chartData.reduce((sum, item) => sum + item.completed, 0) /
               Math.max(chartData.reduce((sum, item) => sum + item.total, 0), 1)) * 100
            )}%
          </div>
          <div className="text-xs text-gray-400">Taxa de Conclusão</div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveChart;