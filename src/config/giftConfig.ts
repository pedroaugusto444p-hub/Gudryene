export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

/**
 * SUBSTITUIÇÃO FÁCIL DA IMAGEM DO COLAR:
 * Para usar uma fotografia real do colar que a Gudryene recebeu, basta colocar
 * a foto na pasta `public/` (ex: `public/meu-colar.jpg`) e alterar o caminho
 * abaixo para `"/meu-colar.jpg"`.
 */
export const GIFT_NECKLACE_IMAGE =
  'https://i.ibb.co/zWcsswwT/IMG-0224.jpg';

export const GIFT_NECKLACE_ALT =
  'Colar delicado com corrente fina dourada e pingente de lua crescente';

/**
 * TRILHA SONORA OPCIONAL (PIANO):
 * Caso deseje usar um arquivo de áudio autorizado (ex: `/piano-suave.mp3` na pasta `public/`),
 * basta informar o caminho abaixo. Se ficar vazio (''), o site reproduz uma melodia
 * instrumental delicada de piano gerada nativamente pelo navegador.
 */
export const CUSTOM_PIANO_AUDIO_URL = '';

/**
 * NÚMERO DO WHATSAPP PARA RECEBER AS RESPOSTAS:
 * Configurado com DDI + DDD (55 + 14 + 996308111).
 */
export const WHATSAPP_NUMBER = '5514996308111';

export function buildWhatsAppAnswersUrl(answers: Record<number, number>): string {
  const formattedLines = QUIZ_QUESTIONS.map((q, index) => {
    const selectedIndex = answers[q.id];
    const selectedText =
      selectedIndex !== undefined && q.options[selectedIndex]
        ? q.options[selectedIndex]
        : 'Não respondida';
    return `${index + 1}. ${q.question}\nR: ${selectedText}`;
  }).join('\n\n');

  const message = `Oi! Acabei de responder ao quiz "Uma surpresa para você" 🌙✨\n\nMinhas respostas:\n\n${formattedLines}`;
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  const baseUrl = cleanNumber ? `https://wa.me/${cleanNumber}` : 'https://wa.me/';

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export const WELCOME_COPY = {
  title: 'Uma surpresa para você',
  subtitle: 'Oi, Gudryene! 💛',
  paragraphs: [
    'Agora que você já recebeu seu presente, falta descobrir uma coisinha...',
    'O motivo pelo qual escolhi justamente esse colar para você.',
    'Antes de te contar, quero que responda algumas perguntinhas. Prometo que são fáceis! 😂',
  ],
  button: 'Descobrir o significado',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Gudryene, o que faz um momento simples se tornar especial?',
    options: [
      'A companhia de alguém.',
      'Uma boa conversa.',
      'Dar risadas sem motivo.',
      'Tudo isso junto.',
    ],
  },
  {
    id: 2,
    question: 'Qual dessas situações mais combina com a gente?',
    options: [
      'Conversar sobre qualquer assunto.',
      'Dar risadas de coisas sem sentido.',
      'Começar a rir sem nem saber o motivo.',
      'Todas as anteriores, com certeza! 😂',
    ],
  },
  {
    id: 3,
    question: 'O que você acha que torna um presente realmente especial?',
    options: [
      'O carinho de quem escolheu.',
      'O significado que ele carrega.',
      'A lembrança que ele representa.',
      'Ser presenteada sem precisar de uma data especial.',
    ],
  },
  {
    id: 4,
    question: 'Quando você olha para a lua, o que ela te transmite?',
    options: [
      'Tranquilidade.',
      'Delicadeza.',
      'Beleza nas pequenas coisas.',
      'Uma sensação difícil de explicar.',
    ],
  },
  {
    id: 5,
    question: 'Por que você acha que escolhi justamente um colar de lua para você?',
    options: [
      'Porque achei bonito.',
      'Porque combina comigo.',
      'Porque tem algum significado especial.',
      'Não faço ideia, mas agora quero saber! 😂',
    ],
  },
];

export const SUSPENSE_LINES = [
  '“Existem pessoas que chegam de um jeito inesperado...”',
  '“E, sem perceber, tornam os momentos mais leves e divertidos.”',
  '“Às vezes, são as pequenas coisas que fazem alguém se tornar especial.”',
  '“E foi pensando nisso que escolhi esse presente para você.”',
];

export const FINAL_MESSAGE = {
  title: 'Por que escolhi essa lua para você, Gudryene? 🌙',
  paragraphs: [
    'Eu gostei muito de te conhecer.',
    'Gosto da sua companhia, das nossas conversas e, principalmente, das nossas risadas à toa, daquelas que às vezes nem têm motivo, mas que acabam tornando qualquer momento mais divertido.',
    'Uma das coisas que mais gosto é essa leveza de estar com você.',
    'Escolhi esse colar de lua porque achei ele delicado, bonito e porque, de alguma forma, me fez lembrar de você.',
    'A lua tem uma beleza que não precisa chamar atenção para ser admirada. Ela ilumina a noite de um jeito tranquilo e especial.',
    'E, de certa forma, é assim que vejo a sua companhia. Você consegue tornar momentos simples mais leves e especiais, muitas vezes sem nem perceber.',
    'Não precisei de uma data especial para te presentear. Simplesmente tive vontade de fazer um carinho e te dar algo que pudesse guardar.',
    'Espero que, sempre que olhar para essa pequena lua, você se lembre das nossas conversas, das nossas risadas à toa e do quanto eu gostei de te conhecer.',
  ],
  closingHighlight:
    'Que essa pequena lua te faça lembrar que, às vezes, as melhores coisas da vida estão nas companhias que fazem a gente rir sem motivo. 💛',
  signature: 'Com carinho, especialmente para você, Gudryene.',
};

export const CLOSING_COPY = {
  phrase: '“Agora você já sabe o significado da sua lua.” 🌙',
  readAgainButton: 'Ler novamente',
  restartButton: 'Reiniciar experiência',
};
