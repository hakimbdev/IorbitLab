import { useRef } from 'react';
import { useOrbitRenderer } from '@/hooks/useOrbitRenderer';
import type { Discipline } from '@/types/lab';
interface OrbitSceneProps { onSelect: (id: Discipline) => void; onReady: () => void; onFailure: () => void; focus?: Discipline }
export default function OrbitScene(props: OrbitSceneProps) { const container=useRef<HTMLDivElement>(null); useOrbitRenderer({container,...props}); return <div ref={container} className="absolute inset-0" aria-hidden="true"/>; }
