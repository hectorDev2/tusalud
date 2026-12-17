import { NextRequest } from "next/server"
import { ok, err } from "@/lib/api-types"
import { getServiceClient } from "@/lib/supabase"
import { requireAdmin } from "@/lib/route-auth"

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request)
  if (!auth.ok) return auth.response

  const sb = getServiceClient()
  const { data: statsData, error } = await sb.rpc("get_admin_stats")

  if (error || !statsData) {
    return Response.json(err("No se pudieron cargar las métricas"), { status: 500 })
  }

  return Response.json(ok({ stats: statsData }))
}
