import Hero from '@/components/features/Hero';
import ServicesRail from '@/components/features/ServicesRail';
import StoryCarousel from '@/components/features/StoryCarousel';
import ServicesJourney from '@/components/features/ServicesJourney';
import WhyLab from '@/components/features/WhyLab';
import AcademyPreview from '@/components/features/AcademyPreview';
import FeaturedWork from '@/components/features/FeaturedWork';
import TeamSection from '@/components/features/TeamSection';
import BlogPreview from '@/components/features/BlogPreview';
import FinalCta from '@/components/features/FinalCta';
import Seo from '@/components/features/Seo';
export default function Home() { return <main><Seo title="Building Skills and Software That Move You Forward" description="Iorbit Tech Solutions Lab builds software, AI workflows, data analytics and video, with virtual tech training across four connected disciplines." schema={{'@context':'https://schema.org','@type':'Organization',name:'Iorbit Tech Solutions Lab',alternateName:'IOTSL',url:location.origin,founder:{'@type':'Person',name:'Abdulhakim Ahmad'}}}/><Hero/><ServicesRail/><StoryCarousel/><ServicesJourney/><WhyLab/><AcademyPreview/><FeaturedWork/><TeamSection/><BlogPreview/><FinalCta/></main>; }
