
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

export async function GET(req: NextRequest) {
  const adminVerification = await verifyAdmin(req);
  if (adminVerification.error) {
    return NextResponse.json({ error: adminVerification.error }, { status: adminVerification.status });
  }

  const client = await db.connect();
  try {
    const query = "SELECT id, email, first_name, last_name, kyc_document_path, created_at FROM users WHERE kyc_status = 'pending_review' ORDER BY updated_at ASC";
    const result = await client.query(query);
    return NextResponse.json(result.rows, { status: 200 });
  } catch (error) {
    console.error('Error fetching pending KYC requests:', error);
    return NextResponse.json({ error: 'Failed to fetch pending KYC requests.' }, { status: 500 });
  } finally {
    client.release();
  }
}
