import storybook from 'eslint-plugin-storybook';
import eslintJs from '@eslint/js';
import tsEslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';
import pluginVue from 'eslint-plugin-vue';
import prettier from 'eslint-config-prettier';

export default [
  {
    // GLOBAL IGNORES
    ignores: ['**/dist/', 'stencil/', 'tailwind.config.js', '**/.angular/', '**/.vitepress/', '**/playwright-report/', 'playwright.config.ts'],
  },
  prettier, // general defaults
  eslintJs.configs['recommended'], // general
  {
    files: ['**/*.{js,ts,jsx,tsx,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      'no-undef': 'off', // TypeScript already checks undefined identifiers
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsEslint.parser,
    },
  }, // chosen vue defaults
  ...pluginVue.configs['flat/recommended'], // vue
  {
    files: ['**/*.vue'],
    rules: {
      'vue/html-indent': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/html-self-closing': [
        'error',
        {
          html: {
            void: 'always',
            normal: 'never',
            component: 'any', // handled by vue/no-restricted-syntax below, so <slot></slot> can keep its closing tag
          },
        },
      ],
      // the web component export relies on explicit closing tags for <slot></slot> and custom elements; all other empty components must self-close
      'vue/no-restricted-syntax': [
        'error',
        {
          selector: "VElement[rawName=/^[A-Z]/][children.length=0][startTag.selfClosing=false]",
          message: 'Empty components must be self-closing.',
        },
      ],
      'vue/singleline-html-element-content-newline': 'off',
      'vue/multi-word-component-names': 'off',
      'vue/component-name-in-template-casing': [
        'error',
        'PascalCase',
        {
          registeredComponentsOnly: true,
          ignores: ['router-link'],
        },
      ],
    },
    // TODO: fix no-unused-var problem for defineEmits
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsEslint.parser,
        ecmaVersion: 'latest',
        extraFileExtensions: ['.vue'],
        sourceType: 'module',
      },
    },
  },
  ...storybook.configs['flat/recommended'],
];
