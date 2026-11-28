import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const requireCjs = createRequire(import.meta.url)
const PETA_DEP_CJS = {
  'react.js': 'react',
  'react-dom.js': 'react-dom',
  'react-dom_client.js': 'react-dom/client',
  'react_jsx-runtime.js': 'react/jsx-runtime',
  'react_jsx-dev-runtime.js': 'react/jsx-dev-runtime',
}

const TIPE_MIME_GAMBAR = {
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
}

const RUTE_SPA = new Set([
  '/home2',
  '/movies',
  '/popular-cinemas',
  '/cinema-details',
  '/blog',
  '/contact',
  '/825250051-Ivan.html',
  '/home2.html',
  '/movies.html',
  '/popular-cinemas.html',
  '/cinema-details.html',
  '/blog.html',
  '/contact.html',
])

const EKSTENSI_TEKS = new Set(['.js', '.jsx', '.mjs', '.cjs', '.ts', '.tsx', '.css', '.json'])

function buatReplacerKlienVite(config, getPort) {
  const userDefine = {}
  for (const key in config?.define || {}) {
    if (!key.startsWith('import.meta.env.')) {
      userDefine[key] = config.define[key]
    }
  }
  const definesEntries = Object.entries(userDefine).map(([k, v]) => `${JSON.stringify(k)}: ${v}`)
  const serializedDefines = `{${definesEntries.join(', ')}}`
  const mode = config?.mode || 'development'
  const base = config?.base || '/'
  const port = getPort()
  const serverHost = `localhost:${port}${base}`
  const wsToken = config?.webSocketToken || ''

  return (code) =>
    code
      .replace('__DEFINES__', () => serializedDefines)
      .replace('__MODE__', () => JSON.stringify(mode))
      .replace(/__BASE__/g, () => JSON.stringify(base))
      .replace('__SERVER_HOST__', () => JSON.stringify(serverHost))
      .replace('__HMR_PROTOCOL__', () => 'null')
      .replace('__HMR_HOSTNAME__', () => 'null')
      .replace('__HMR_PORT__', () => 'null')
      .replace('__HMR_DIRECT_TARGET__', () => JSON.stringify(serverHost))
      .replace('__HMR_BASE__', () => JSON.stringify(base))
      .replace('__HMR_TIMEOUT__', () => '30000')
      .replace('__HMR_ENABLE_OVERLAY__', () => 'true')
      .replace('__HMR_CONFIG_NAME__', () => JSON.stringify('vite.config.js'))
      .replace('__HMR_PARTIAL_ACCEPT__', () => 'false')
      .replace('__WS_TOKEN__', () => JSON.stringify(wsToken))
      .replace('__SERVER_FORWARD_CONSOLE__', () => 'false')
}

function perbaikiPathPagar() {
  const rootDir = process.cwd()
  const rootNorm = rootDir.replace(/\\/g, '/')
  const rootNormLower = rootNorm.toLowerCase()
  let resolvedCfg = null
  let serverPort = 5174

  return {
    name: 'perbaiki-path-pagar',
    enforce: 'pre',
    configResolved(config) {
      resolvedCfg = config
    },
    resolveId(source, importer) {
      const qIdx = source.indexOf('?')
      const srcPath = qIdx === -1 ? source : source.slice(0, qIdx)
      const querySuffix = qIdx === -1 ? '' : source.slice(qIdx)

      if (source.startsWith('.') && importer) {
        const impBersih = importer.split('?')[0].replace(/\\/g, '/')
        if (impBersih.toLowerCase().startsWith(rootNormLower)) {
          const kandidat = path.resolve(path.dirname(impBersih), srcPath)
          if (fs.existsSync(kandidat) && fs.statSync(kandidat).isFile()) {
            return kandidat.replace(/\\/g, '/') + querySuffix
          }
        }
      }

      if (
        source.startsWith('/') &&
        !source.startsWith('/@') &&
        !source.startsWith('/node_modules/') &&
        srcPath !== '/' &&
        !srcPath.endsWith('.html')
      ) {
        const kandidat = path.join(rootDir, srcPath.slice(1))
        if (fs.existsSync(kandidat) && fs.statSync(kandidat).isFile()) {
          return kandidat.replace(/\\/g, '/') + querySuffix
        }
      }

      return null
    },
    load(id) {
      const fileBersih = id.split('?')[0].replace(/\\/g, '/')
      if (!fileBersih.toLowerCase().startsWith(rootNormLower)) return null
      const ext = path.extname(fileBersih).toLowerCase()
      if (!EKSTENSI_TEKS.has(ext)) return null
      if (fs.existsSync(fileBersih) && fs.statSync(fileBersih).isFile()) {
        return fs.readFileSync(fileBersih, 'utf-8')
      }
      return null
    },
    transform(code, id) {
      const fileBersih = id.split('?')[0].replace(/\\/g, '/')
      if (
        fileBersih.endsWith('/node_modules/vite/dist/client/env.mjs') ||
        fileBersih.endsWith('/node_modules/vite/dist/client/client.mjs')
      ) {
        return buatReplacerKlienVite(resolvedCfg, () => serverPort)(code)
      }
      return null
    },
    configureServer(server) {
      resolvedCfg = server.config
      server.httpServer?.once('listening', () => {
        const addr = server.httpServer.address()
        if (addr && typeof addr === 'object' && addr.port) {
          serverPort = addr.port
        }
      })

      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '/'
        let urlPath
        try {
          urlPath = decodeURIComponent(rawUrl.split('?')[0])
        } catch {
          urlPath = rawUrl.split('?')[0]
        }

        if (urlPath.startsWith('/node_modules/.vite/deps/')) {
          const namaFileDep = path.basename(urlPath)
          const fileDep = path.join(rootDir, 'node_modules', '.vite', 'deps', namaFileDep)
          if (fs.existsSync(fileDep) && fs.statSync(fileDep).isFile()) {
            const targetPaket = PETA_DEP_CJS[namaFileDep]
            if (targetPaket) {
              let kode = fs.readFileSync(fileDep, 'utf-8')
              const cocok = kode.match(/export\s+default\s+([^;\r\n]+);?\s*$/)
              if (cocok) {
                const eksporBernama = Object.keys(requireCjs(targetPaket)).filter(
                  (k) => k !== 'default' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k),
                )
                const barisEkspor = eksporBernama.length
                  ? `const __cjsMod = $1;\nexport default __cjsMod;\nexport const { ${eksporBernama.join(', ')} } = __cjsMod;\n`
                  : `export default $1;\n`
                kode = kode.replace(/export\s+default\s+([^;\r\n]+);?\s*$/, barisEkspor)
              }
              res.statusCode = 200
              res.setHeader('Content-Type', 'application/javascript; charset=utf-8')
              res.end(kode)
              return
            }

            const ext = path.extname(fileDep).toLowerCase()
            res.statusCode = 200
            res.setHeader(
              'Content-Type',
              ext === '.json' || ext === '.map'
                ? 'application/json; charset=utf-8'
                : 'application/javascript; charset=utf-8',
            )
            fs.createReadStream(fileDep).pipe(res)
            return
          }
        }

        if (urlPath.startsWith('/images/')) {
          const fileImg = path.join(rootDir, 'images', path.basename(urlPath))
          if (fs.existsSync(fileImg) && fs.statSync(fileImg).isFile()) {
            const ext = path.extname(fileImg).toLowerCase()
            res.statusCode = 200
            res.setHeader('Content-Type', TIPE_MIME_GAMBAR[ext] || 'application/octet-stream')
            fs.createReadStream(fileImg).pipe(res)
            return
          }
        }

        const bersih = urlPath.replace(/\/+$/, '') || '/'
        if (RUTE_SPA.has(bersih)) {
          req.url = '/'
        }

        next()
      })
    },
  }
}

function salinAsetStatis() {
  return {
    name: 'salin-aset-statis',
    closeBundle() {
      const rootDir = process.cwd()
      const distDir = path.join(rootDir, 'dist')

      // Salin folder images/ agar asset statis ikut terbawa ke dist/images/
      const srcImages = path.join(rootDir, 'images')
      const destImages = path.join(distDir, 'images')
      if (fs.existsSync(srcImages)) {
        fs.mkdirSync(destImages, { recursive: true })
        for (const item of fs.readdirSync(srcImages, { withFileTypes: true })) {
          if (item.isFile()) {
            fs.copyFileSync(path.join(srcImages, item.name), path.join(destImages, item.name))
          }
        }
      }

      // Salin bootstrap.bundle.min.js ke dist/js/bootstrap.bundle.min.js
      const srcJs = path.join(rootDir, 'js', 'bootstrap.bundle.min.js')
      const destJsDir = path.join(distDir, 'js')
      if (fs.existsSync(srcJs)) {
        fs.mkdirSync(destJsDir, { recursive: true })
        fs.copyFileSync(srcJs, path.join(destJsDir, 'bootstrap.bundle.min.js'))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [perbaikiPathPagar(), react(), salinAsetStatis()],
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
  },
})
