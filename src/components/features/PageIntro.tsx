import type { ReactNode } from 'react';
interface PageIntroProps { eyebrow: string; title: string; description: string; children?: ReactNode }
export default function PageIntro({eyebrow,title,description,children}:PageIntroProps) { return <section className="shell page-intro"><p className="eyebrow mb-6"><span className="eyebrow-line"/>{eyebrow}</p><h1 className="page-title">{title}</h1><div className="mt-7 flex flex-wrap items-end justify-between gap-8"><p className="max-w-2xl text-lg leading-8 text-muted">{description}</p>{children}</div></section>; }
