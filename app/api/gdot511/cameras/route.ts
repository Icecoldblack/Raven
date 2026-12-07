import { NextResponse } from "next/server";
import { fetchGdotCameras, GdotError, toCameraOptions } from "@/lib/gdot511";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/gdot511/cameras → trimmed list for the picker (shadows the generic
 * [resource] proxy for "cameras"). One row per Enabled view (~4k+), not the
 * raw 2.3MB payload. Disabled views are omitted.
 */
export async function GET() {
  try {
    const cameras = (await fetchGdotCameras()).flatMap(toCameraOptions);
    return NextResponse.json({ cameras });
  } catch (e) {
    const status = e instanceof GdotError ? e.status : 502;
    return NextResponse.json({ error: e instanceof Error ? e.message : "camera list failed" }, { status });
  }
}
