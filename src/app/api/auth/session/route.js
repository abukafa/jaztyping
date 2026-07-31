import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/db";
import User from "../../../../models/User";

export async function GET(req) {
  try {
    const sessionCookie = req.cookies.get("jaz_session")?.value;
    if (!sessionCookie) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    const sessionData = JSON.parse(decodeURIComponent(sessionCookie));
    if (!sessionData || !sessionData.email) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    await connectDB();
    const user = await User.findOne({ email: sessionData.email }).lean();
    if (!user) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        isLoggedIn: true,
        name: user.name,
        email: user.email,
        avatar: user.avatar || "",
        googleId: user.googleId,
        isGoogleAuth: true,
      },
    });
  } catch (err) {
    console.error("Session Check Error:", err);
    return NextResponse.json({ authenticated: false, user: null });
  }
}
