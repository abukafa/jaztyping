import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db";
import User from "../../../../../models/User";

export async function GET(req) {
  const origin = req.nextUrl.origin;
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(`${origin}/login?error=google_auth_failed`);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = `${origin}/api/auth/google/callback`;

  try {
    // 1. Exchange code for access token
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        code: code,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      console.error("Token Exchange Error:", tokenData);
      return NextResponse.redirect(`${origin}/login?error=token_exchange_failed`);
    }

    // 2. Fetch User Profile from Google
    const userInfoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const userInfo = await userInfoRes.json();

    if (!userInfo.email) {
      return NextResponse.redirect(`${origin}/login?error=user_info_failed`);
    }

    // 3. Connect to MongoDB and upsert User
    await connectDB();
    const user = await User.findOneAndUpdate(
      { email: userInfo.email },
      {
        googleId: userInfo.sub,
        name: userInfo.name,
        email: userInfo.email,
        avatar: userInfo.picture || "",
        lastLoginAt: new Date(),
      },
      { upsert: true, new: true }
    );

    const authProfile = {
      isLoggedIn: true,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      googleId: user.googleId,
      isGoogleAuth: true,
      signedInAt: new Date().toISOString(),
    };

    // 4. Return HTML script to sync localStorage and redirect to /dashboard
    const htmlResponse = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Login Berhasil - jaz-typing</title>
          <style>
            body {
              font-family: sans-serif;
              background: #1788c0;
              color: white;
              display: flex;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
            }
            .card {
              background: white;
              color: #1e293b;
              padding: 2rem 3rem;
              border-radius: 1.5rem;
              text-align: center;
              box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
            }
          </style>
        </head>
        <body>
          <div class="card">
            <h2>🎉 Login Google Berhasil!</h2>
            <p>Menyiapkan dasbor Anda...</p>
          </div>
          <script>
            try {
              localStorage.setItem("jaz_typing_auth_profile", JSON.stringify(${JSON.stringify(authProfile)}));
              window.dispatchEvent(new Event("jaz_typing_auth_updated"));
            } catch (e) {
              console.error(e);
            }
            setTimeout(() => {
              window.location.href = "/dashboard";
            }, 500);
          </script>
        </body>
      </html>
    `;

    const res = new NextResponse(htmlResponse, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });

    // 5. Set session cookie for protected API endpoints
    const cookiePayload = JSON.stringify({
      email: user.email,
      name: user.name,
      googleId: user.googleId,
    });
    res.cookies.set("jaz_session", encodeURIComponent(cookiePayload), {
      path: "/",
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30, // 30 days
      sameSite: "lax",
    });

    return res;
  } catch (err) {
    console.error("Google Auth Callback Error:", err);
    return NextResponse.redirect(`${origin}/login?error=server_error`);
  }
}
