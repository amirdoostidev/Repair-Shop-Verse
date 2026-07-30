import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const accessToken = req.cookies.get('admin_access_token')?.value;
    const refreshToken = req.cookies.get('admin_refresh_token')?.value;

    if (accessToken || refreshToken) {
      return NextResponse.json({
        authenticated: true,
        user: {
          username: 'admin',
          role: 'مدیر ارشد سیستم',
          security: 'کوکی HttpOnly فعال است (غیرقابل دسترسی برای کدهای جاوااسکریپت - ضد XSS)',
        },
        hasAccessToken: Boolean(accessToken),
        hasRefreshToken: Boolean(refreshToken),
      });
    }

    return NextResponse.json({
      authenticated: false,
      message: 'هیچ کوکی نشست معتبری یافت نشد',
    });
  } catch {
    return NextResponse.json({
      authenticated: false,
      error: 'خطا در بررسی نشست مدیریت',
    });
  }
}
