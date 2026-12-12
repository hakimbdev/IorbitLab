import { Braces, BrainCircuit, ChartNoAxesCombined, Clapperboard } from 'lucide-react';
import type { Discipline } from '@/types/lab';
interface ServiceIconProps { id: Discipline; size?: number; className?: string }
export default function ServiceIcon({ id, size = 24, className }: ServiceIconProps) { const Icon = { software: Braces, ai: BrainCircuit, data: ChartNoAxesCombined, video: Clapperboard }[id]; return <Icon size={size} className={className} strokeWidth={1.5}/>; }
