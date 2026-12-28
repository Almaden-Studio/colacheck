import { readFileSync } from 'fs'
import { join } from 'path'
import { handleCheck } from '@/lib/api/check'
import { reserveVisionRequest } from '@/lib/usage-limit'

export const maxDuration = 120

const CFR_DIR = join(process.cwd(), 'lib', 'cfr')

export async function POST(request: Request) {
  return handleCheck(request, {
    readCfrFile: filename => readFileSync(join(CFR_DIR, filename), 'utf8'),
    reserveVisionRequest,
  })
}
