import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import unusedImports from 'eslint-plugin-unused-imports';
import boundaries from 'eslint-plugin-boundaries';

export default tseslint.config(
  { ignores: ['dist', 'node_modules'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'unused-imports': unusedImports,
      boundaries,
    },
    rules: {
      // Ép kiểu TypeScript chặt chẽ
      '@typescript-eslint/no-explicit-any': 'error',
      
      // Xóa import thừa
      'no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      
      // Chặn Magic Numbers (chỉ cho phép 0, 1, -1)
      'no-magic-numbers': ['warn', { 'ignore': [0, 1, -1], 'ignoreArrayIndexes': true }],
      
      // Boundaries: Chặn Import lộn xộn giữa các layer
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'components', allow: ['utils', 'constants', 'types', 'styles'] },
            { from: 'pages', allow: ['components', 'layouts', 'hooks', 'store', 'utils', 'constants', 'types'] },
            { from: 'services', allow: ['utils', 'constants', 'types', 'lib'] }
          ],
        },
      ],
    },
  }
);