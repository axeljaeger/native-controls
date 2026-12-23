import { readFileSync } from 'node:fs'
import { features } from 'web-features'

// Collects every <Baseline id="…" /> used in the pages and ships only the
// Baseline data of those features to the browser. The data comes from the
// web-features package (https://github.com/web-platform-dx/web-features),
// so updating that dependency updates all badges.

export interface BaselineInfo {
  name: string
  baseline: 'high' | 'low' | false
  lowDate?: string
  support: { chrome?: string; firefox?: string; safari?: string }
}

declare const data: Record<string, BaselineInfo>
export { data }

const usage = /<Baseline\s+id="([^"]+)"/g

export default {
  watch: ['../../components/**/*.md', '../../guides/**/*.md', '../../showcase/**/*.md', '../../*.md'],
  load(files: string[]): Record<string, BaselineInfo> {
    const result: Record<string, BaselineInfo> = {}
    for (const file of files) {
      for (const [, id] of readFileSync(file, 'utf-8').matchAll(usage)) {
        const feature = features[id]
        if (!feature || feature.kind !== 'feature') {
          throw new Error(`Unknown web-features id "${id}" in ${file}`)
        }
        const { baseline, baseline_low_date, support } = feature.status
        result[id] = {
          name: feature.name,
          baseline,
          lowDate: baseline_low_date,
          support: { chrome: support.chrome, firefox: support.firefox, safari: support.safari }
        }
      }
    }
    return result
  }
}
