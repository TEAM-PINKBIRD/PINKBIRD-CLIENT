import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // tsconfig.app.json의 paths(@app, @pages, @features, @entities, @shared)를 그대로 사용
    tsconfigPaths: true,
  },
})
