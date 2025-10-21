
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { firebaseAdmin } from '@/lib/firebaseAdmin';

// Funzione middleware per verificare il token Firebase e il ruolo di admin
async function verifyAdmin(req: NextRequest) {
  const authorization = req.headers.get('Authorization');
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return { error: 'Unauthorized', status: 401 };
  }
  const token = authorization.split('Bearer ')[1];

  try {
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
    if (decodedToken.role !== 'admin') {
      return { error: 'Forbidden: Administrator role required.', status: 403 };
    }
    return { user: decodedToken };
  } catch (error) {
    return { error: 'Unauthorized', status: 401 };
  }
}

export async function POST(req: NextRequest, { params }: { params: { userId: string, action: string } }) {
  const adminVerification = await verifyAdmin(req);
  if (adminVerification.error) {
    return NextResponse.json({ error: adminVerification.error }, { status: adminVerification.status });
  }

  const { userId, action } = params;
  const adminUserId = adminVerification.user!.uid;
  let newStatus: string;
  let rejectionReason: string | null = null;

  if (action === 'approve') {
    newStatus = 'approved';
  } else if (action === 'reject') {
    newStatus = 'rejected';
    const body = await req.json();
    rejectionReason = body.reason;
    if (!rejectionReason) {
      return NextResponse.json({ error: 'A rejection reason is required.' }, { status: 400 });
    }
  } else {
    return NextResponse.json({ error: 'Invalid action.' }, { status: 400 });
  }

  const client = await db.connect();
  try {
    const query = 'UPDATE users SET kyc_status = $1, kyc_reviewed_by = $2, kyc_rejection_reason = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 AND kyc_status = \'pending_review\' RETURNING id';
    const result = await client.query(query, [newStatus, adminUserId, rejectionReason, userId]);

    if (result.rowCount === 0) {
      return NextResponse.json({ error: 'User not found or not pending KYC review.' }, { status: 404 });
    }

    console.log(`Admin ${adminUserId} changed KYC status for user ${userId} to ${newStatus}`);
    return NextResponse.json({ message: `User KYC status updated to ${newStatus}.`, userId }, { status: 200 });

  } catch (error) {
    console.error(`Error updating KYC status for user ${userId}:`, error);
    return NextResponse.json({ error: 'Failed to update KYC status.' }, { status: 500 });
  } finally {
    client.release();
  }
}
