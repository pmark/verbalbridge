
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from './config';
import type { AppUser } from '@/types';

export const getUserProfile = async (uid: string): Promise<AppUser | null> => {
  const userDocRef = doc(db, 'users', uid);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists()) {
    return userDoc.data() as AppUser;
  }
  return null;
};

export const updateUserPremiumStatus = async (uid: string, isPremium: boolean): Promise<void> => {
  const userDocRef = doc(db, 'users', uid);
  await updateDoc(userDocRef, { isPremium });
};
