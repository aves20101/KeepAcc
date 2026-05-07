import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth();

export const initAuth = async () => {
  // If anonymous auth fails, we'll still proceed. 
  // Firestore rules have been adjusted to allow access via walletId for sharing.
  if (!auth.currentUser) {
    try {
      await signInAnonymously(auth);
      console.log('Signed in anonymously');
    } catch (error) {
      console.warn('Anonymous sign-in failed or restricted. Proceeding with walletId only.', error);
    }
  }
};
