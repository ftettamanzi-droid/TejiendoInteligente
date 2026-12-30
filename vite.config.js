import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Mete el JavaScript y el CSS dentro de dist/index.html,
// para que la página se pueda abrir con doble clic.
function unSoloArchivo() {
  return {
    name: 'un-solo-archivo',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html']
      for (const [nombre, archivo] of Object.entries(bundle)) {
        if (nombre.endsWith('.js')) {
          const codigo = archivo.code.replace(/<\/script/gi, '<\\/script')
          html.source = html.source.replace(
            new RegExp(`<script[^>]*src="[^"]*${nombre}"[^>]*></script>`),
            () => `<script type="module">${codigo}</script>`,
          )
          delete bundle[nombre]
        } else if (nombre.endsWith('.css')) {
          html.source = html.source.replace(
            new RegExp(`<link[^>]*href="[^"]*${nombre}"[^>]*>`),
            () => `<style>${archivo.source}</style>`,
          )
          delete bundle[nombre]
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), unSoloArchivo()],
})
