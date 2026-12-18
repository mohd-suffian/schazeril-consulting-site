import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // Ported V2 copy uses apostrophes and quotes as written by SC.
      'react/no-unescaped-entities': 'off',
    },
  },
  {
    ignores: ['.next/', 'legacy/', 'media/', 'src/payload-types.ts', 'src/migrations/', 'src/app/(payload)/admin/importMap.js'],
  },
]

export default eslintConfig
