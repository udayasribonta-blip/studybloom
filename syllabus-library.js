import { readdirSync, existsSync } from 'node:fs'
import { resolve, relative, sep, basename } from 'node:path'

export function syllabusLibrary() {
  const id = 'virtual:syllabus-library'
  let root
  function collect(dir) {
    if (!existsSync(dir)) return []
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = resolve(dir, entry.name)
      if (entry.isDirectory()) return collect(path)
      return entry.isFile() && /\.pdf$/i.test(entry.name) ? [path] : []
    })
  }
  return {
    name: 'studybloom-syllabus-library',
    configResolved(config) { root = resolve(config.root, 'public/pdfs/syllabus') },
    resolveId(source) { if (source === id) return '\0' + id },
    load(source) {
      if (source !== '\0' + id) return
      const files = collect(root).sort().map((path) => ({
        path: relative(root, path).split(sep),
        title: basename(path).replace(/\.pdf$/i, ''),
      }))
      return 'export default ' + JSON.stringify(files)
    },
    configureServer(server) {
      const refresh = (path) => {
        if (!path.startsWith(root) || !/\.pdf$/i.test(path)) return
        const module = server.moduleGraph.getModuleById('\0' + id)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh)
    },
  }
}
