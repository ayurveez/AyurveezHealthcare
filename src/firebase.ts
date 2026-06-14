import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  getDocs, 
  setDoc, 
  doc, 
  deleteDoc,
  getDocFromServer,
  addDoc
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { Product, Appointment } from './types';
import { PRODUCTS } from './data';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId); /* CRITICAL: The app will break without this line */
export const auth = getAuth();

// Test Connection initially
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();

// Firestore error handling as mandated by SKILL.md
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// ---------------- PRODUCTS FIREBASE WRAPPERS ----------------

/**
 * Fetch all products from Firestore.
 * If collection is empty, seed it with initial products and return them.
 */
export async function fetchProductsFromFirestore(): Promise<Product[]> {
  const collectionName = 'products';
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    if (querySnapshot.empty) {
      console.log("Products Firestore collection is empty. Seeding DEFAULT products...");
      const seeded: Product[] = [];
      for (const prod of PRODUCTS) {
        const docRef = doc(db, collectionName, prod.id);
        await setDoc(docRef, prod);
        seeded.push(prod);
      }
      return seeded;
    }
    
    const results: Product[] = [];
    querySnapshot.forEach((doc) => {
      results.push(doc.data() as Product);
    });
    return results;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, collectionName);
    return [];
  }
}

/**
 * Save or update a single product in Firestore.
 */
export async function saveProductToFirestore(product: Product): Promise<void> {
  const collectionName = 'products';
  try {
    const docRef = doc(db, collectionName, product.id);
    await setDoc(docRef, product);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${collectionName}/${product.id}`);
  }
}

/**
 * Delete a product from Firestore.
 */
export async function deleteProductFromFirestore(productId: string): Promise<void> {
  const collectionName = 'products';
  try {
    const docRef = doc(db, collectionName, productId);
    await deleteDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${collectionName}/${productId}`);
  }
}

// ---------------- APPOINTMENTS FIREBASE WRAPPERS ----------------

/**
 * Fetch all appointments from Firestore.
 */
export async function fetchAppointmentsFromFirestore(defaultAppts: Appointment[]): Promise<Appointment[]> {
  const collectionName = 'appointments';
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    if (querySnapshot.empty) {
      console.log("Appointments Firestore collection is empty. Seeding default appointments...");
      const seeded: Appointment[] = [];
      for (const appt of defaultAppts) {
        const docRef = doc(db, collectionName, appt.id);
        await setDoc(docRef, appt);
        seeded.push(appt);
      }
      return seeded;
    }
    
    const results: Appointment[] = [];
    querySnapshot.forEach((doc) => {
      results.push(doc.data() as Appointment);
    });
    // Sort by id / date
    return results;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, collectionName);
    return [];
  }
}

/**
 * Save or update an appointment in Firestore.
 */
export async function saveAppointmentToFirestore(appointment: Appointment): Promise<void> {
  const collectionName = 'appointments';
  try {
    const docRef = doc(db, collectionName, appointment.id);
    await setDoc(docRef, appointment);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${collectionName}/${appointment.id}`);
  }
}
