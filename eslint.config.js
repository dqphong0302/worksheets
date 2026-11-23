import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', '.wrangler']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      // Cho phép bỏ một khoá bằng destructuring: `const { lastModified, ...rest } = saved`
      // là cách chuẩn để loại khoá khỏi object mà không cần biến tạm.
      '@typescript-eslint/no-unused-vars': ['error', {
        ignoreRestSiblings: true,
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      }],
      // Các trò chơi khởi tạo bộ bài bằng Math.random() (hàm không thuần khiết) khi
      // props đổi. Không thể suy ra trong lúc render và cũng không thể gọi trong render,
      // nên effect là chỗ đúng — rule báo nhầm ở các trường hợp này.
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
])
