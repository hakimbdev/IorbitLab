import { defineConfig, loadEnv } from 'vite';
import { publicAssets } from './scripts/publicAssets';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
export default defineConfig(({mode})=>({ plugins:[react(),publicAssets(loadEnv(mode,process.cwd(),''))],resolve:{alias:{'@':path.resolve(__dirname,'./src')}},build:{target:'es2020',chunkSizeWarningLimit:650} }));
