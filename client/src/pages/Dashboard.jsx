import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Plus, Search, Filter, Calendar, Clock, Brain, Trash2, Edit3, CheckCircle2, Circle, AlertCircle, Lightbulb, Target, Zap } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import InteractiveChart from '../components/InteractiveChart';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddTask, setShowAddTask] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [aiTips, setAiTips] = useState([]);
  const [loadingTips, setLoadingTips] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    category: '',
    tags: []
  });

  useEffect(() => {
    fetchTasks();
    if (user?.subscription === 'premium') {
      fetchAITips();
    }
  }, [user]);

  const fetchAITips = async () => {
    if (user?.subscription !== 'premium') return;
    
    setLoadingTips(true);
    try {
      const response = await axios.get('/api/ai/tips');
      setAiTips(response.data.tips);
      setShowTips(true);
    } catch (error) {
      console.log('Erro ao carregar dicas da IA:', error.message);
    } finally {
      setLoadingTips(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await axios.get('/api/tasks');
      setTasks(response.data);
    } catch (error) {
      toast.error('Erro ao carregar tarefas');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      const taskData = {
        ...newTask,
        tags: typeof newTask.tags === 'string' ? newTask.tags.split(',').map(tag => tag.trim()) : newTask.tags
      };
      const response = await axios.post('/api/tasks', taskData);
      setTasks([response.data, ...tasks]);
      setNewTask({ title: '', description: '', priority: 'medium', dueDate: '', category: '', tags: [] });
      setShowAddTask(false);
      toast.success('Tarefa criada com sucesso!');
      
      // Refresh AI tips after adding a task
      if (user?.subscription === 'premium') {
        fetchAITips();
      }
    } catch (error) {
      toast.error('Erro ao criar tarefa');
    }
  };

  const handleUpdateTask = async (taskId, updates) => {
    try {
      const response = await axios.put(`/api/tasks/${taskId}`, updates);
      setTasks(tasks.map(task => task._id === taskId ? response.data : task));
      toast.success('Tarefa atualizada!');
    } catch (error) {
      toast.error('Erro ao atualizar tarefa');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return;
    
    try {
      await axios.delete(`/api/tasks/${taskId}`);
      setTasks(tasks.filter(task => task._id !== taskId));
      toast.success('Tarefa excluída!');
    } catch (error) {
      toast.error('Erro ao excluir tarefa');
    }
  };

  const toggleTaskStatus = (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    handleUpdateTask(task._id, { status: newStatus });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-danger-600 bg-danger-50';
      case 'medium': return 'text-warning-600 bg-warning-50';
      case 'low': return 'text-success-600 bg-success-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return 'Alta';
      case 'medium': return 'Média';
      case 'low': return 'Baixa';
      default: return priority;
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'all' || task.status === filter;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="loading-spinner glow-effect"></div>
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="text-white text-lg font-medium fade-in-up">Carregando seu dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 float-animation">
                Minhas 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 shimmer-effect">Tarefas</span>
              </h1>
              <p className="text-xl text-gray-300 slide-in-right">
                Bem-vindo de volta, <span className="font-semibold text-green-400">{user?.name}</span>! 
                Você tem <span className="font-bold text-emerald-400 pulse-animation">{taskStats.pending}</span> tarefas pendentes.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-card p-8 group fade-in-up glow-effect" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow float-animation">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div className="ml-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Total</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent pulse-animation">{taskStats.total}</p>
              </div>
            </div>
            <div className="progress-bar mt-4">
              <div className="progress-bar-fill" style={{width: '100%'}}></div>
            </div>
          </div>
          
          <div className="glass-card p-8 group fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow float-animation">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <div className="ml-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Concluídas</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">{taskStats.completed}</p>
              </div>
            </div>
            <div className="progress-bar mt-4">
              <div className="progress-bar-fill" style={{width: `${taskStats.total > 0 ? (taskStats.completed / taskStats.total) * 100 : 0}%`}}></div>
            </div>
          </div>
          
          <div className="glass-card p-8 group fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow float-animation">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <div className="ml-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Pendentes</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">{taskStats.pending}</p>
              </div>
            </div>
            <div className="progress-bar mt-4">
              <div className="progress-bar-fill" style={{width: `${taskStats.total > 0 ? (taskStats.pending / taskStats.total) * 100 : 0}%`, background: 'linear-gradient(90deg, #f59e0b, #ea580c)'}}></div>
            </div>
          </div>
          
          <div className="glass-card p-8 group fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow float-animation">
                <Circle className="w-8 h-8 text-white" />
              </div>
              <div className="ml-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Em Progresso</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">{taskStats.inProgress}</p>
              </div>
            </div>
            <div className="progress-bar mt-4">
              <div className="progress-bar-fill" style={{width: `${taskStats.total > 0 ? (taskStats.inProgress / taskStats.total) * 100 : 0}%`, background: 'linear-gradient(90deg, #3b82f6, #2563eb)'}}></div>
            </div>
          </div>
        </div>

        {/* Interactive Analytics Chart */}
        <div className="mb-8">
          <InteractiveChart tasks={tasks} />
        </div>

        {/* AI Tips Section */}
        {user?.subscription === 'premium' && showTips && aiTips.length > 0 && (
          <div className="mb-8">
            <div className="card-modern p-6 bg-gradient-to-r from-primary-900/20 to-blue-900/20 border border-primary-500/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="p-2 bg-gradient-to-r from-primary-500 to-blue-600 rounded-lg mr-3">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Dicas Inteligentes da IA</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={fetchAITips}
                    disabled={loadingTips}
                    className="btn-secondary text-sm"
                  >
                    {loadingTips ? (
                      <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Zap className="w-4 h-4" />
                    )}
                    Atualizar
                  </button>
                  <button
                    onClick={() => setShowTips(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {aiTips.map((tip, index) => {
                  const icons = [Target, Lightbulb, Zap];
                  const colors = ['from-green-500 to-emerald-500', 'from-yellow-500 to-orange-500', 'from-purple-500 to-pink-500'];
                  const Icon = icons[index % icons.length];
                  
                  return (
                    <div key={index} className="p-4 bg-dark-700/50 rounded-xl shadow-sm border border-primary-500/20">
                      <div className="flex items-start">
                        <div className={`p-2 bg-gradient-to-r ${colors[index % colors.length]} rounded-lg mr-3 flex-shrink-0`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed">{tip}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button
            onClick={() => setShowAddTask(true)}
            className="btn-modern group"
          >
            <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
            Nova Tarefa
          </button>
          
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar tarefas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-modern pl-12"
            />
          </div>
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-modern w-auto min-w-[200px]"
          >
            <option value="all">🔍 Todas as Tarefas</option>
            <option value="pending">⏳ Pendentes</option>
            <option value="completed">✅ Concluídas</option>
            <option value="high">🔥 Alta Prioridade</option>
          </select>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="card p-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {tasks.length === 0 ? 'Nenhuma tarefa ainda' : 'Nenhuma tarefa encontrada'}
              </h3>
              <p className="text-gray-600 mb-4">
                {tasks.length === 0 
                  ? 'Comece criando sua primeira tarefa!' 
                  : 'Tente ajustar os filtros de busca.'}
              </p>
              {tasks.length === 0 && (
                <button
                  onClick={() => setShowAddTask(true)}
                  className="btn btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Criar primeira tarefa
                </button>
              )}
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div key={task._id} className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <button
                      onClick={() => toggleTaskStatus(task)}
                      className="mt-1 text-gray-400 hover:text-primary-600 transition-colors"
                    >
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-success-600" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>
                    
                    <div className="flex-1">
                      <h3 className={`text-lg font-medium ${
                        task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'
                      }`}>
                        {task.title}
                      </h3>
                      
                      {task.description && (
                        <p className="text-gray-600 mt-1">{task.description}</p>
                      )}
                      
                      <div className="flex items-center space-x-4 mt-3">
                        <span className={`badge ${getPriorityColor(task.priority)}`}>
                          {getPriorityLabel(task.priority)}
                        </span>
                        
                        {task.dueDate && (
                          <span className="text-sm text-gray-500 flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {format(new Date(task.dueDate), 'dd/MM/yyyy', { locale: ptBR })}
                          </span>
                        )}
                        
                        {user?.subscription === 'premium' && task.aiSuggestions?.length > 0 && (
                          <span className="text-sm text-primary-600 flex items-center">
                            <Brain className="w-4 h-4 mr-1" />
                            IA ativa
                          </span>
                        )}
                      </div>
                      
                      {/* AI Suggestions for Premium Users */}
                      {user?.subscription === 'premium' && task.aiSuggestions?.length > 0 && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                          <h4 className="text-sm font-medium text-blue-900 mb-2 flex items-center">
                            <Brain className="w-4 h-4 mr-1" />
                            Sugestões da IA:
                          </h4>
                          <ul className="text-sm text-blue-800 space-y-1">
                            {task.aiSuggestions.map((suggestion, index) => (
                              <li key={index} className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                {suggestion}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => setEditingTask(task)}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task._id)}
                      className="p-2 text-gray-400 hover:text-danger-600 hover:bg-danger-50 rounded-md transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Add Task Modal */}
        {showAddTask && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="card p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Nova Tarefa</h2>
              <form onSubmit={handleAddTask} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Título *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className="input w-full"
                    placeholder="Digite o título da tarefa"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descrição
                  </label>
                  <textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    className="input w-full h-20 resize-none"
                    placeholder="Descreva a tarefa (opcional)"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Categoria
                  </label>
                  <input
                    type="text"
                    value={newTask.category}
                    onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                    className="input w-full"
                    placeholder="Ex: Trabalho, Pessoal, Estudos"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tags
                  </label>
                  <input
                    type="text"
                    value={Array.isArray(newTask.tags) ? newTask.tags.join(', ') : newTask.tags}
                    onChange={(e) => setNewTask({...newTask, tags: e.target.value})}
                    className="input w-full"
                    placeholder="Ex: urgente, reunião, projeto (separadas por vírgula)"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Prioridade
                    </label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                      className="input w-full"
                    >
                      <option value="low">Baixa</option>
                      <option value="medium">Média</option>
                      <option value="high">Alta</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Data limite
                    </label>
                    <input
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                      className="input w-full"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button type="submit" className="btn btn-primary flex-1">
                    Criar Tarefa
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddTask(false)}
                    className="btn btn-secondary flex-1"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;