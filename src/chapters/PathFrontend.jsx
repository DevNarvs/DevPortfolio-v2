import ChapterShell from '../components/ChapterShell.jsx'
import Reveal from '../components/Reveal.jsx'
import { ProjectShowcase } from '../components/ui/project-showcase.jsx'

const projects = [
  {
    title: 'Kahidlaw Youth',
    year: '2026',
    description: 'Community platform & esports tournament hub. Real-time brackets, scores, and a full CMS — powered by Convex for instant sync.',
    link: 'https://kahidlaw-youth.vercel.app/',
    image: '/kahidlaw.png',
    stack: ['React 18', 'TypeScript', 'Convex', 'TanStack', 'Framer', 'TailwindCSS'],
  },
  {
    title: 'SK CMS',
    year: '2025',
    description: 'Production CMS with role-based auth, modular form editors, file uploads, and Row Level Security.',
    link: 'https://skcms.vercel.app/',
    image: '/sk-cms.png',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'ShadCN', 'TailwindCSS'],
  },
]

export default function PathFrontend() {
  return (
    <ChapterShell id="frontend-path" label="Path A" title="The Pixels">
      <Reveal delay={0.2}>
        <p className="text-xl text-white/70 max-w-2xl mb-16">
          I learned design systems. I built responsive interfaces. I obsessed over
          loading states and real-time sync until they felt invisible.
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <ProjectShowcase projects={projects} heading="Selected Frontend Work" />
      </Reveal>
    </ChapterShell>
  )
}
