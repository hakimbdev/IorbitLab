export type Discipline = 'software' | 'ai' | 'data' | 'video';
export interface Service { id: Discipline; number: string; title: string; short: string; headline: string; description: string; problems: string[]; deliverables: string[]; process: string[]; icon: 'code' | 'brain' | 'chart' | 'video' }
export interface LabCourse { slug: string; title: string; discipline: Discipline; summary: string; outcomes: string[]; curriculum: string[]; duration: string | null; format: string; schedule: string | null; fee: number | null; currency: string | null; instructor_id: string | null; status: 'preview' | 'open' | 'closed' }
export interface LabMember { id: string; name: string; role: string; photo: string; photo_alt: string; bio: string | null; skills: string[]; social_links: { label: string; url: string }[]; display_order: number }
export interface LabProject { slug: string; title: string; summary: string; problem: string; approach: string; result: string | null; stack: string[]; image_url: string | null }
export interface LabPost { slug: string; title: string; excerpt: string; body: string; category: string; author_name: string; published_at: string }
export interface LabOpening { slug: string; title: string; location: string; description: string }
export interface IntakePayload { kind: 'project' | 'training' | 'general' | 'careers'; name: string; email: string; service: string; courseSlug: string; message: string; consent: boolean; website: string; startedAt: number }
export interface IntakeResult { id: string; message: string }
