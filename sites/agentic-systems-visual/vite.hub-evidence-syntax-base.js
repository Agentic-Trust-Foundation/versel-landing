import base from './vite.hub-evidence-transform-base.js';
import {defineConfig} from 'vite';
export default defineConfig({...base,plugins:(base.plugins||[]).map(p=>p.name==='hub-observed-menu-and-workforce-priority'?{...p,enforce:'pre'}:p)});