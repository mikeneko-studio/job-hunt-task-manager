import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages では https://<user>.github.io/job-hunt-task-manager/ の
  // サブパスで公開されるため、ビルド時のみ base を合わせる
  base: process.env.GITHUB_ACTIONS ? '/job-hunt-task-manager/' : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
