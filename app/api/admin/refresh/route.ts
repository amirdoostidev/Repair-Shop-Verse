import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const refreshToken = req.cookies.get('admin_refresh_token')?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { success: false, error: 'رفرش توکن HttpOnly موجود نیست یا منقضی شده است' },
        { status: 401 }
      );
    }

    const now = Date.now();
    const randomHex = Math.random().toString(36).substring(2, 12).toUpperCase();
    const newAccessToken = `HTTPONLY_ACC_30D_REFRESHED_${now}_${randomHex}`;

    const response = NextResponse.json({
      success: true,
      message: 'توکن دسترسی (Access Token) به طور خودکار در لایه سرور تمدید شد (کوکی HttpOnly جدید ۳۰ روزه صادر شد)',
    });

    response.cookies.set({
      name: 'admin_access_token',
      value: newAccessToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: 'خطا در تمدید توکن' },
      { status: 500 }
    );
  }
}
