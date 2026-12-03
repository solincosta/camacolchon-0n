import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    target: ['chrome100', 'safari15', 'opera86', 'edge100'],
  },
})
