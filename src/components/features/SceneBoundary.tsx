import { Component, type ReactNode } from 'react';
import OrbitPoster from '@/components/features/OrbitPoster';
interface SceneBoundaryProps { children: ReactNode }
interface SceneBoundaryState { failed: boolean }
export default class SceneBoundary extends Component<SceneBoundaryProps,SceneBoundaryState> { state={failed:false}; static getDerivedStateFromError(){return {failed:true};} componentDidCatch(error:Error){console.error('Orbit fallback enabled',error.message);} render(){return this.state.failed?<div className="orbit-stage"><OrbitPoster/></div>:this.props.children;} }
