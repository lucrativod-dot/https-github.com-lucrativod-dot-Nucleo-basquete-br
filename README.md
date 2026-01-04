
# Núcleo Basquete - App Oficial

O **Núcleo Basquete** é uma aplicação web progressiva (PWA) focada na metrificação de treinos, gamificação da evolução de atletas e educação esportiva de alta performance.

## 🏀 Funcionalidades

- **Gamificação (RPG):** Sistema de níveis (Novato a MVP), XP, Streak (dias seguidos) e Atributos Ninja (Ninjutsu, Taijutsu, etc).
- **Treinos Assistidos:** Check-in com câmera, cronômetro de exercícios e validação de séries.
- **MyPlayer Lab:** Criação de avatares estilizados usando IA Generativa.
- **Vision Board:** Geração de vídeos de jogadas ideais para visualização mental usando Google Veo.
- **Educação & Tutor IA:** Chatbot técnico e enciclopédia de movimentos.
- **Mapa de Quadras:** Localização de quadras e polos de basquete.
- **Panteão (Ranking):** Comparativo global de pontuação e constância.

## 🛠 Tecnologias Utilizadas

- **Frontend:** React 19, Tailwind CSS, Lucide Icons.
- **Backend/Baas:** Supabase (Auth & Database).
- **Inteligência Artificial:** Google Gemini API (Gemini 2.5 Flash, Gemini 3 Pro, Veo, Imagen).
- **Build Tool:** Vite (implícito).

## 🚀 Como Rodar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/nucleo-basquete.git
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as Variáveis de Ambiente:**
   Crie um arquivo `.env` na raiz e adicione sua chave da API do Google (necessária para as funções de IA):
   ```env
   API_KEY=sua_chave_google_gemini_aqui
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

## 📱 Estrutura do Projeto

- `/components`: Componentes visuais de cada tela (Lobby, Treino, Perfil, etc).
- `/services`: Integrações com Supabase e Gemini AI.
- `types.ts`: Definições de tipagem TypeScript.

---

Desenvolvido para elevar o nível do basquete nacional.
