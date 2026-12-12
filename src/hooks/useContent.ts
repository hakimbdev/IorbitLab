import { useQuery } from '@tanstack/react-query';
import { getPublished } from '@/lib/api';
import type { LabCourse, LabMember, LabOpening, LabPost, LabProject } from '@/types/lab';
export function useCourses() { return useQuery({ queryKey: ['courses'], queryFn: () => getPublished<LabCourse>('lab_courses', 'title'), staleTime: 60_000, refetchInterval: 120_000 }); }
export function useTeam() { return useQuery({ queryKey: ['team'], queryFn: () => getPublished<LabMember>('lab_team', 'display_order'), staleTime: 60_000, refetchInterval: 120_000 }); }
export function useProjects() { return useQuery({ queryKey: ['projects'], queryFn: () => getPublished<LabProject>('lab_projects', 'title'), staleTime: 60_000 }); }
export function usePosts() { return useQuery({ queryKey: ['posts'], queryFn: () => getPublished<LabPost>('lab_posts', 'published_at'), select: data => [...data].reverse(), staleTime: 60_000 }); }
export function useOpenings() { return useQuery({ queryKey: ['openings'], queryFn: () => getPublished<LabOpening>('lab_openings', 'title'), staleTime: 60_000 }); }
