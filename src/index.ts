
import express, { Express, Request, Response, NextFunction } from 'express';
import * as admin from 'firebase-admin';
import { Pool } from 'pg';
import { getStorage } from 'firebase-admin/storage';

interface AuthenticatedRequest extends Request {
  user?: admin.auth.DecodedIdToken;
}

admin.initializeApp({ /* ... */ });
const pool = new Pool({ /* ... */ });
const app: Express = express();
app.use(express.json());

// --- MIDDLEWARE (existing) ...
const isAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).send({ error: 'Forbidden: Administrator role required.'});
    }
    next();
};

// --- ENDPOINTS (existing) ...

// --- ENDPOINTS PER LA GESTIONE ADMIN DEI KYC ---

// GET /api/admin/kyc/pending - Elenca gli utenti in attesa di approvazione KYC
app.get('/api/admin/kyc/pending', [verifyFirebaseToken, isAdmin], async (req: Request, res: Response) => {
    const client = await pool.connect();
    try {
        const query = "SELECT id, email, first_name, last_name, kyc_document_path, created_at FROM users WHERE kyc_status = 'pending_review' ORDER BY updated_at ASC";
        const result = await client.query(query);
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching pending KYC requests:', error);
        res.status(500).send({ error: 'Failed to fetch pending KYC requests.' });
    } finally {
        client.release();
    }
});

// Funzione helper per aggiornare lo stato KYC di un utente
const updateUserKycStatus = async (userId: string, newStatus: string, adminUserId: string, rejectionReason: string | null, res: Response) => {
    if (!['approved', 'rejected'].includes(newStatus)) {
        return res.status(400).send({ error: 'Invalid target status.'});
    }

    const client = await pool.connect();
    try {
        const query = 'UPDATE users SET kyc_status = $1, kyc_reviewed_by = $2, kyc_rejection_reason = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 AND kyc_status = \'pending_review\' RETURNING id';
        const result = await client.query(query, [newStatus, adminUserId, rejectionReason, userId]);

        if (result.rowCount === 0) {
            return res.status(404).send({ error: 'User not found or not pending KYC review.' });
        }

        console.log(`Admin ${adminUserId} changed KYC status for user ${userId} to ${newStatus}`);
        // Qui, in un secondo momento, invieremo una notifica all'utente riguardo l'esito.

        res.status(200).send({ message: `User KYC status updated to ${newStatus}.`, userId });
    } catch (error) {
        console.error(`Error updating KYC status for user ${userId}:`, error);
        res.status(500).send({ error: 'Failed to update KYC status.' });
    } finally {
        client.release();
    }
};

// POST /api/admin/kyc/:userId/approve - Approva una richiesta KYC
app.post('/api/admin/kyc/:userId/approve', [verifyFirebaseToken, isAdmin], (req: AuthenticatedRequest, res: Response) => {
    updateUserKycStatus(req.params.userId, 'approved', req.user!.uid, null, res);
});

// POST /api/admin/kyc/:userId/reject - Rigetta una richiesta KYC
app.post('/api/admin/kyc/:userId/reject', [verifyFirebaseToken, isAdmin], (req: AuthenticatedRequest, res: Response) => {
    const { reason } = req.body;
    if (!reason) {
        return res.status(400).send({ error: 'A rejection reason is required.' });
    }
    updateUserKycStatus(req.params.userId, 'rejected', req.user!.uid, reason, res);
});

app.listen(process.env.PORT || 3000, () => console.log(`[server]: Server is running`));
