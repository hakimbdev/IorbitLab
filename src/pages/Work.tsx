import PageIntro from '@/components/features/PageIntro';
import ContentState from '@/components/features/ContentState';
import ProjectCard from '@/components/features/ProjectCard';
import FinalCta from '@/components/features/FinalCta';
import Seo from '@/components/features/Seo';
import { useProjects } from '@/hooks/useContent';
export default function Work() {const projects=useProjects();return <main><Seo title="Work" description="Explore approved IOTSL case studies, the problems behind them, our approach and the results."/><PageIntro eyebrow="Our work" title="A problem understood. A solution considered." description="A closer look at what we build, how we approach it, and what we learn along the way."/><section className="shell pb-24">{projects.isPending||projects.isError?<ContentState loading={projects.isPending} error={projects.isError} retry={()=>void projects.refetch()}/>:projects.data?.length?<div className="grid gap-8 md:grid-cols-2">{projects.data.map(project=><ProjectCard key={project.slug} project={project}/>)}</div>:<ContentState title="The next chapter is taking shape." body="There are no approved public case studies to share yet. We do not publish client names, results or work without approval. Bring us a challenge and we can discuss an appropriate approach." link={{to:'/contact?type=project',label:'Discuss a project'}}/>}</section><FinalCta/></main>;}
