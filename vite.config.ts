import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        pt: resolve(__dirname, 'pt/index.html'),
        articles: resolve(__dirname, 'articles/index.html'),
        articleAntiLockInEn: resolve(__dirname, 'articles/why-company-ai-pilots-die-anti-lock-in-architecture/index.html'),
        articleAnthropicBitcoinEn: resolve(
          __dirname,
          'articles/anthropic-claude-bitcoin-quantum-cryptography/index.html'
        ),
        articleGoodTasteEn: resolve(__dirname, 'articles/2027-is-good-taste/index.html'),
        articleFutureOfJobsEn: resolve(__dirname, 'articles/future-of-jobs-2027/index.html'),
        articleMetaMuseEn: resolve(__dirname, 'articles/meta-muse-personal-os/index.html'),
        ptArtigos: resolve(__dirname, 'pt/artigos/index.html'),
        articleAntiLockInPt: resolve(__dirname, 'pt/artigos/por-que-90-dos-pilotos-de-ia-morrem-arquitetura-anti-lock-in/index.html'),
        articleAnthropicBitcoinPt: resolve(
          __dirname,
          'pt/artigos/anthropic-claude-bitcoin-criptografia-quantica/index.html'
        ),
        articleGoodTastePt: resolve(__dirname, 'pt/artigos/2027-e-bom-gosto/index.html'),
        articleFutureOfJobsPt: resolve(
          __dirname,
          'pt/artigos/futuro-do-trabalho-2027/index.html'
        ),
        articleMetaMusePt: resolve(
          __dirname,
          'pt/artigos/meta-muse-sistema-operacional-pessoal/index.html'
        ),
        notFound: resolve(__dirname, '404.html'),
      },
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animation: ['gsap'],
        },
      },
    },
  },
});
