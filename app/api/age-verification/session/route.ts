import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({ status: "session_created_placeholder" });
}
