import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePosts } from '@/hooks/useContent';
import PostCard from '@/components/features/PostCard';
import ContentState from '@/components/features/ContentState';
export default function BlogPreview() {const posts=usePosts();return <section className="shell section-space pt-0"><div className="section-heading"><div><p className="eyebrow mb-4">Notes from the lab</p><h2 className="section-title">A little perspective.<br/>A useful next step.</h2></div><Link className="text-link" to="/blog">Read the journal<ArrowUpRight size={18}/></Link></div>{posts.isPending||posts.isError?<ContentState loading={posts.isPending} error={posts.isError} retry={()=>void posts.refetch()}/>:posts.data?.length?<div className="border-t">{posts.data.slice(0,3).map(post=><PostCard key={post.slug} post={post}/>)}</div>:<ContentState title="New perspectives are on their way." body="Original articles will appear here as they are published."/>}</section>;}
