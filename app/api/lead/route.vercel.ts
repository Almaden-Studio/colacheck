import { handleLead } from '@/lib/api/lead'

export async function POST(request: Request) {
  return handleLead(request)
}
