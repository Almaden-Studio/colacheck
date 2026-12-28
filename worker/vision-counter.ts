import { DurableObject } from 'cloudflare:workers'
import { MONTHLY_LIMIT, billingMonth } from '@/lib/usage-limit'

interface Count {
  month: string
  used: number
}

/**
 * Keeps the monthly count of Google Cloud Vision requests on Cloudflare. There
 * is one instance for the whole site, so every request sees the same count.
 */
export class VisionCounter extends DurableObject {
  /** Counts one request and says whether it may be sent. */
  async reserve(): Promise<boolean> {
    const month = billingMonth(new Date())
    const saved = await this.ctx.storage.get<Count>('count')
    const used = saved?.month === month ? saved.used : 0
    if (used >= MONTHLY_LIMIT) {
      console.warn('[vision-counter] monthly Vision limit reached:', MONTHLY_LIMIT)
      return false
    }
    await this.ctx.storage.put<Count>('count', { month, used: used + 1 })
    return true
  }
}
