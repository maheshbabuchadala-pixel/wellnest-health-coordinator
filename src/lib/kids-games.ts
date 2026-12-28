export type GameId = 'memory' | 'maths' | 'logic';
export const animals = ['🦊', '🐸', '🐼', '🦁', '🐨', '🐙', '🦋', '🐢'];
export function shuffled<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = result[i]; const b = result[j];
    if (a !== undefined && b !== undefined) { result[i] = b; result[j] = a; }
  }
  return result;
}
export type MemoryState = { deck: string[]; flipped: number[]; matched: number[]; moves: number };
export function flipCard(state: MemoryState, index: number): MemoryState {
  if (!state.deck[index] || state.flipped.length === 2 || state.flipped.includes(index) || state.matched.includes(index)) return state;
  const flipped = [...state.flipped, index];
  if (flipped.length < 2) return { ...state, flipped };
  const [first, second] = flipped;
  if (first !== undefined && second !== undefined && state.deck[first] === state.deck[second]) {
    return { ...state, flipped: [], matched: [...state.matched, first, second], moves: state.moves + 1 };
  }
  return { ...state, flipped, moves: state.moves + 1 };
}
export type Question = { prompt: string; options: number[]; answer: number; explanation: string };
export function mathsQuestions(random: () => number = Math.random): Question[] {
  return Array.from({ length: 5 }, (_, i) => {
    const a = 3 + Math.floor(random() * 10); const b = 2 + Math.floor(random() * 8);
    const multiply = i % 2 === 0;
    const answer = multiply ? a * b : a * b + b;
    return { prompt: multiply ? `${a} × ${b} = ?` : `${a * b} + ${b} = ?`, answer,
      options: shuffled([answer, answer + b, answer - 1, answer + 1], random),
      explanation: multiply ? `${a} groups of ${b} make ${answer}.` : `Add ${b} to ${a * b} to get ${answer}.` };
  });
}
export const logicQuestions: Question[] = [
  { prompt: '3, 6, 9, 12, ?', options: [14, 15, 18, 21], answer: 15, explanation: 'Add 3 each time: 12 + 3 = 15.' },
  { prompt: '2, 4, 8, 16, ?', options: [20, 24, 32, 30], answer: 32, explanation: 'Double each number: 16 × 2 = 32.' },
  { prompt: '1, 4, 9, 16, ?', options: [20, 25, 24, 36], answer: 25, explanation: 'These are square numbers: 1², 2², 3², 4², then 5² = 25.' },
  { prompt: '40, 35, 30, 25, ?', options: [15, 22, 20, 10], answer: 20, explanation: 'Subtract 5 each time: 25 − 5 = 20.' },
  { prompt: '1, 1, 2, 3, 5, ?', options: [6, 7, 8, 10], answer: 8, explanation: 'Add the previous two numbers: 3 + 5 = 8.' },
];
export function earnBadge(completed: GameId[], game: GameId): GameId[] {
  return completed.includes(game) ? completed : [...completed, game];
}