import { defineConfig, reactConfig } from '@4mbl/lint/react';

export default defineConfig({
  extends: [reactConfig()],
  overrides: [
    {
      files: ['src/lib/vite-env.d.ts'],
      rules: { 'import/unambiguous': 'off' },
    },
  ],
});
