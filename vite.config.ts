import process from 'node:process';
import { defineConfig, Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import tailwindcss from '@tailwindcss/vite';
import Ajv2020 from 'ajv/dist/2020';
import standaloneCode from 'ajv/dist/standalone';
import IFEXJsonSchema from './src/types/ifex-core-schema.json';

const IFEX_VALIDATOR_ID = 'virtual:ifex-validator';

/**
 * Compiles the IFEX JSON Schema into a standalone validation function at build time,
 * so the Ajv compiler doesn't have to be shipped in the bundle.
 */
const ifexValidator = (): Plugin => ({
  name: 'ifex-validator',
  resolveId: id => (id === IFEX_VALIDATOR_ID ? `\0${IFEX_VALIDATOR_ID}` : undefined),
  load: id => {
    if (id !== `\0${IFEX_VALIDATOR_ID}`) return;
    const ajv = new Ajv2020({
      allErrors: true, // We want to collect all errors so we can visualize them in the detail page, etc.
      code: { source: true, esm: true },
    });
    return standaloneCode(ajv, ajv.compile(IFEXJsonSchema));
  },
});

export default defineConfig({
  plugins: [vue({ features: { customElement: true } }), dts({ tsconfigPath: './tsconfig.app.json', rollupTypes: true }), tailwindcss(), ifexValidator()],
  // Library mode doesn't replace NODE_ENV, which would otherwise ship Vue/Pinia dev code and devtools.
  define: { 'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production') },
  build: {
    lib: {
      entry: 'src/main.ts',
      name: 'IfexViewer',
      fileName: format => `ifex-viewer.${format}.js`,
      formats: ['es'],
    },
  },
  // TODO: consider having one build for the web component and one for the vue component or one for the web component with vue as external dependency so vue isn't included in the web component
});
