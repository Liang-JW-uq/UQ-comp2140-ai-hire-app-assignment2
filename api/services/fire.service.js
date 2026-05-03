import fs from "fs";
import path from "path";
import admin from "firebase-admin";
import dotenv from "dotenv";

dotenv.config();

let db = null;

// Initialize Firebase Admin SDK
const initializeFirebase = () => {
    if (db) return db; // Already initialized
    
    try {
        const serviceAccountPath = process.env.FIREBASE_PRIVATE_KEY_PATH;
        if (!serviceAccountPath) {
            throw new Error("FIREBASE_PRIVATE_KEY_PATH environment variable is not set");
        }

        const absolutePath = path.resolve(process.cwd(), serviceAccountPath);
        
        if (!fs.existsSync(absolutePath)) {
            throw new Error(`Service account file not found at: ${absolutePath}`);
        }

        const serviceAccount = JSON.parse(fs.readFileSync(absolutePath, 'utf8'));

        const app = admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });

        db = admin.firestore(app);
        
        return db;
    } 
    catch (error) {
        console.error('Failed to initialize firebase Admin SDK:', error.message);
        process.exit(1);
    }
};

export { initializeFirebase, admin, db };