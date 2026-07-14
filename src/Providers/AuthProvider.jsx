import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import axios from "axios";
import { auth } from "../config/firebase.config";
import { AuthContext } from "./AuthContext";
import { API_BASE_URL } from "../services/apiClient";

const googleProvider = new GoogleAuthProvider();

const createConfigError = () => {
  const err = new Error("Firebase is not configured in this environment.");
  err.code = "auth/missing-api-key";
  return err;
};

const syncJwtAndUser = async (currentUser) => {
  if (!currentUser?.email) return;
  try {
    const [jwtRes] = await Promise.all([
      axios.post(`${API_BASE_URL}/jwt`, { email: currentUser.email }),
      axios
        .post(`${API_BASE_URL}/users`, {
          email: currentUser.email,
          name: currentUser.displayName || currentUser.email.split("@")[0],
          photoURL: currentUser.photoURL || "",
        })
        .catch(() => null),
    ]);
    if (jwtRes?.data?.token) {
      localStorage.setItem("access-token", jwtRes.data.token);
    }
  } catch (err) {
    console.warn("Could not sync JWT with backend:", err?.message);
  }
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));

  const createUser = (email, password) => {
    if (!auth) return Promise.reject(createConfigError());
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signIn = (email, password) => {
    if (!auth) return Promise.reject(createConfigError());
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const googleSignIn = () => {
    if (!auth) return Promise.reject(createConfigError());
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const logOut = async () => {
    localStorage.removeItem("access-token");
    if (!auth) {
      setUser(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      await signOut(auth);
    } finally {
      setUser(null);
      setLoading(false);
    }
  };

  const updateUserProfile = async (name, photo) => {
    if (!auth?.currentUser) return;
    await updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
    setUser({ ...auth.currentUser });
    await syncJwtAndUser(auth.currentUser);
  };

  useEffect(() => {
    if (!auth) {
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        await syncJwtAndUser(currentUser);
        setUser(currentUser);
      } else {
        localStorage.removeItem("access-token");
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    signIn,
    googleSignIn,
    logOut,
    updateUserProfile,
    refreshJwt: () => syncJwtAndUser(auth?.currentUser),
  };

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
