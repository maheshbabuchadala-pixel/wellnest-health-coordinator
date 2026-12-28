import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Compass, Heart, Lightbulb, RotateCcw, ShieldCheck, Sparkles, Star, Trophy } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { animals, earnBadge, flipCard, logicQuestions, mathsQuestions, shuffled, type GameId, type MemoryState, type Question } from '@/lib/kids-games';

const games: { id: GameId; title: string; category: string; description: string; icon: string; className: string; skill: string }[] = [
  { id: 'memory', title: 'Wild match', category: 'MEMORY', description: 'A forest full of friends. Can you find all eight pairs?', icon: '🦊', className: 'wp-peach', skill: 'Memory & focus' },
  { id: 'maths', title: 'Number galaxy', category: 'MATHS', description: 'Fuel your rocket with five brain-boosting maths puzzles.', icon: '🚀', className: 'wp-lilac', skill: 'Maths & confidence' },
  { id: 'logic', title: 'Pattern explorers', category: 'LOGIC', description: 'Follow the clues and discover what comes next.', icon: '🔎', className: 'wp-mint', skill: 'Logic & problem solving' },
];
export function KidsGames() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<GameId | null>(null);
  const [completed, setCompleted] = useState<GameId[]>([]);
  const [parents, setParents] = useState(false);
  const [memory, setMemory] = useState<MemoryState>({ deck: [], flipped: [], matched: [], moves: 0 });
  const [questions, setQuestions] = useState<Question[]>([]);
  const [round, setRound] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  useEffect(() => setReady(true), []);
  const current = games.find(g => g.id === active);
  const question = questions[round];
  const correct = answer !== null && answer === question?.answer;
  function start(id: GameId) {
    setActive(id); setFinished(false); setRound(0); setAnswer(null);
    if (id === 'memory') setMemory({ deck: shuffled([...animals, ...animals]), flipped: [], matched: [], moves: 0 });
    else setQuestions(id === 'maths' ? mathsQuestions() : shuffled(logicQuestions));
  }
  function complete(id: GameId) { setFinished(true); setCompleted(prev => earnBadge(prev, id)); }
  function flip(index: number) {
    const next = flipCard(memory, index); setMemory(next);
    if (next.matched.length === 16 && active) complete(active);
  }
  function nextRound() {
    if (!correct || !active) return;
    if (round === questions.length - 1) complete(active);
    else { setRound(round + 1); setAnswer(null); }
  }
  return <div className="wonderplay" data-testid={ready ? 'games-ready' : 'games-loading'}>
    <header className="wp-header">
      <a className="wp-wordmark" href="#" onClick={e => { e.preventDefault(); setActive(null); }} aria-label="Wonderplay home">wonderplay<span className="wp-wordmark-dot">.</span></a>
      <div className="wp-header-actions"><span className="wp-age">Made for ages 8–12</span><button className="wp-parent-btn" onClick={() => setParents(true)}><ShieldCheck size={17} /> For grown-ups</button></div>
    </header>
    <main className="wp-main">
      {!active ? <>
        <section className="wp-hero">
          <div className="wp-hero-copy"><div className="wp-eyebrow"><span /> SMALL GAMES. BIG POSSIBILITIES.</div><h1>A little play.<br />A big <span>discovery.</span></h1><p>For curious minds and brilliant little ideas.<br className="hidden sm:block" /> Pick an adventure. Let your imagination lead.</p><button disabled={!ready} className="wp-button" onClick={() => start('memory')}>Let’s play <ArrowRight size={20} /></button><div className="wp-hero-note"><ShieldCheck size={16} /> No sign-up. No ads in these games. Just play.</div></div>
          <div className="wp-hero-art" aria-hidden="true"><span className="wp-art-spark wp-spark-one">✦</span><span className="wp-art-spark wp-spark-two">✧</span><span className="wp-art-orbit" /><div className="wp-art-card wp-art-card-one"><span>🦊</span><small>stay curious</small></div><div className="wp-art-card wp-art-card-two"><span>✦</span><small>you’ve got this!</small></div><div className="wp-art-card wp-art-card-three"><span>🚀</span></div><span className="wp-art-doodle">↗</span><span className="wp-art-pill"><Sparkles size={15} /> A world of wonder</span></div>
        </section>
        <section aria-labelledby="adventures-title" className="wp-adventures"><div className="wp-section-heading"><div><div className="wp-eyebrow">YOUR NEXT LITTLE ADVENTURE</div><h2 id="adventures-title">What shall we play?</h2></div><span className="wp-count">3 games · endless curiosity</span></div>
          <div className="wp-game-grid">{games.map((game, i) => <article key={game.id} className="wp-game-card"><button disabled={!ready} className={`wp-game-art ${game.className}`} onClick={() => start(game.id)} aria-label={`Play ${game.title}`}><span className="wp-art-number">0{i + 1}</span><span className="wp-game-emoji" aria-hidden="true">{game.icon}</span><span className="wp-art-small-star" aria-hidden="true">✧</span><span className="wp-play-circle"><ArrowRight size={22} /></span></button><div className="wp-game-copy"><div className="wp-category">{game.category}{completed.includes(game.id) && <span><Check size={13} /> Badge earned</span>}</div><h3>{game.title}</h3><p>{game.description}</p><div className="wp-game-bottom"><span>{game.skill}</span><button disabled={!ready} onClick={() => start(game.id)} aria-label={`Start ${game.title}`}><ArrowRight size={20} /></button></div></div></article>)}</div>
        </section>
        <section className="wp-progress"><div className="wp-progress-icon"><Trophy size={26} /></div><div><h2>Little wins, big smiles.</h2><p>{completed.length ? `You’ve earned ${completed.length} of 3 explorer badges. Keep discovering!` : 'Finish an adventure to earn your first explorer badge.'}</p><small>Badges last for this visit. Refreshing starts a fresh adventure.</small></div><div className="wp-badges" aria-label={`${completed.length} of 3 badges earned`}>{games.map(g => <span key={g.id} className={completed.includes(g.id) ? 'wp-badge wp-badge-earned' : 'wp-badge'} aria-label={`${g.title}: ${completed.includes(g.id) ? 'earned' : 'not yet earned'}`}><Star size={25} fill={completed.includes(g.id) ? 'currentColor' : 'none'} /></span>)}</div></section>
        <div className="wp-values"><span><Heart size={18} /> Kind to little minds</span><span><Compass size={18} /> Learn at your own pace</span><span><ShieldCheck size={18} /> No public chat or purchases</span></div>
      </> : <section className="wp-play-area">
        <div className="wp-play-header"><button className="wp-back" onClick={() => setActive(null)}><ArrowLeft size={18} /> All games</button><button className="wp-back" onClick={() => start(active)}><RotateCcw size={17} /> Restart</button></div>
        {finished ? <div className="wp-finished"><span className="wp-win-icon" aria-hidden="true">🏆</span><div className="wp-eyebrow">ADVENTURE COMPLETE</div><h1>Brilliant exploring!</h1><p>You earned your {current?.title} badge.{active === 'memory' && ` All 8 pairs found in ${memory.moves} moves.`}</p><p>Take a stretch, then choose your next adventure.</p><div className="wp-finish-actions"><button className="wp-button" onClick={() => setActive(null)}>Explore more games <ArrowRight size={18} /></button><button className="wp-back" onClick={() => start(active)}>Play again</button></div></div> : <>
          <div className="wp-game-heading"><div className="wp-eyebrow">{current?.category} ADVENTURE</div><h1>{current?.title}</h1><p>{active === 'memory' ? 'Turn over two cards. Find the same animal to make a pair.' : active === 'maths' ? 'Give your rocket a boost. Choose the correct answer.' : 'Look for the rule. Which number comes next?'}</p></div>
          {active === 'memory' ? <><div className="wp-score"><span>{memory.matched.length / 2} / 8 pairs found</span><span>{memory.moves} moves</span></div><div className="wp-memory-grid">{memory.deck.map((animal, i) => { const matched = memory.matched.includes(i); const visible = matched || memory.flipped.includes(i); return <button key={i} className={`wp-memory-card ${visible ? 'wp-card-open' : ''} ${matched ? 'wp-card-matched' : ''}`} disabled={matched || memory.flipped.includes(i) || memory.flipped.length === 2} aria-label={matched ? `Matched ${animal} card ${i + 1}` : visible ? `${animal} card ${i + 1}` : `Turn card ${i + 1}`} onClick={() => flip(i)}><span aria-hidden="true">{visible ? animal : '?'}</span>{matched && <Check size={15} />}</button>; })}</div><div className="wp-game-feedback" role="status">{memory.flipped.length === 2 ? <><p>Not a match yet. Remember their places!</p><button className="wp-button" onClick={() => setMemory({ ...memory, flipped: [] })}>Try another pair <ArrowRight size={17} /></button></> : <p>{memory.matched.length ? 'Nice work! Keep finding your forest friends.' : 'Your first pair is waiting. Pick any card!'}</p>}</div></> : question && <>
            <div className="wp-score"><span>Puzzle {round + 1} of 5</span><span>No timer. Take your time.</span></div><div className="wp-round-track" aria-label={`${round} of 5 puzzles completed`}>{questions.map((_, i) => <span key={i} className={i < round ? 'wp-step-done' : i === round ? 'wp-step-current' : ''} />)}</div><div className={`wp-question ${active === 'maths' ? 'wp-lilac' : 'wp-mint'}`}><span aria-hidden="true">{current?.icon}</span><h2>{question.prompt}</h2></div><div className="wp-answer-grid">{question.options.map(option => <button key={option} disabled={correct} aria-pressed={answer === option} className={`wp-answer ${answer === option ? correct ? 'wp-answer-correct' : 'wp-answer-retry' : ''}`} onClick={() => setAnswer(option)}>{option}{answer === option && correct && <Check size={20} />}</button>)}</div><div className="wp-game-feedback" role="status">{answer !== null ? correct ? <><p><Check size={18} /> That’s it! {question.explanation}</p><button className="wp-button" onClick={nextRound}>{round === 4 ? 'Finish adventure' : 'Next puzzle'}<ChevronRight size={18} /></button></> : <p><Lightbulb size={18} /> Good try! Take another look and choose again.</p> : <p>Every great discovery starts with a little thinking.</p>}</div>
          </>}
        </>}
      </section>}
    </main>
    <footer className="wp-footer"><span className="wp-wordmark">wonderplay<span className="wp-wordmark-dot">.</span></span><span>A happy place for curious minds.</span><button onClick={() => setParents(true)}>A note for grown-ups <ArrowRight size={14} /></button></footer>
    <Dialog open={parents} onOpenChange={setParents}><DialogContent><DialogTitle>A note for grown-ups</DialogTitle><DialogDescription>Wonderplay is a small collection of games designed for ages 8–12.</DialogDescription><div className="space-y-3 text-sm leading-relaxed"><p>Children can play without creating an account or giving a name, email, photo or location. These games have no public chat, adverts or purchases.</p><p>Game progress and badges stay only in this page’s memory. Refreshing or leaving the page clears them. There is no saved child profile or leaderboard.</p><p>The hosting platform may measure website visits. This page is separate from HealthConnect and does not use medical information for gameplay.</p><p>Encourage breaks and play together. There is no timer or penalty for wrong answers.</p></div></DialogContent></Dialog>
  </div>;
}