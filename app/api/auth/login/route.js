import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';
import { AUTHORIZED_ROLES } from '../../../utils/auth';

export async function POST(req) {
  try {
    const { email, password, role } = await req.json();

    // Mock authentication - in production, use proper password hashing
    const validCredentials = {
      'minister@mfa.gov.et': 'password123',
      'pm@mfa.gov.et': 'password123',
      'ambassador@mfa.gov.et': 'password123',
    };

    if (!validCredentials[email] || validCredentials[email] !== password) {
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Check if role is authorized
    if (!AUTHORIZED_ROLES.includes(role)) {
      return NextResponse.json(
        { message: 'Unauthorized role' },
        { status: 403 }
      );
    }

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: email.split('@')[0],
          email,
          role,
        },
      });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { message: 'Login failed', error: error.message },
      { status: 500 }
    );
  }
}