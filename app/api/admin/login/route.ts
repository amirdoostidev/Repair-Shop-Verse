import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const isUsernameValid = username?.trim().toLowerCase() === 'admin' || username?.trim() === 'ادمین';
    const isPasswordValid = password === 'admin123' || password === 'admin' || password === 'yadaki2026';

    if (!isUsernameValid || !isPasswordValid) {
      return NextResponse.json(
        { success: false, error: 'نام کاربری یا رمز عبور اشتباه است' },
        { status: 401 }
      );
    }

    const now = Date.now();
    const randomHex = Math.random().toString(36).substring(2, 12).toUpperCase();
    const accessToken = `HTTPONLY_ACC_30D_${now}_${randomHex}`;
    const refreshToken = `HTTPONLY_REF_180D_${now}_${randomHex}`;

    const response = NextResponse.json({
      success: true,
      message: 'ورود امن با کوکی HttpOnly با موفقیت انجام شد',
      user: {
        username: 'admin',
        role: 'مدیر ارشد سیستم',
        sessionType: 'HttpOnly Secure Cookie (XSS Protected)',
      },
    });

    // Set Access Token in HttpOnly cookie (30 Days)
    response.cookies.set({
      name: 'admin_access_token',
      value: accessToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60, // 30 days in seconds
    });

    // Set Refresh Token in HttpOnly cookie (180 Days)
    response.cookies.set({
      name: 'admin_refresh_token',
      value: refreshToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 180 * 24 * 60 * 60, // 180 days in seconds
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: 'خطایی در پردازش درخواست ورود رخ داد' },
      { status: 500 }
    );
  }
}
