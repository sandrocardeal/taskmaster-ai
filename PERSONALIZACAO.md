# 🎨 Guia de Personalização - TaskMaster AI

Este guia mostra como personalizar completamente o visual e funcionalidades do TaskMaster AI para criar sua própria versão única.

## 🎯 Opções de Personalização Disponíveis

### 1. 🌈 **Esquema de Cores**

#### Cores Primárias (Azul por padrão)
Edite `client/tailwind.config.js` para alterar as cores principais:

```javascript
primary: {
  50: '#eff6ff',   // Azul muito claro
  100: '#dbeafe',  // Azul claro
  200: '#bfdbfe',  // Azul médio claro
  300: '#93c5fd',  // Azul médio
  400: '#60a5fa',  // Azul
  500: '#3b82f6',  // Azul padrão
  600: '#2563eb',  // Azul escuro (mais usado)
  700: '#1d4ed8',  // Azul muito escuro
  800: '#1e40af',  // Azul profundo
  900: '#1e3a8a',  // Azul mais escuro
},
```

#### 🔥 **Temas Alternativos Prontos**

**Tema Roxo/Violeta:**
```javascript
primary: {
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
},
```

**Tema Verde/Natureza:**
```javascript
primary: {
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
},
```

**Tema Laranja/Energia:**
```javascript
primary: {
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
},
```

**Tema Rosa/Moderno:**
```javascript
primary: {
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
},
```

### 2. 🖋️ **Tipografia**

#### Alterar Fonte Principal
Em `client/tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Poppins', 'system-ui', 'sans-serif'], // Fonte moderna
  // ou
  sans: ['Roboto', 'system-ui', 'sans-serif'],   // Fonte clean
  // ou
  sans: ['Montserrat', 'system-ui', 'sans-serif'], // Fonte elegante
},
```

Lembre-se de adicionar a fonte no `client/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### 3. 🎭 **Personalização da Marca**

#### Logo e Nome
1. **Alterar nome da aplicação** em todos os arquivos:
   - Substitua "TaskMaster AI" por seu nome
   - Arquivos principais: `Landing.jsx`, `Login.jsx`, `Register.jsx`, `Navbar.jsx`

2. **Criar logo personalizado:**
   - Substitua o ícone `CheckSquare` por seu logo
   - Use SVG para melhor qualidade

#### Exemplo de Logo Personalizado:
```jsx
// Em vez de:
<CheckSquare className="w-7 h-7 text-white" />

// Use:
<svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
  {/* Seu SVG aqui */}
</svg>
```

### 4. 🎨 **Temas Escuros**

Adicione suporte a tema escuro em `tailwind.config.js`:

```javascript
module.exports = {
  darkMode: 'class', // Habilita modo escuro
  theme: {
    extend: {
      colors: {
        // Cores para modo escuro
        dark: {
          bg: '#0f172a',
          card: '#1e293b',
          text: '#f1f5f9',
        }
      }
    }
  }
}
```

### 5. 🎪 **Animações Personalizadas**

Adicione novas animações em `tailwind.config.js`:

```javascript
animation: {
  'fade-in': 'fadeIn 0.5s ease-in-out',
  'slide-up': 'slideUp 0.3s ease-out',
  'bounce-in': 'bounceIn 0.6s ease-out',
  'pulse-slow': 'pulse 3s infinite',
  'wiggle': 'wiggle 1s ease-in-out infinite',
},
keyframes: {
  wiggle: {
    '0%, 100%': { transform: 'rotate(-3deg)' },
    '50%': { transform: 'rotate(3deg)' },
  }
}
```

### 6. 📱 **Layouts Alternativos**

#### Sidebar Layout
Crie um layout com sidebar lateral em vez do navbar superior:

```jsx
// Novo componente Sidebar.jsx
const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg">
      {/* Conteúdo da sidebar */}
    </div>
  );
};
```

#### Dashboard em Cards
Altere o layout do dashboard para usar cards maiores:

```jsx
// Em Dashboard.jsx, altere o grid
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
  {/* Cards das tarefas */}
</div>
```

### 7. 🎯 **Funcionalidades Personalizadas**

#### Adicionar Categorias de Tarefas
1. **No backend** (`server.js`), adicione ao schema:
```javascript
category: {
  type: String,
  enum: ['trabalho', 'pessoal', 'estudos', 'saude'],
  default: 'pessoal'
}
```

2. **No frontend**, adicione seletor de categoria:
```jsx
<select className="input">
  <option value="trabalho">Trabalho</option>
  <option value="pessoal">Pessoal</option>
  <option value="estudos">Estudos</option>
  <option value="saude">Saúde</option>
</select>
```

#### Tags Personalizadas
Adicione sistema de tags:
```javascript
// No schema da tarefa
tags: [{
  type: String,
  trim: true
}]
```

### 8. 💰 **Personalizar Preços**

Em `Pricing.jsx`, altere os valores:

```jsx
// Plano Premium
<div className="text-center mb-6">
  <span className="text-4xl font-bold text-gray-900">R$ 19,90</span>
  <span className="text-gray-600">/mês</span>
</div>
```

### 9. 🌍 **Internacionalização**

#### Criar arquivo de idiomas:
```javascript
// client/src/locales/pt.js
export const pt = {
  dashboard: {
    title: 'Painel de Controle',
    addTask: 'Adicionar Tarefa',
    // ...
  }
};

// client/src/locales/en.js
export const en = {
  dashboard: {
    title: 'Dashboard',
    addTask: 'Add Task',
    // ...
  }
};
```

### 10. 🎨 **Componentes Personalizados**

#### Botões com Gradiente
```css
/* Em index.css */
.btn-gradient {
  @apply bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600;
}
```

#### Cards com Glassmorphism
```css
.glass-card {
  @apply backdrop-blur-md bg-white/30 border border-white/20 rounded-xl shadow-xl;
}
```

## 🚀 **Exemplos de Personalização Rápida**

### Tema "Produtividade Zen" (Verde + Minimalista)
1. Altere cores primárias para verde
2. Use fonte Poppins
3. Adicione mais espaçamento
4. Use ícones mais suaves

### Tema "Corporativo" (Azul Escuro + Formal)
1. Use azul navy como primário
2. Fonte Roboto
3. Layout mais estruturado
4. Cores mais conservadoras

### Tema "Criativo" (Gradientes + Colorido)
1. Use gradientes em botões
2. Cores vibrantes
3. Animações mais dinâmicas
4. Layout assimétrico

## 📋 **Checklist de Personalização**

- [ ] Alterar esquema de cores
- [ ] Personalizar logo e nome
- [ ] Ajustar tipografia
- [ ] Modificar preços
- [ ] Adicionar funcionalidades extras
- [ ] Testar responsividade
- [ ] Configurar tema escuro (opcional)
- [ ] Adicionar animações personalizadas
- [ ] Personalizar textos e copy
- [ ] Configurar domínio próprio

## 🎯 **Dicas Importantes**

1. **Sempre teste** as mudanças em diferentes dispositivos
2. **Mantenha consistência** no design
3. **Considere acessibilidade** (contraste, tamanhos)
4. **Backup** antes de grandes mudanças
5. **Documente** suas personalizações

---

**Pronto para criar sua versão única do TaskMaster AI! 🚀**

Para aplicar qualquer personalização, edite os arquivos mencionados e reinicie o servidor de desenvolvimento com `npm run dev`.