const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const pluginImport = require('eslint-plugin-import');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = defineConfig([
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    rules: {
      // 4. Inclua as regras recomendadas do plugin de importação aqui.
      ...pluginImport.configs.recommended.rules,

      // 5. Adicione ou sobrescreva a regra de ordenação.
      'import/order': [
        'error',
        {
          groups: ['external', 'builtin', 'internal', 'parent', 'sibling'],
          pathGroups: [
            {
              pattern: 'react+(|-native)',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '@/+(routes|screens|pages)/**',
              group: 'internal',
              position: 'before',
            },
            {
              pattern: '@/+(components)',
              group: 'internal',
              position: 'before',
            },
            {
              pattern: '@/+(services)',
              group: 'internal',
              position: 'before',
            },
            {
              pattern:
                '@/+(hooks|theme|constants|utils|config|types|helpers|styles)',
              group: 'internal',
              position: 'after',
            },
            {
              pattern: '@/+(api)',
              group: 'internal',
              position: 'after',
            },
            {
              pattern: '@/+(domain)',
              group: 'internal',
              position: 'after',
            },
            {
              pattern: '@/+(types)',
              group: 'internal',
              position: 'before',
            },
            {
              pattern: '@/+(assets)/**',
              group: 'internal',
              position: 'before',
            },
            {
              pattern: './components/**',
              group: 'internal',
              position: 'after',
            },
            {
              pattern: './view.model',
              group: 'internal',
              position: 'after',
            },
            {
              pattern: './',
              group: 'internal',
              position: 'before',
            },
          ],
          pathGroupsExcludedImportTypes: ['react+(|-native)'],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          'newlines-between': 'always',
        },
      ],
      // Desabilitar a regra `no-unresolved` que pode causar problemas com os aliases do Metro
      'import/no-unresolved': 'off',
    },
  },
  {
    ignores: ['dist/*', '.expo/*', 'node_modules/*'],
  },
]);
