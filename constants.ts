import { LeaderboardUser, LessonNode, QuizQuestion, Poem } from './types';

export const POEMS: Record<string, Poem> = {
  'jingyesi': {
    title: '静夜思',
    author: 'Li Bai (李白)',
    content: [
      '床前明月光',
      '疑是地上霜',
      '举头望明月',
      '低头思故乡'
    ],
    translation: "Bright moonlight before my bed, I suspect it is frost on the ground. I raise my head to gaze at the bright moon, I lower my head and think of my hometown."
  }
};

export const LESSON_PATH: LessonNode[] = [
  { id: '1', title: 'Basics: Li Bai', status: 'completed', icon: '🌙', stars: 3, totalStars: 3, position: 'center' },
  { id: '2', title: 'Nature Words', status: 'completed', icon: '🌸', stars: 2, totalStars: 3, position: 'left' },
  { id: '3', title: 'Emotions', status: 'active', icon: '❤️', stars: 0, totalStars: 3, position: 'center' },
  { id: '4', title: 'Tang Dynasty', status: 'locked', icon: '🏯', stars: 0, totalStars: 3, position: 'right' },
  { id: '5', title: 'Advanced Rhyme', status: 'locked', icon: '🎵', stars: 0, totalStars: 3, position: 'center' },
  { id: '6', title: 'Epic Tales', status: 'locked', icon: '⚔️', stars: 0, totalStars: 3, position: 'left' },
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { name: 'Nongcun Xiaowang', xp: 1250, avatar: 'https://picsum.photos/50/50?random=1' },
  { name: 'Chengshi Xiaowang', xp: 980, avatar: 'https://picsum.photos/50/50?random=2' },
  { name: 'You (Full Name)', xp: 500, avatar: 'https://picsum.photos/50/50?random=3', isCurrentUser: true },
  { name: 'Chengxiang Xiaowang', xp: 420, avatar: 'https://picsum.photos/50/50?random=4' },
];

export const SAMPLE_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'multiple-choice',
    prompt: 'Which word means "Moon"?',
    poemLine: '床前明月光 (Chuáng qián míng yuè guāng)',
    options: ['床 (Bed)', '月 (Moon)', '光 (Light)', '疑 (Suspect)'],
    correctAnswer: '月 (Moon)',
    explanation: '月 (Yuè) is the character for Moon.'
  },
  {
    id: 'q2',
    type: 'assemble',
    prompt: 'Assemble the line: "I suspect it is frost on the ground"',
    options: ['疑', '是', '地', '上', '霜'],
    correctAnswer: ['疑', '是', '地', '上', '霜'],
    explanation: '疑 (Suspect) 是 (Is) 地 (Ground) 上 (On) 霜 (Frost).'
  },
  {
    id: 'q3',
    type: 'fill-blank',
    prompt: 'Complete the poem.',
    poemLine: '举头望__月',
    options: ['明', '暗', '大', '圆'],
    correctAnswer: '明',
    explanation: '举头望明月 (Raise head to gaze at the bright moon).'
  }
];