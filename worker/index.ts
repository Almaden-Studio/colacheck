// Cloudflare Workers entry point. The pages are plain files in out/, served
// without running this code. Only /api requests reach it.
import { handleCheck } from '@/lib/api/check'
import { handleLead } from '@/lib/api/lead'
import { readCfrFile } from './cfr-files'

export { VisionCounter } from './vision-counter'

interface Env {
  VISION_COUNTER: { getByName(name: string): { reserve(): Promise<boolean> } }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname !== '/api/check' && pathname !== '/api/lead')
      return new Response('Not found', { status: 404 })
    if (request.method !== 'POST')
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } })

    if (pathname === '/api/lead') return handleLead(request)

    return handleCheck(request, {
      readCfrFile,
      reserveVisionRequest: async () => {
        try {
          return await env.VISION_COUNTER.getByName('vision').reserve()
        } catch (err) {
          // No count, no request: this can cost a measurement but never money.
          console.error('[vision-counter] failed:', err)
          return false
        }
      },
    })
  },
}
