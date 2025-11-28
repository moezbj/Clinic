"use server"
import { SignJWT, jwtVerify } from 'jose';

export type Role = 'Doctor' | 'Pharmacy' | 'Nurse' | 'RadiologyLab' | 'Secretary';

export type Payload = {
  userId: string;
  email: string;
  role: Role;
};

const getSecret = () => {
  console.log('ee',process.env.JWT_SECRET)
  const secret = process.env.JWT_SECRET || "sfjsdflhkdfgdf44645fgdfgdf4g6231gdfsdf524645";
  if (!secret) throw new Error('JWT_SECRET is not set');
  return new TextEncoder().encode(secret);
};

export async function signToken(payload: Payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret());
}

export async function verifyToken(token: string): Promise<Payload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as Payload;
  } catch {
    return null;
  }
}