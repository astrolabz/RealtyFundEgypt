"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const admin = __importStar(require("firebase-admin"));
const pg_1 = require("pg");
// --- INIZIALIZZAZIONE DI FIREBASE ADMIN ---
admin.initializeApp();
// --- CONFIGURAZIONE DEL POOL DI CONNESSIONI A POSTGRESQL ---
// Utilizziamo le variabili d'ambiente per la configurazione del database,
// come definito nel nostro file .env e nell'ambiente di IDX.
const pool = new pg_1.Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'realtyfundegypt',
    password: process.env.DB_PASSWORD || 'postgres',
    port: parseInt(process.env.DB_PORT || '5432'),
});
// ---------------------------------------------------------
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
app.use(express_1.default.json());
app.get('/', (req, res) => {
    res.send('Welcome to EgyptRealtyFund API');
});
// --- ENDPOINT DI REGISTRAZIONE UTENTE (AGGIORNATO CON DB) ---
app.post('/api/users/register', async (req, res) => {
    const { email, password, firstName, lastName, phone } = req.body;
    if (!email || !password || !firstName || !lastName || !phone) {
        return res.status(400).send('Email, password, firstName, lastName, and phone are required.');
    }
    let userRecord;
    try {
        // 1. Creazione utente in Firebase Auth
        userRecord = await admin.auth().createUser({
            email: email,
            password: password,
            displayName: `${firstName} ${lastName}`,
            phoneNumber: phone
        });
        // 2. Assegnazione del ruolo tramite Custom Claims
        const role = 'investor'; // Ruolo di default per la registrazione
        await admin.auth().setCustomUserClaims(userRecord.uid, { role });
        // 3. Inserimento dell'utente nel database PostgreSQL
        const client = await pool.connect();
        try {
            const query = 'INSERT INTO users(id, email, first_name, last_name, phone, role) VALUES($1, $2, $3, $4, $5, $6)';
            const values = [userRecord.uid, email, firstName, lastName, phone, role];
            await client.query(query, values);
        }
        finally {
            client.release(); // Rilascia il client al pool in ogni caso
        }
        console.log(`Successfully created user in Firebase & DB: ${userRecord.uid}`);
        res.status(201).send({ uid: userRecord.uid });
    }
    catch (error) {
        console.error('Error during user registration process:', error);
        // 4. LOGICA DI COMPENSAZIONE
        // Se la creazione dell'utente in Firebase ha avuto successo ma qualcosa
        // è andato storto dopo (es. errore DB), eliminiamo l'utente da Firebase
        // per mantenere la consistenza dei dati.
        if (userRecord) {
            console.log(`Attempting to roll back Firebase user creation for UID: ${userRecord.uid}`);
            await admin.auth().deleteUser(userRecord.uid);
            console.log(`Successfully rolled back Firebase user: ${userRecord.uid}`);
        }
        if (error.code === 'auth/email-already-exists') {
            return res.status(409).send('The email address is already in use by another account.');
        }
        if (error.code === 'auth/invalid-phone-number') {
            return res.status(400).send('The phone number is not valid.');
        }
        return res.status(500).send('An unexpected error occurred during registration.');
    }
});
// -----------------------------------------------------------
app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
});
