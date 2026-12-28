import { describe, expect, it } from 'vitest';
import { animals, earnBadge, flipCard, logicQuestions, mathsQuestions, shuffled, type MemoryState } from '@/lib/kids-games';
describe('Children’s game rules', () => {
  const state: MemoryState = { deck: ['🦊', '🐸', '🦊', '🐸'], flipped: [], matched: [], moves: 0 };
  it('creates exactly eight animal pairs', () => { const deck = shuffled([...animals, ...animals]); expect(deck).toHaveLength(16); for (const animal of animals) expect(deck.filter(a => a === animal)).toHaveLength(2); });
  it('matches two equal cards and counts one move', () => { const result = flipCard(flipCard(state, 0), 2); expect(result.matched).toEqual([0, 2]); expect(result.moves).toBe(1); expect(result.flipped).toEqual([]); });
  it('does not match different animals or allow a third flip', () => { const result = flipCard(flipCard(state, 0), 1); expect(result.matched).toEqual([]); expect(flipCard(result, 2)).toBe(result); });
  it('cannot earn a pair by clicking the same card twice', () => { const once = flipCard(state, 0); expect(flipCard(once, 0)).toBe(once); });
  it('matched cards cannot increase the score again', () => { const result = flipCard(flipCard(state, 0), 2); expect(flipCard(result, 0)).toBe(result); });
  it('generates five maths puzzles with one correct option each', () => { const questions = mathsQuestions(() => 0.5); expect(questions).toHaveLength(5); expect(questions[0]?.answer).toBe(48); expect(questions[1]?.answer).toBe(54); for (const q of questions) { expect(new Set(q.options).size).toBe(4); expect(q.options.filter(n => n === q.answer)).toHaveLength(1); } });
  it('uses correct pattern answers', () => { expect(logicQuestions.map(q => q.answer)).toEqual([15, 32, 25, 20, 8]); for (const q of logicQuestions) expect(q.options.filter(n => n === q.answer)).toHaveLength(1); });
  it('awards only one badge per completed game', () => { const once = earnBadge([], 'memory'); expect(earnBadge(once, 'memory')).toEqual(['memory']); expect(earnBadge(once, 'maths')).toEqual(['memory', 'maths']); });
});