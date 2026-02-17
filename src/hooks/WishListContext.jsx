import React, { createContext, useState, useEffect } from "react";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);

  const db = getFirestore();
  const auth = getAuth();

  // Track logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        loadWishlist(currentUser.uid);
      } else {
        setWishlist([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Load wishlist from Firestore
  const loadWishlist = async (userId) => {
    const userRef = doc(db, "wishlists", userId);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
      setWishlist(docSnap.data().items || []);
    } else {
      // Initialize wishlist if new user
      await setDoc(userRef, { items: [] });
      setWishlist([]);
    }
  };

  // Add product to wishlist
  const addToWishlist = async (product) => {
    if (!user) return alert("Please log in to save wishlist");

    const userRef = doc(db, "wishlists", user.uid);

    // Ensure doc exists first
    await setDoc(
      userRef,
      {
        items: arrayUnion(product),
      },
      { merge: true }
    );

    setWishlist((prev) => [...prev, product]);
  };

  // Remove product from wishlist
  const removeFromWishlist = async (productId) => {
    if (!user) return alert("Please log in to manage wishlist");

    const productToRemove = wishlist.find((item) => item.id === productId);
    if (!productToRemove) return;

    const userRef = doc(db, "wishlists", user.uid);

    await updateDoc(userRef, {
      items: arrayRemove(productToRemove),
    });

    setWishlist((prev) => prev.filter((item) => item.id !== productId));
  };

  // Toggle wishlist
  const toggleWishlist = (product) => {
    if (wishlist.find((item) => item.id === product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, toggleWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
