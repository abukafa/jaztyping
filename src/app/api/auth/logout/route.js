import { NextResponse } from "next/server";

export async function POST(req) {
  const res = NextResponse.json({ success: true, message: "Logged out" });
  res.cookies.delete("jaz_session");
  return res;
}
