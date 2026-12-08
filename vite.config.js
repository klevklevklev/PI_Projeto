import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'


const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base= process.env.GITHUB_ACTIONS && repoName ? '/${repoName}' : '/' 

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
})
