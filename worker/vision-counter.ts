import { DurableObject } from 'cloudflare:workers'

/** Google's free amount is 1,000 images a month, and no Google setting stops Vision there. */
const MONTHLY_LIMIT = 950

/** Google Cloud bills by calendar month in Pacific time. */
function billingMonth(now: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit',
  }).formatToParts(now)
  const get = (type: string) => parts.find(p => p.type === type)?.value
  return `${get('year')}-${get('month')}`
}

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
