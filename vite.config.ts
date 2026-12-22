import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => {
  const unico = mode === 'unico'
  return {
    plugins: [react(), unico && viteSingleFile()],
    define: { __COM_SERVIDOR__: JSON.stringify(!unico) },
    build: { outDir: unico ? 'dist-unico' : 'dist' },
    server: { proxy: { '/api': 'http://localhost:3000' } },
  }
})
