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
  orderBy,
  limit,
  serverTimestamp,
  increment,
} from "firebase/firestore";
import { updateWallet } from "./walletService";

export const createTransaction = async (
  userId,
  type,
  amount,
  category,
  description,
  walletId
) => {
  try {
    const docRef = await addDoc(collection(db, "transactions"), {
      userId,
      type,
      amount: parseFloat(amount),
      category,
      description,
      walletId,
      createdAt: serverTimestamp(),
    });

    if (type === "income") {
      await updateWallet(walletId, {
        amount: increment(parseFloat(amount)),
      });
    } else if (type === "expense") {
      await updateWallet(walletId, {
        amount: increment(-parseFloat(amount)),
      });
    }

    return { success: true, id: docRef.id };
  } catch (err) {
    console.error("Error creating transaction:", err);
    return { success: false, error: err.message };
  }
};

export const fetchUserTransactions = async (userId, limitCount = 10) => {
  try {
    const q = query(
      collection(db, "transactions"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);

    const transactions = [];
    snapshot.forEach((doc) => {
      transactions.push({ id: doc.id, ...doc.data() });
    });

    return transactions;
  } catch (err) {
    console.error("Error fetching transactions:", err);
    return [];
  }
};

export const getTransactionSummary = async (userId) => {
  try {
    const q = query(
      collection(db, "transactions"),
      where("userId", "==", userId)
    );
    const snapshot = await getDocs(q);

    let totalIncome = 0;
    let totalExpense = 0;

    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.type === "income") {
        totalIncome += data.amount || 0;
      } else if (data.type === "expense") {
        totalExpense += data.amount || 0;
      }
    });

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
    };
  } catch (err) {
    console.error("Error getting transaction summary:", err);
    return { totalIncome: 0, totalExpense: 0, balance: 0 };
  }
};

export const deleteTransaction = async (transaction) => {
  try {
    console.log("Deleting transaction:", transaction.id);

    if (transaction.walletId) {
      await updateWallet(transaction.walletId, {
        amount:
          transaction.type === "income"
            ? increment(-parseFloat(transaction.amount))
            : increment(parseFloat(transaction.amount)),
      }).catch((e) => console.warn("Wallet revert error:", e));
    }

    const transactionRef = doc(db, "transactions", transaction.id);
    await deleteDoc(transactionRef);

    console.log("Transaction deleted successfully");
    return { success: true };
  } catch (err) {
    console.error("Error deleting transaction:", err);
    return { success: false, error: err.message };
  }
};

export const updateTransaction = async (
  transactionId,
  newData,
  oldTransaction
) => {
  try {
    if (
      newData.walletId !== oldTransaction.walletId ||
      newData.amount !== oldTransaction.amount ||
      newData.type !== oldTransaction.type
    ) {
      if (oldTransaction.walletId) {
        await updateWallet(oldTransaction.walletId, {
          amount:
            oldTransaction.type === "income"
              ? increment(-parseFloat(oldTransaction.amount))
              : increment(parseFloat(oldTransaction.amount)),
        });
      }

      if (newData.walletId) {
        await updateWallet(newData.walletId, {
          amount:
            newData.type === "income"
              ? increment(parseFloat(newData.amount))
              : increment(-parseFloat(newData.amount)),
        });
      }
    }

    const docRef = doc(db, "transactions", transactionId);
    await updateDoc(docRef, {
      ...newData,
      updatedAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error("Error updating transaction:", error);
    return { success: false, error: error.message };
  }
};
