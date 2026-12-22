import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import vitrine from 'vite-plugin-react-vitrine'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [
      react(),
      tailwindcss(),
      // 컴포넌트 미리보기 (VS Code Vitrine 확장, 갤러리: /__vitrine). dev 서버에서만 동작하고 빌드 결과물에는 들어가지 않는다.
      vitrine({ setupFile: './src/vitrine.preview.tsx' }),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: {
          name: 'Safeguard',
          short_name: 'Safeguard',
          display: 'standalone',
          id: '/app/',
          start_url: '/app/',
          scope: '/app/',
          // TODO: 앱 아이콘 및 theme_color 확정 후 추가
        },
        workbox: {
          // 정적 자원만 프리캐시한다. /api/* 는 SW가 가로채지 않는다.
          navigateFallbackDenylist: [/^\/api\//],
        },
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL || 'http://localhost:8080',
          changeOrigin: true,
        },
      },
    },
  }
})
