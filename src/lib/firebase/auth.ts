
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  type User as FirebaseUser,
} from 'firebase/auth';
import { auth, db } from './config';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import type { UserCredentials, UserSignupCredentials } from '@/types';

export const signUp = async (credentials: UserSignupCredentials) => {
  const userCredential = await createUserWithEmailAndPassword(auth, credentials.email, credentials.password);
  const user = userCredential.user;
  // Create user profile in Firestore
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || credentials.email.split('@')[0],
    isPremium: false,
    createdAt: new Date().toISOString(),
  });
  return user;
};

export const signIn = async (credentials: UserCredentials) => {
  const userCredential = await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
  return userCredential.user;
};

export const signInWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  // Check if user profile exists, if not create one
  const userDocRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    await setDoc(userDocRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      isPremium: false,
      createdAt: new Date().toISOString(),
    });
  }
  return user;
};

export const signOut = () => {
  return firebaseSignOut(auth);
};

export const onAuthStateChanged = (callback: (user: FirebaseUser | null) => void) => {
  return firebaseOnAuthStateChanged(auth, callback);
};
