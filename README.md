# Minha Vida É Uma Novela 🎬

Uma plataforma de IA que transforma histórias de vida em mini novelas para o Kwai.

## 🌟 Sobre o Projeto

"Minha Vida É Uma Novela" é uma aplicação web que permite aos usuários criar mini novelas personalizadas através de um processo simples:

1. **Responder 5 perguntas** sobre sua história
2. **Receber um roteiro** gerado por IA (Claude 3.5 Sonnet)
3. **Gravar 4 cenas** rápidas no celular
4. **Baixar a novela** editada e pronta para o Kwai

## 🚀 Tecnologias

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **TailwindCSS**
- **OpenRouter API** (Claude 3.5 Sonnet)
- **ffmpeg** para processamento de vídeo
- **Zustand** para gerenciamento de estado

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn
- ffmpeg instalado (para processamento de vídeo)
- Chave de API do OpenRouter

### Instalar ffmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows:**
Baixe de [ffmpeg.org](https://ffmpeg.org/download.html)

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd vida-novela
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` e adicione sua chave do OpenRouter:
```env
OPENROUTER_API_KEY=your_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. (Opcional) Adicione músicas de fundo:
- Coloque arquivos `upbeat.mp3` e `emotional.mp3` em `/public/music/`
- Veja `/public/music/README.md` para mais detalhes

## 🎮 Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 🏗️ Build para Produção

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
vida-novela/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── questionnaire/              # Questionário chatbot
│   ├── script/                     # Exibição do roteiro
│   ├── filming/                    # Instruções de gravação
│   ├── upload/                     # Upload de vídeos
│   ├── processing/                 # Processamento
│   ├── download/                   # Download do vídeo final
│   └── api/
│       ├── generate-script/        # API OpenRouter
│       ├── upload-video/           # Upload de vídeos
│       └── process-videos/         # Processamento ffmpeg
├── components/
│   ├── ChatMessage.tsx             # Mensagens do chat
│   ├── LoadingAnimation.tsx        # Animação de loading
│   ├── ProgressBar.tsx             # Barra de progresso
│   ├── ScriptCard.tsx              # Card de cena
│   └── VideoUploadZone.tsx         # Zona de upload
├── lib/
│   └── store.ts                    # Zustand state management
└── public/
    ├── music/                      # Músicas de fundo
    ├── uploads/                    # Vídeos enviados (criado automaticamente)
    └── outputs/                    # Vídeos finais (criado automaticamente)
```

## 🎨 Fluxo da Aplicação

1. **Landing Page** (`/`)
   - Apresentação da campanha
   - CTA para começar

2. **Questionário** (`/questionnaire`)
   - 5 perguntas sobre a história
   - Interface chatbot
   - Perguntas: Gênero, Protagonista, Conflito, Clímax, Desfecho

3. **Roteiro** (`/script`)
   - Geração por IA (Claude 3.5 Sonnet)
   - 4 cenas estruturadas
   - Orientações de tom emocional

4. **Instruções** (`/filming`)
   - Dicas de gravação
   - Boas práticas

5. **Upload** (`/upload`)
   - 4 zonas de upload
   - Validação de vídeos
   - Preview

6. **Processamento** (`/processing`)
   - Concatenação de vídeos
   - Adição de música
   - Animação de progresso

7. **Download** (`/download`)
   - Preview do vídeo final
   - Download
   - Instruções de compartilhamento no Kwai

## 🔑 Configuração do OpenRouter

1. Crie uma conta em [OpenRouter.ai](https://openrouter.ai/)
2. Obtenha sua chave de API
3. Adicione créditos à sua conta
4. Configure no `.env`

O modelo usado é `anthropic/claude-3.5-sonnet` para geração de roteiros.

## 📝 Limitações e TODOs

### Implementado
✅ Questionário completo
✅ Geração de roteiro por IA
✅ Upload de vídeos com validação
✅ Processamento com ffmpeg
✅ Interface mobile-first
✅ Gerenciamento de estado

### Placeholders (para produção)
- **Google Drive**: Atualmente usa armazenamento local. Para produção, implementar upload para Google Drive
- **Músicas**: Usuário precisa adicionar arquivos MP3 próprios
- **Limpeza**: Vídeos são deletados após 1 hora (ajustar para produção)

## 🎯 Especificações de Vídeo

- **Formato**: MP4, MOV ou WEBM
- **Tamanho máximo**: 100MB por vídeo
- **Duração máxima**: 30 segundos por cena
- **Orientação**: Vertical (portrait)
- **Qualidade final**: 720p

## 🚀 Deploy

### Vercel (Recomendado)

1. Faça push para GitHub
2. Conecte repositório no Vercel
3. Configure variáveis de ambiente
4. Deploy!

**Importante**:
- Adicione `OPENROUTER_API_KEY` nas variáveis de ambiente
- Configure ffmpeg no ambiente de produção
- Considere usar serviço de armazenamento externo (S3, Google Drive)

## 🎨 Design

- **Gradiente principal**: Orange → Purple → Blue
- **Cor de destaque**: Gold (#FFD700)
- **Tipografia**: Sans-serif, clara e legível
- **Animações**: Suaves, 300ms
- **Mobile-first**: Responsivo desde 320px

## 📄 Licença

Este projeto é parte da campanha Kwai "Minha Vida É Uma Novela".

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no GitHub.

---

Feito com ❤️ para a campanha Kwai
