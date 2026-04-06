import product from './schemas/product';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';

export default defineConfig({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || '',
  apiVersion: '2022-03-25',
  token: process.env.NEXT_PUBLIC_SANITY_TOKEN || '',
  basePath: '/studio',
  plugins: [structureTool(), visionTool()],
  schema: {
    types: [product],
  },
});
// config updated
