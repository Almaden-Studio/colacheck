/**
 * Monthly limit on Google Cloud Vision requests.
 *
 * Google's free amount is 1,000 images a month, and Google offers no setting
 * that stops Vision at a monthly total. This counter does. It lives in a Redis
 * database reached over HTTPS (Upstash), because serverless instances share no
 * memory. On Cloudflare, worker/vision-counter.ts keeps the count instead.
 */
export const MONTHLY_LIMIT = 950
const KEEP_SECONDS = 60 * 60 * 24 * 62

/** Google Cloud bills by calendar month in Pacific time. */
export function billingMonth(now: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit',
  }).formatToParts(now)
  const get = (type: string) => parts.find(p => p.type === type)?.value
  return `${get('year')}-${get('month')}`
}

/**
 * Counts one Vision request and says whether it may be sent. If the count
 * cannot be read for any reason the answer is no, so a counter failure can
 * cost a measurement but never money. Never throws.
 */
export async function reserveVisionRequest(): Promise<boolean> {
  // Vercel's Upstash integration sets the KV_ names; Upstash itself uses the others.
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) {
    console.error('[usage-limit] counter database is not set in this environment; skipping Vision')
    return false
  }

  try {
    const key = `vision-requests:${billingMonth(new Date())}`
    const res = await fetch(`${url.replace(/\/+$/, '')}/multi-exec`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([['INCR', key], ['EXPIRE', key, KEEP_SECONDS]]),
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) {
      console.error('[usage-limit] counter returned', res.status)
      return false
    }

    const count = (await res.json())?.[0]?.result
    if (typeof count !== 'number') {
      console.error('[usage-limit] counter returned no number')
      return false
    }
    if (count > MONTHLY_LIMIT) {
      console.warn('[usage-limit] monthly Vision limit reached:', MONTHLY_LIMIT)
      return false
    }
    return true
  } catch (err) {
    console.error('[usage-limit] counter failed:', err)
    return false
  }
}
