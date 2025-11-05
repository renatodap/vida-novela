import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

interface QuestionnaireAnswers {
  genero?: string;
  protagonista?: string;
  conflito?: string;
  climax?: string;
  desfecho?: string;
}

export async function POST(request: NextRequest) {
  try {
    // Initialize OpenRouter client (uses OpenAI SDK)
    const openrouter = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: process.env.OPENROUTER_API_KEY,
      defaultHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
        'X-Title': 'Minha Vida É Uma Novela',
      },
    });

    const { answers }: { answers: QuestionnaireAnswers } = await request.json();

    // Validate answers
    if (!answers || !answers.genero) {
      return NextResponse.json(
        { error: 'Respostas incompletas' },
        { status: 400 }
      );
    }

    // Build the prompt based on answers
    const systemPrompt = `Você é um roteirista experiente especializado em criar mini-novelas envolventes para redes sociais brasileiras.

Baseado nas informações do usuário, crie um roteiro de 4 cenas para uma mini-novela de aproximadamente 2 minutos.

Cada cena deve:
- Ser filmada em 20-30 segundos (uma pessoa falando para a câmera)
- Ter diálogos naturais em português brasileiro coloquial
- Ser fácil de gravar (pessoa falando diretamente para câmera, sem necessidade de cortes ou locações diferentes)
- Seguir uma estrutura narrativa clara (Setup → Desenvolvimento → Clímax → Resolução)
- Ter entre 3-4 pontos principais que a pessoa deve mencionar

Adapte o tom ao gênero escolhido:
- Comédia: leve, engraçado, timing cômico, piadas e situações absurdas
- Drama: emocional, profundo, impactante, momentos de reflexão
- Aventura: energético, empolgante, dinâmico, cheio de ação
- Romance: romântico, sincero, tocante, emotivo

Retorne APENAS um JSON válido (sem markdown, sem \`\`\`) no seguinte formato:
{
  "genre": "gênero escolhido",
  "scenes": [
    {
      "sceneNumber": 1,
      "title": "Título da Cena 1",
      "content": ["Ponto 1 a mencionar", "Ponto 2 a mencionar", "Ponto 3 a mencionar"],
      "tone": "Tom emocional (ex: Empolgado, Reflexivo, Divertido)"
    },
    // ... mais 3 cenas
  ]
}`;

    const userPrompt = `Crie um roteiro baseado nestas informações:

Gênero: ${answers.genero}
Protagonista: ${answers.protagonista}
Conflito principal: ${answers.conflito}
Momento decisivo: ${answers.climax}
Desfecho: ${answers.desfecho}

Lembre-se:
- 4 cenas de 20-30 segundos cada
- Pessoa falando diretamente para câmera
- Linguagem natural e coloquial brasileira
- Seguir o tom do gênero "${answers.genero}"
- RETORNE APENAS O JSON, SEM TEXTO ADICIONAL`;

    // Call OpenRouter API with Claude 3.5 Sonnet
    const completion = await openrouter.chat.completions.create({
      model: 'anthropic/claude-3.5-sonnet',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 2000,
    });

    const responseText = completion.choices[0]?.message?.content || '';

    // Parse the JSON response
    let scriptData;
    try {
      // Remove any markdown code blocks if present
      const cleanedResponse = responseText
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();

      scriptData = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Response:', responseText);

      // Return a fallback script if parsing fails
      scriptData = createFallbackScript(answers);
    }

    return NextResponse.json(scriptData);
  } catch (error) {
    console.error('Script generation error:', error);
    return NextResponse.json(
      { error: 'Erro ao gerar roteiro' },
      { status: 500 }
    );
  }
}

// Fallback script generator in case API fails
function createFallbackScript(answers: QuestionnaireAnswers) {
  return {
    genre: answers.genero || 'Drama',
    scenes: [
      {
        sceneNumber: 1,
        title: 'A Apresentação',
        content: [
          `Olá! Minha história é sobre ${answers.protagonista?.toLowerCase() || 'mim'}`,
          `Tudo começou quando ${answers.conflito || 'algo inesperado aconteceu'}`,
          'E isso mudou completamente minha vida...',
        ],
        tone: 'Intrigante',
      },
      {
        sceneNumber: 2,
        title: 'O Desenvolvimento',
        content: [
          'As coisas foram ficando cada vez mais intensas',
          'Eu não sabia como lidar com a situação',
          'Mas então algo aconteceu...',
        ],
        tone: 'Tenso',
      },
      {
        sceneNumber: 3,
        title: 'O Momento Decisivo',
        content: [
          `Foi quando ${answers.climax || 'tudo mudou'}`,
          'Eu tive que tomar uma decisão difícil',
          'E escolhi...',
        ],
        tone: 'Dramático',
      },
      {
        sceneNumber: 4,
        title: 'O Desfecho',
        content: [
          `No final, ${answers.desfecho?.toLowerCase() || 'aprendi algo importante'}`,
          'E hoje posso dizer que...',
          'Esta é a minha história!',
        ],
        tone: 'Reflexivo',
      },
    ],
  };
}
