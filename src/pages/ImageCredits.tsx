import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageIntro from '@/components/features/PageIntro';
import Seo from '@/components/features/Seo';
import TechImage from '@/components/features/TechImage';
import { MEDIA_LICENSES, TECH_MEDIA } from '@/constants/media';
import type { TechMediaKey } from '@/types/media';

export default function ImageCredits() {
  return <main><Seo title="Image credits" description="Sources and photographer credits for the curated technology imagery on the IOTSL website." />
    <PageIntro eyebrow="Our visual library" title="Technology, in focus." description="Photography gives context to our disciplines. These are curated illustrative images, not photographs of IOTSL facilities, students, clients or completed projects." />
    <section className="shell pb-24" aria-label="Photographer credits"><div className="media-credits-grid">
      {(Object.keys(TECH_MEDIA) as TechMediaKey[]).map(key => { const asset = TECH_MEDIA[key]; return <article className="media-credit-card" key={key}>
        <TechImage image={key} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
        <div className="p-6"><p className="eyebrow mb-3">{asset.provider}</p><h2 className="font-display text-2xl">{asset.label}</h2><p className="mt-3 leading-7 text-muted">Photo by {asset.photographer}</p>
          <a className="text-link mt-4" href={asset.sourceUrl} target="_blank" rel="noopener noreferrer">View original photo<ArrowUpRight size={16} /><span className="sr-only"> (opens in a new tab)</span></a>
          <a className="text-link block" href={MEDIA_LICENSES[asset.provider]} target="_blank" rel="noopener noreferrer">{asset.provider} license<span className="sr-only"> (opens in a new tab)</span></a>
        </div></article>; })}
    </div><p className="mt-10 max-w-3xl leading-7 text-muted">Image subjects and photographers do not endorse IOTSL. The founder portrait is supplied separately and remains credited to the provided source.</p><Link to="/" className="text-link mt-6">Back to the lab<ArrowUpRight size={18} /></Link></section>
  </main>;
}
