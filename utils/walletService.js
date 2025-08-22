import { db } from "../config/firebase";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

export const createWallet = async (userId, name, iconUrl, amount = 0) => {
  try {
    console.log("Creating wallet:", { userId, name, iconUrl, amount });
    
    const docRef = await addDoc(collection(db, "wallets"), {
      userId,
      name,
      iconUrl,
      amount,
      createdAt: serverTimestamp(),
    });
    
    console.log("Wallet created successfully with ID:", docRef.id);
    return { success: true, id: docRef.id };
  } catch (err) {
    console.error("Error creating wallet:", err);
    return { success: false, error: err.message };
  }
};

export const fetchUserWallets = async (userId) => {
  try {
    const q = query(collection(db, "wallets"), where("userId", "==", userId));
    const snapshot = await getDocs(q);

    const wallets = [];
    snapshot.forEach((doc) => {
      wallets.push({ id: doc.id, ...doc.data() });
    });

    return wallets;
  } catch (err) {
    console.error("Error fetching wallets:", err);
    return [];
  }
};

export const updateWallet = async (walletId, updates) => {
  try {
    console.log("Updating wallet:", { walletId, updates });
    
    const walletRef = doc(db, "wallets", walletId);
    await updateDoc(walletRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
    
    console.log("Wallet updated successfully");
    return { success: true };
  } catch (err) {
    console.error("Error updating wallet:", err);
    return { success: false, error: err.message };
  }
};

export const deleteWallet = async (walletId) => {
  try {
    console.log("Deleting wallet:", walletId);
    
    const walletRef = doc(db, "wallets", walletId);
    await deleteDoc(walletRef);
    
    console.log("Wallet deleted successfully");
    return { success: true };
  } catch (err) {
    console.error("Error deleting wallet:", err);
    return { success: false, error: err.message };
  }
};