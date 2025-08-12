const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('client/dist'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmaster', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// OpenAI Configuration
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  subscription: { type: String, enum: ['free', 'premium'], default: 'free' },
  stripeCustomerId: String,
  createdAt: { type: Date, default: Date.now }
});

// Task Schema
const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
  dueDate: Date,
  aiSuggestions: [String],
  estimatedTime: Number,
  category: String,
  tags: [String],
  completedAt: Date,
  timeSpent: Number,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Task = mongoose.model('Task', taskSchema);

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes

// Auth Routes
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Usuário já existe' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword, name });
    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback-secret');
    res.json({ token, user: { id: user._id, email, name, subscription: user.subscription } });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'fallback-secret');
    res.json({ token, user: { id: user._id, email, name: user.name, subscription: user.subscription } });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Task Routes
app.get('/api/tasks', authenticateToken, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar tarefas' });
  }
});

// Advanced AI Suggestions Function
const generateAdvancedAISuggestions = async (userId, title, description, priority, dueDate) => {
  try {
    // Get user's task history for context
    const userTasks = await Task.find({ userId }).sort({ createdAt: -1 }).limit(20);
    const completedTasks = userTasks.filter(task => task.status === 'completed');
    
    // Analyze user patterns
    const userPatterns = {
      commonCategories: [...new Set(userTasks.map(t => t.category).filter(Boolean))],
      averageCompletionTime: completedTasks.length > 0 
        ? completedTasks.reduce((sum, task) => sum + (task.timeSpent || 0), 0) / completedTasks.length 
        : 0,
      preferredPriorities: userTasks.reduce((acc, task) => {
        acc[task.priority] = (acc[task.priority] || 0) + 1;
        return acc;
      }, {}),
      productiveHours: getProductiveHours(completedTasks)
    };

    // Create contextual prompt
    const contextPrompt = `
Como um assistente de produtividade especializado, analise esta nova tarefa e forneça sugestões inteligentes:

Tarefa: "${title}"
Descrição: ${description || 'Não informada'}
Prioridade: ${priority}
Prazo: ${dueDate ? new Date(dueDate).toLocaleDateString('pt-BR') : 'Não definido'}

Contexto do usuário:
- Categorias frequentes: ${userPatterns.commonCategories.join(', ') || 'Nenhuma'}
- Tempo médio de conclusão: ${Math.round(userPatterns.averageCompletionTime)} minutos
- Prioridades preferidas: ${Object.entries(userPatterns.preferredPriorities).map(([k,v]) => `${k}(${v})`).join(', ')}
- Horários mais produtivos: ${userPatterns.productiveHours}

Forneça exatamente 4 sugestões práticas e específicas:
1. Uma estratégia de execução
2. Uma dica de otimização de tempo
3. Uma sugestão de organização
4. Um insight baseado no padrão do usuário

Formato: Uma linha por sugestão, começando com emoji relevante.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{
        role: "system",
        content: "Você é um especialista em produtividade que fornece conselhos práticos e personalizados baseados no histórico do usuário."
      }, {
        role: "user",
        content: contextPrompt
      }],
      max_tokens: 300,
      temperature: 0.7
    });
    
    return completion.choices[0].message.content
      .split('\n')
      .filter(line => line.trim() && !line.match(/^\d+\./)) // Remove números de lista
      .map(line => line.trim())
      .slice(0, 4);
      
  } catch (error) {
    console.log('Erro na IA avançada:', error.message);
    return [];
  }
};

// Helper function to analyze productive hours
const getProductiveHours = (completedTasks) => {
  if (completedTasks.length === 0) return 'Dados insuficientes';
  
  const hourCounts = {};
  completedTasks.forEach(task => {
    if (task.completedAt) {
      const hour = new Date(task.completedAt).getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    }
  });
  
  const topHours = Object.entries(hourCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 2)
    .map(([hour]) => `${hour}h-${parseInt(hour)+1}h`);
    
  return topHours.length > 0 ? topHours.join(', ') : 'Dados insuficientes';
};

app.post('/api/tasks', authenticateToken, async (req, res) => {
  try {
    const { title, description, priority, dueDate, category, tags } = req.body;
    
    // AI Suggestions for premium users
    let aiSuggestions = [];
    const user = await User.findById(req.user.userId);
    
    if (user.subscription === 'premium' && process.env.OPENAI_API_KEY) {
      aiSuggestions = await generateAdvancedAISuggestions(
        req.user.userId, title, description, priority, dueDate
      );
    }

    const task = new Task({
      userId: req.user.userId,
      title,
      description,
      priority,
      dueDate,
      category,
      tags: tags || [],
      aiSuggestions
    });
    
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar tarefa' });
  }
});

app.put('/api/tasks/:id', authenticateToken, async (req, res) => {
  try {
    const { status, timeSpent } = req.body;
    
    // If task is being completed, record completion time
    const updateData = { ...req.body };
    if (status === 'completed' && !updateData.completedAt) {
      updateData.completedAt = new Date();
      if (timeSpent) {
        updateData.timeSpent = timeSpent;
      }
    }
    
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      updateData,
      { new: true }
    );
    
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar tarefa' });
  }
});

// New route for dynamic AI tips
app.get('/api/ai/tips', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (user.subscription !== 'premium' || !process.env.OPENAI_API_KEY) {
      return res.status(403).json({ error: 'Recurso disponível apenas para usuários Premium' });
    }

    // Get user's current context
    const userTasks = await Task.find({ userId: req.user.userId }).sort({ createdAt: -1 }).limit(50);
    const pendingTasks = userTasks.filter(task => task.status === 'pending');
    const inProgressTasks = userTasks.filter(task => task.status === 'in-progress');
    const completedTasks = userTasks.filter(task => task.status === 'completed');
    const overdueTasks = userTasks.filter(task => 
      task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed'
    );

    // Analyze current situation
    const currentHour = new Date().getHours();
    const dayOfWeek = new Date().toLocaleDateString('pt-BR', { weekday: 'long' });
    
    const contextPrompt = `
Como especialista em produtividade, analise a situação atual do usuário e forneça dicas personalizadas:

Contexto atual:
- Hora: ${currentHour}h
- Dia: ${dayOfWeek}
- Tarefas pendentes: ${pendingTasks.length}
- Tarefas em progresso: ${inProgressTasks.length}
- Tarefas concluídas: ${completedTasks.length}
- Tarefas atrasadas: ${overdueTasks.length}

Tarefas mais urgentes:
${overdueTasks.slice(0, 3).map(task => `- ${task.title} (${task.priority})`).join('\n') || 'Nenhuma tarefa atrasada'}

Tarefas em progresso:
${inProgressTasks.slice(0, 3).map(task => `- ${task.title} (${task.priority})`).join('\n') || 'Nenhuma tarefa em progresso'}

Forneça exatamente 3 dicas estratégicas para este momento:
1. Uma dica de priorização
2. Uma dica de foco/concentração
3. Uma dica motivacional

Formato: Uma linha por dica, começando com emoji relevante.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{
        role: "system",
        content: "Você é um coach de produtividade que fornece dicas práticas e motivacionais baseadas na situação atual do usuário."
      }, {
        role: "user",
        content: contextPrompt
      }],
      max_tokens: 200,
      temperature: 0.8
    });
    
    const tips = completion.choices[0].message.content
      .split('\n')
      .filter(line => line.trim() && !line.match(/^\d+\./)) 
      .map(line => line.trim())
      .slice(0, 3);

    res.json({ 
      tips,
      context: {
        pendingTasks: pendingTasks.length,
        inProgressTasks: inProgressTasks.length,
        completedTasks: completedTasks.length,
        overdueTasks: overdueTasks.length,
        currentHour,
        dayOfWeek
      }
    });
  } catch (error) {
    console.log('Erro ao gerar dicas:', error.message);
    res.status(500).json({ error: 'Erro ao gerar dicas da IA' });
  }
});

app.delete('/api/tasks/:id', authenticateToken, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
    
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    
    res.json({ message: 'Tarefa deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar tarefa' });
  }
});

// Payment Routes
app.post('/api/create-checkout-session', authenticateToken, async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'brl',
          product_data: {
            name: 'TaskMaster AI Premium',
            description: 'Acesso a recursos avançados com IA'
          },
          unit_amount: 2990, // R$ 29,90
        },
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: `${req.headers.origin}/success`,
      cancel_url: `${req.headers.origin}/pricing`,
      client_reference_id: req.user.userId
    });

    res.json({ url: session.url });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar sessão de pagamento' });
  }
});

// Analytics for premium users
app.get('/api/analytics', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (user.subscription !== 'premium') {
      return res.status(403).json({ error: 'Recurso premium necessário' });
    }

    const tasks = await Task.find({ userId: req.user.userId });
    const analytics = {
      totalTasks: tasks.length,
      completedTasks: tasks.filter(t => t.status === 'completed').length,
      pendingTasks: tasks.filter(t => t.status === 'pending').length,
      highPriorityTasks: tasks.filter(t => t.priority === 'high').length,
      productivityScore: Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) || 0
    };

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao gerar analytics' });
  }
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;