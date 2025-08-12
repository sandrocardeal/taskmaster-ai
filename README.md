# TaskMaster AI - Plataforma Inteligente de Gerenciamento de Tarefas

## 📋 Sobre o Projeto

TaskMaster AI é uma aplicação web inovadora que combina gerenciamento de tarefas com inteligência artificial para maximizar sua produtividade. A plataforma oferece sugestões inteligentes, analytics avançados e um sistema de monetização através de assinaturas premium.

## 🚀 Funcionalidades

### Versão Gratuita
- ✅ Gerenciamento básico de tarefas
- ✅ Criação, edição e exclusão de tarefas
- ✅ Sistema de prioridades
- ✅ Interface moderna e responsiva
- ✅ Autenticação segura

### Versão Premium
- 🤖 **Sugestões com IA**: Receba recomendações inteligentes para otimizar suas tarefas
- 📊 **Analytics Avançados**: Relatórios detalhados sobre produtividade e tendências
- 📈 **Insights Personalizados**: Análise de padrões de trabalho
- ♾️ **Tarefas Ilimitadas**: Sem limitações na quantidade de tarefas
- 📱 **Suporte Prioritário**: Atendimento exclusivo

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticação
- **Stripe** - Processamento de pagamentos
- **OpenAI API** - Inteligência artificial
- **bcryptjs** - Criptografia de senhas

### Frontend
- **React** - Biblioteca JavaScript
- **Vite** - Build tool
- **React Router** - Roteamento
- **Tailwind CSS** - Framework CSS
- **Axios** - Cliente HTTP
- **React Hot Toast** - Notificações
- **Lucide React** - Ícones
- **Recharts** - Gráficos e visualizações

## 📦 Instalação e Configuração

### Pré-requisitos
- Node.js (versão 16 ou superior)
- MongoDB (local ou MongoDB Atlas)
- Conta no OpenAI (para IA)
- Conta no Stripe (para pagamentos)

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd taskmaster-ai
```

### 2. Configuração do Backend

```bash
# Instalar dependências do backend
npm install

# Copiar arquivo de ambiente
cp .env.example .env
```

### 3. Configurar variáveis de ambiente

Edite o arquivo `.env` com suas credenciais:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/taskmaster-ai

# JWT Secret (gere uma chave segura)
JWT_SECRET=sua-chave-jwt-super-secreta

# OpenAI API
OPENAI_API_KEY=sk-sua-chave-openai

# Stripe
STRIPE_SECRET_KEY=sk_test_sua-chave-stripe
STRIPE_WEBHOOK_SECRET=whsec_sua-webhook-secret
STRIPE_PRICE_ID=price_seu-price-id-premium

# Server
PORT=3000
NODE_ENV=development

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 4. Configuração do Frontend

```bash
# Navegar para pasta do cliente
cd client

# Instalar dependências
npm install
```

### 5. Configurar Stripe

1. Acesse [Stripe Dashboard](https://dashboard.stripe.com)
2. Crie um produto "Premium Subscription"
3. Configure o preço (ex: R$ 29,90/mês)
4. Copie o `price_id` para o arquivo `.env`
5. Configure o webhook endpoint: `http://localhost:3000/api/stripe/webhook`

### 6. Configurar OpenAI

1. Acesse [OpenAI Platform](https://platform.openai.com)
2. Crie uma API key
3. Adicione a chave no arquivo `.env`

## 🚀 Executando a Aplicação

### Desenvolvimento

```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### Produção

```bash
# Build do frontend
cd client
npm run build

# Voltar para raiz e iniciar servidor
cd ..
npm start
```

A aplicação estará disponível em:
- **Frontend**: http://localhost:5173 (desenvolvimento)
- **Backend**: http://localhost:3000
- **Produção**: http://localhost:3000 (serve frontend e backend)

## 💰 Modelo de Monetização

### Plano Gratuito
- Até 50 tarefas
- Funcionalidades básicas
- Suporte por email

### Plano Premium - R$ 29,90/mês
- Tarefas ilimitadas
- Sugestões com IA
- Analytics avançados
- Insights personalizados
- Suporte prioritário
- Exportação de relatórios

## 📊 Estrutura do Projeto

```
taskmaster-ai/
├── server.js              # Servidor principal
├── package.json           # Dependências backend
├── .env.example          # Exemplo de variáveis
├── client/               # Frontend React
│   ├── src/
│   │   ├── pages/        # Páginas da aplicação
│   │   ├── components/   # Componentes reutilizáveis
│   │   ├── App.jsx       # Componente principal
│   │   └── main.jsx      # Ponto de entrada
│   ├── package.json      # Dependências frontend
│   └── vite.config.js    # Configuração Vite
└── README.md             # Este arquivo
```

## 🔒 Segurança

- Autenticação JWT
- Senhas criptografadas com bcrypt
- Validação de dados no backend
- CORS configurado
- Variáveis de ambiente para credenciais
- Webhook do Stripe com verificação de assinatura

## 📈 Analytics e Métricas

O sistema coleta métricas importantes para o negócio:
- Taxa de conversão gratuito → premium
- Tempo médio de conclusão de tarefas
- Padrões de uso da IA
- Retenção de usuários
- Receita recorrente mensal (MRR)

## 🎯 Roadmap

### Versão 2.0
- [ ] Aplicativo mobile (React Native)
- [ ] Colaboração em equipe
- [ ] Integrações (Google Calendar, Slack)
- [ ] Modo offline
- [ ] Temas personalizáveis

### Versão 3.0
- [ ] IA mais avançada (GPT-4)
- [ ] Automação de tarefas
- [ ] API pública
- [ ] Marketplace de plugins
- [ ] Planos empresariais

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

- **Email**: suporte@taskmaster.com
- **Discord**: [Servidor da Comunidade]
- **Documentação**: [Link da documentação]

## 🎉 Agradecimentos

- OpenAI pela API de IA
- Stripe pelo sistema de pagamentos
- Comunidade React e Node.js
- Todos os contribuidores

---

**Desenvolvido com ❤️ para aumentar sua produtividade!**