import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../config/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export const registerUser = async (email, password, name) => {
  if (!email || !password || !name) {
    return { success: false, error: "All fields are required." };
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    await updateProfile(user, { displayName: name });

    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      name,
      createdAt: serverTimestamp(),
    });

    return { success: true, user };
  } catch (error) {
    let message = "Something went wrong. Please try again.";

    switch (error.code) {
      case "auth/email-already-in-use":
        message = "This email is already in use.";
        break;
      case "auth/invalid-email":
        message = "Invalid email format.";
        break;
      case "auth/weak-password":
        message = "Password should be at least 6 characters.";
        break;
      default:
        message = error.message;
    }

    return { success: false, error: message };
  }
};

export const loginUser = async (email, password) => {
  if (!email || !password) {
    return { success: false, error: "Please enter both email and password." };
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    let message = "Login failed. Please try again.";

    switch (error.code) {
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        message = "Incorrect email or password.";
        break;
      case "auth/invalid-email":
        message = "Invalid email format.";
        break;
      default:
        message = "Login failed: " + error.message;
    }

    return { success: false, error: message };
  }
};

