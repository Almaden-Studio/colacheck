declare module '*.md' {
  const text: string
  export default text
}

// Only what this Worker uses. Loading all of @cloudflare/workers-types would
// replace the browser types that the pages rely on.
declare module 'cloudflare:workers' {
  import type { DurableObjectState } from '@cloudflare/workers-types'
  export abstract class DurableObject<Env = unknown> {
    constructor(ctx: DurableObjectState, env: Env)
    protected ctx: DurableObjectState
    protected env: Env
  }
}
