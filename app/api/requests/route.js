import prisma from '../../../lib/prisma';
import { NextResponse } from 'next/server';
import QRCode from 'qrcode';

const AUTHORIZED_ROLES = [
  'PrimeMinister',
  'FormerPrimeMinister',
  'FirstLady',
  'Minister',
  'Ambassador',
  'CountryDirector'
];

export async function POST(req) {
  try {
    const body = await req.json();
    
    // Validate authorized role
    if (!AUTHORIZED_ROLES.includes(body.role)) {
      return NextResponse.json(
        { message: 'Unauthorized role. Access denied.' },
        { status: 403 }
      );
    }

    // Create or find user
    let user = await prisma.user.findUnique({
      where: { email: 'test@mfa.gov.et' }
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: body.fullName,
          email: 'test@mfa.gov.et',
          role: body.role,
        },
      });
    }

    // Create request in database
    const request = await prisma.request.create({
      data: {
        dateOfRequest: new Date(body.dateOfRequest),
        fullName: body.fullName,
        positionTitle: body.positionTitle,
        embassyInstitution: body.embassyInstitution,
        flightDetails: body.flightDetails,
        flightDateTime: new Date(body.flightDateTime),
        purpose: body.purpose,
        welcomingPerson: body.welcomingPerson,
        welcomingPersonRole: body.welcomingPersonRole,
        digitalSignature: body.digitalSignature,
        complaintFeedback: body.complaintFeedback || null,
        status: 'Approved',
        userId: user.id,
      },
    });

    // Generate QR code
    const qrCodeId = `VIP-${request.id}-${Date.now()}`;
    const qrCodeData = await QRCode.toDataURL(qrCodeId);

    // Update request with QR code
    const updatedRequest = await prisma.request.update({
      where: { id: request.id },
      data: {
        qrCode: qrCodeData,
        qrCodeId: qrCodeId,
      },
    });

    return NextResponse.json(updatedRequest, { status: 201 });
  } catch (error) {
    console.error('Error creating request:', error);
    return NextResponse.json(
      { error: 'Failed to create request', details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const requests = await prisma.request.findMany({
      include: { user: true },
    });
    return NextResponse.json(requests);
  } catch (error) {
    console.error('Error fetching requests:', error);
    return NextResponse.json(
      { error: 'Failed to fetch requests' },
      { status: 500 }
    );
  }
}