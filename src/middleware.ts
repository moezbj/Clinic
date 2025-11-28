"use server"
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/server/auth';

const roleFromSegment = (seg: string) => {
  if (seg === 'doctor') return 'Doctor';
  if (seg === 'pharmacy') return 'Pharmacy';
  if (seg === 'nurse') return 'Nurse';
  if (seg === 'radiologyLab') return 'RadiologyLab';
  if (seg === 'secretary') return 'Secretary';
  return null;
};

const pathForRole = (role: string) => {
  if (role === 'Doctor') return '/doctor';
  if (role === 'Pharmacy') return '/pharmacy';
  if (role === 'Nurse') return '/nurse';
  if (role === 'RadiologyLab') return '/radiologyLab';
  if (role === 'Secretary') return '/secretary';
  return '/login';
};

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const seg = pathname.split('/').filter(Boolean)[0] || '';
  const requiredRole = roleFromSegment(seg);

  if (!requiredRole) return NextResponse.next();

  const token = req.cookies.get('auth_token')?.value;
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  const payload = await verifyToken(token);
  if (!payload || payload.role !== requiredRole) {
    const url = req.nextUrl.clone();
    url.pathname = pathForRole(payload?.role || '');
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/doctor/:path*', '/pharmacy/:path*', '/nurse/:path*', '/radiologyLab/:path*', '/secretary/:path*'],
};