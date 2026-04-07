import {
  SiDotnet, SiReact, SiNextdotjs, SiTypescript, SiJavascript,
  SiTailwindcss, SiPostgresql, SiSupabase, SiVite, SiVercel, SiCloudflare,
  SiFramer, SiGreensock, SiShadcnui, SiGit, SiGithub, SiMui, SiFigma,
  SiOpenai,
} from 'react-icons/si'
import { TbBrandCSharp, TbBrandVisualStudio, TbBrandVscode, TbNetwork, TbCpu, TbTool, TbChartBar, TbPhotoEdit } from 'react-icons/tb'
import { DiMsqlServer, DiVisualstudio } from 'react-icons/di'

// Centralized icon + brand-color map for every tech mentioned across the site.
// Keys are normalized lowercase. Use getTechIcon('React 18') -> matches 'react'.
const ICONS = {
  'c#':          { Icon: TbBrandCSharp, color: '#9B4F96' },
  'c# winforms': { Icon: TbBrandCSharp, color: '#9B4F96' },
  '.net':        { Icon: SiDotnet,      color: '#512BD4' },
  'ms sql':      { img: '/brands/sqlserver.svg' },
  'mssql':       { img: '/brands/sqlserver.svg' },
  'react':       { Icon: SiReact,       color: '#61DAFB' },
  'react 18':    { Icon: SiReact,       color: '#61DAFB' },
  'reactjs':     { Icon: SiReact,       color: '#61DAFB' },
  'next.js':     { Icon: SiNextdotjs,   color: '#FFFFFF' },
  'nextjs':      { Icon: SiNextdotjs,   color: '#FFFFFF' },
  'typescript':  { Icon: SiTypescript,  color: '#3178C6' },
  'ts':          { Icon: SiTypescript,  color: '#3178C6' },
  'javascript':  { Icon: SiJavascript,  color: '#F7DF1E' },
  'tailwindcss': { Icon: SiTailwindcss, color: '#38BDF8' },
  'tailwind':    { Icon: SiTailwindcss, color: '#38BDF8' },
  'postgresql':  { Icon: SiPostgresql,  color: '#4169E1' },
  'postgres':    { Icon: SiPostgresql,  color: '#4169E1' },
  'supabase':    { Icon: SiSupabase,    color: '#3ECF8E' },
  'convex':      { img: '/brands/convex-mark.svg' },
  'vite':        { Icon: SiVite,        color: '#646CFF' },
  'vercel':      { Icon: SiVercel,      color: '#FFFFFF' },
  'cloudflare':  { Icon: SiCloudflare,  color: '#F38020' },
  'framer':      { Icon: SiFramer,      color: '#0055FF' },
  'framer/gsap': { Icon: SiFramer,      color: '#0055FF' },
  'gsap':        { Icon: SiGreensock,   color: '#88CE02' },
  'shadcn':      { Icon: SiShadcnui,    color: '#FFFFFF' },
  'shadcn/ui':   { Icon: SiShadcnui,    color: '#FFFFFF' },
  'tanstack':    { img: '/brands/tanstack.svg' },
  'recharts':    { Icon: SiReact,       color: '#22C55E' },
  'gunaui2':        { Icon: DiVisualstudio,  color: '#5C2D91' },
  'entity framework':{ Icon: SiDotnet,       color: '#512BD4' },
  'materialui':     { Icon: SiMui,            color: '#007FFF' },
  'material ui':    { Icon: SiMui,            color: '#007FFF' },
  'mui':            { Icon: SiMui,            color: '#007FFF' },
  'git':            { Icon: SiGit,            color: '#F05032' },
  'github':         { Icon: SiGithub,         color: '#FFFFFF' },
  'visual studio':  { Icon: TbBrandVisualStudio, color: '#5C2D91' },
  'vs code':        { Icon: TbBrandVscode,    color: '#007ACC' },
  'vscode':         { Icon: TbBrandVscode,    color: '#007ACC' },
  'ssms':           { img: '/brands/ssms.svg' },
  'dbforge':        { img: '/brands/dbforge.svg' },
  'report builder': { img: '/brands/powerbi.svg' },
  'ui/ux':          { Icon: SiFigma,          color: '#F24E1E' },
  'ui/ux design':   { Icon: SiFigma,          color: '#F24E1E' },
  'figma':          { Icon: SiFigma,          color: '#F24E1E' },
  'photo editing':  { Icon: TbPhotoEdit, color: '#31A8FF' },
  'photoshop':      { Icon: TbPhotoEdit, color: '#31A8FF' },
  'networking':     { Icon: TbNetwork,        color: '#22D3EE' },
  'pc hardware':    { Icon: TbCpu,            color: '#F38020' },
  'troubleshooting':{ Icon: TbTool,           color: '#F59E0B' },
  'ai engineering': { Icon: SiOpenai,         color: '#10A37F' },
}

export function getTechIcon(name) {
  const key = name.toLowerCase().trim()
  if (ICONS[key]) return ICONS[key]
  // Fuzzy fallback: try first matching key as substring
  const found = Object.keys(ICONS).find((k) => key.includes(k) || k.includes(key))
  return found ? ICONS[found] : null
}

// Convenience component for inline rendering.
export function TechIcon({ name, size = 16, className = '' }) {
  const entry = getTechIcon(name)
  if (!entry) return null
  // Image-backed brand (Convex, TanStack) — use <img> for accurate multi-color logos.
  if (entry.img) {
    return (
      <img
        src={entry.img}
        alt={name}
        width={size}
        height={size}
        className={`inline-block object-contain ${className}`}
        style={{ width: size, height: size }}
      />
    )
  }
  const { Icon, color } = entry
  return <Icon size={size} color={color} className={className} />
}
