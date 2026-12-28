import { createFileRoute } from '@tanstack/react-router';
import { KidsGames } from '@/components/kids-games';

export const Route = createFileRoute('/kids-games')({
  component: KidsGames,
  head: () => ({ meta: [
    { title: 'Wonderplay — A little play. A big discovery.' },
    { name: 'description', content: 'Play memory, maths and logic games for ages 8–12. No sign-up, no public chat, just a little adventure.' },
    { property: 'og:title', content: 'Wonderplay — Play, learn, discover' },
    { property: 'og:description', content: 'Three playful challenges for curious minds aged 8–12.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
});