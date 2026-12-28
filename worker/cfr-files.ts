// Workers have no project folder to read at run time, so the regulation files
// are built into the Worker. wrangler.jsonc loads .md files as text.
import wineLabeling from '../lib/cfr/part-04-wine-labeling.md'
import wineStandards from '../lib/cfr/part-04-wine-standards.md'
import spiritsLabeling from '../lib/cfr/part-05-spirits-labeling.md'
import spiritsStandards from '../lib/cfr/part-05-spirits-standards.md'
import maltLabeling from '../lib/cfr/part-07-malt-labeling.md'
import maltStandards from '../lib/cfr/part-07-malt-standards.md'
import healthWarning from '../lib/cfr/part-16-health-warning.md'

const FILES: Record<string, string> = {
  'part-04-wine-labeling.md': wineLabeling,
  'part-04-wine-standards.md': wineStandards,
  'part-05-spirits-labeling.md': spiritsLabeling,
  'part-05-spirits-standards.md': spiritsStandards,
  'part-07-malt-labeling.md': maltLabeling,
  'part-07-malt-standards.md': maltStandards,
  'part-16-health-warning.md': healthWarning,
}

export function readCfrFile(filename: string): string {
  const text = FILES[filename]
  if (text === undefined) throw new Error(`Not built into the Worker: ${filename}`)
  return text
}
