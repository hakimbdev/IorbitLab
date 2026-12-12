import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { LabPost } from '@/types/lab';
interface PostCardProps { post: LabPost }
export default function PostCard({post}:PostCardProps) {return <Link className="post-row group" to={`/blog/${post.slug}`}><div className="post-meta"><span className="tag">{post.category}</span><time dateTime={post.published_at}>{new Date(post.published_at).toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'})}</time></div><div><h2 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">{post.title}</h2><p className="mt-3 max-w-xl leading-7 text-muted">{post.excerpt}</p></div><ArrowUpRight size={24} className="text-cyan transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></Link>;}
