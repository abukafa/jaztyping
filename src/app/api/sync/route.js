import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import UserProgress from "../../../models/UserProgress";
import User from "../../../models/User";

export async function POST(req) {
  try {
    const body = await req.json();
    const sessionCookie = req.cookies.get("jaz_session")?.value;

    let email = body.email;
    if (sessionCookie) {
      try {
        const session = JSON.parse(decodeURIComponent(sessionCookie));
        if (session && session.email) {
          email = session.email;
        }
      } catch (e) {
        // Fallback to body email
      }
    }

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: No email or session found" },
        { status: 401 }
      );
    }

    await connectDB();

    // Check if user exists in User collection to link ObjectId
    const userDoc = await User.findOne({ email }).lean();

    const progressPayload = {
      email,
      stats: body.stats || {},
      completedLessons: body.progress || body.completedLessons || {},
      history: body.history || [],
      errorKeys: body.errorKeys || [],
      lastSyncedAt: new Date(),
    };

    if (userDoc) {
      progressPayload.userId = userDoc._id;
    }

    const savedProgress = await UserProgress.findOneAndUpdate(
      { email },
      { $set: progressPayload },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      success: true,
      message: "Data berhasil disinkronkan ke MongoDB!",
      data: savedProgress,
      syncedAt: savedProgress.lastSyncedAt,
    });
  } catch (err) {
    console.error("MongoDB Sync POST Error:", err);
    return NextResponse.json(
      { success: false, message: "Gagal menyinkronkan data ke MongoDB." },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const sessionCookie = req.cookies.get("jaz_session")?.value;
    const url = new URL(req.url);
    let email = url.searchParams.get("email");

    if (sessionCookie && !email) {
      try {
        const session = JSON.parse(decodeURIComponent(sessionCookie));
        if (session && session.email) {
          email = session.email;
        }
      } catch (e) {
        // Fallback
      }
    }

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
    const progressDoc = await UserProgress.findOne({ email }).lean();

    if (!progressDoc) {
      return NextResponse.json({
        success: true,
        exists: false,
        data: null,
      });
    }

    return NextResponse.json({
      success: true,
      exists: true,
      data: {
        stats: progressDoc.stats,
        progress: progressDoc.completedLessons,
        errorKeys: progressDoc.errorKeys,
        history: progressDoc.history,
        syncedAt: progressDoc.lastSyncedAt,
      },
    });
  } catch (err) {
    console.error("MongoDB Sync GET Error:", err);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data dari MongoDB." },
      { status: 500 }
    );
  }
}
