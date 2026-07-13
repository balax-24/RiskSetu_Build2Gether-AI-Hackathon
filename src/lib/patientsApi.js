// Thin data-access layer over the `patients` Firestore collection.
// Pages/components call these functions rather than touching the Firebase
// SDK directly — keeps Firestore specifics in one place.
import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebaseClient";

const COLLECTION = "patients";

let isOfflineMode = false;

function activateOfflineMode() {
  if (!isOfflineMode) {
    isOfflineMode = true;
    window.dispatchEvent(new Event("offline-mode-changed"));
  }
}

// Helper to handle Firebase promises with a timeout
const withTimeout = (promise, ms = 2000) => {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), ms))
  ]);
};

// Fallback to localStorage for hackathon demo reliability
const getLocalPatients = () => JSON.parse(localStorage.getItem("mock_patients") || "[]");
const saveLocalPatients = (data) => localStorage.setItem("mock_patients", JSON.stringify(data));

export function getOfflineStatus() {
  return isOfflineMode;
}

export async function getPatients() {
  if (isOfflineMode) return getLocalPatients().sort((a, b) => b.createdAt - a.createdAt);
  try {
    const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
    const snap = await withTimeout(getDocs(q));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn("Firebase failed, switching to offline mode", err);
    activateOfflineMode();
    return getLocalPatients().sort((a, b) => b.createdAt - a.createdAt);
  }
}

export async function createPatient(data) {
  if (isOfflineMode) {
    const localData = getLocalPatients();
    const id = "mock_" + Date.now();
    localData.push({ id, ...data, createdAt: Date.now() });
    saveLocalPatients(localData);
    return id;
  }
  try {
    const ref = await withTimeout(addDoc(collection(db, COLLECTION), {
      ...data,
      createdAt: serverTimestamp(),
    }));
    return ref.id;
  } catch (err) {
    console.warn("Firebase failed, switching to offline mode", err);
    activateOfflineMode();
    const localData = getLocalPatients();
    const id = "mock_" + Date.now();
    localData.push({ id, ...data, createdAt: Date.now() });
    saveLocalPatients(localData);
    return id;
  }
}

export async function getPatient(id) {
  if (isOfflineMode || id.startsWith("mock_")) {
    const localData = getLocalPatients();
    return localData.find(p => p.id === id) || null;
  }
  try {
    const snap = await withTimeout(getDoc(doc(db, COLLECTION, id)));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() };
  } catch (err) {
    console.warn("Firebase failed, switching to offline mode", err);
    activateOfflineMode();
    const localData = getLocalPatients();
    return localData.find(p => p.id === id) || null;
  }
}

export async function updateReferralStatus(id, status) {
  return updatePatientRecord(id, { referralStatus: status });
}

export async function updatePatientRecord(id, updates) {
  if (isOfflineMode || id.startsWith("mock_")) {
    let localData = getLocalPatients();
    localData = localData.map(p => p.id === id ? { ...p, ...updates } : p);
    saveLocalPatients(localData);
    return;
  }
  try {
    await withTimeout(updateDoc(doc(db, COLLECTION, id), updates));
  } catch (err) {
    console.warn("Firebase failed, switching to offline mode", err);
    activateOfflineMode();
    let localData = getLocalPatients();
    localData = localData.map(p => p.id === id ? { ...p, ...updates } : p);
    saveLocalPatients(localData);
  }
}

/**
 * Subscribes to all patients, ordered by most recent first.
 * Returns an unsubscribe function — call it in a useEffect cleanup.
 */
export function subscribeToPatients(callback, onError) {
  if (isOfflineMode) {
    const local = getLocalPatients().sort((a, b) => b.createdAt - a.createdAt);
    callback(local);
    // In strict offline mode, simulate a listener by hooking into our save method if we wanted, 
    // but for the demo we'll just return it once. The dashboard mostly re-renders anyway.
    return () => {};
  }

  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  
  // Attempt to use Firestore listener
  try {
    let hasReturnedFirstResult = false;
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        hasReturnedFirstResult = true;
        const patients = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        callback(patients);
      },
      (err) => {
        console.error("Firestore subscription error:", err);
        activateOfflineMode();
        const local = getLocalPatients().sort((a, b) => b.createdAt - a.createdAt);
        callback(local);
      }
    );

    // If it hangs forever, trigger fallback after 1.5s
    setTimeout(() => {
      if (!hasReturnedFirstResult) {
        activateOfflineMode();
        const local = getLocalPatients().sort((a, b) => b.createdAt - a.createdAt);
        if (local.length > 0) callback(local);
      }
    }, 1500);

    return unsubscribe;
  } catch (err) {
    activateOfflineMode();
    const local = getLocalPatients().sort((a, b) => b.createdAt - a.createdAt);
    callback(local);
    return () => {};
  }
}
