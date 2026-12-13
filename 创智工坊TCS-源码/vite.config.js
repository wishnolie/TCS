import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // 相对路径：适配 GitHub Pages 仓库子路径部署（https://<user>.github.io/<repo>/）
  base: './',
  server: {
    port: 5173,
    host: '0.0.0.0'
  }
})
