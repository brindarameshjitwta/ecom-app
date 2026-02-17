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

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const db = getFirestore();
  const auth = getAuth();

  // Track logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        loadCart(currentUser.uid);
      } else {
        setCart([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Load cart from Firestore
  const loadCart = async (userId) => {
    const userRef = doc(db, "carts", userId);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
      setCart(docSnap.data().items || []);
    } else {
      // Create empty cart if new user
      await setDoc(userRef, { items: [] });
      setCart([]);
    }
  };

  // Add to cart
  const addToCart = async (product) => {
    if (!user) return alert("Please log in to add items to cart");

    const normalizedProduct = {
      ...product,
      image: product.thumbnail || product.image || "",
      qty: 1,
    };

    const existing = cart.find((item) => item.id === normalizedProduct.id);

    if (existing) {
      // update quantity instead of duplicating
      changeQty(normalizedProduct.id, existing.qty + 1);
    } else {
      const userRef = doc(db, "carts", user.uid);
      await updateDoc(userRef, {
        items: arrayUnion(normalizedProduct),
      });

      setCart((prev) => [...prev, normalizedProduct]);
    }
  };

  // Remove from cart
  const removeFromCart = async (id) => {
    if (!user) return alert("Please log in to manage cart");

    const productToRemove = cart.find((item) => item.id === id);
    if (!productToRemove) return;

    const userRef = doc(db, "carts", user.uid);
    await updateDoc(userRef, {
      items: arrayRemove(productToRemove),
    });

    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Change quantity
  const changeQty = async (id, newQty) => {
    if (!user) return alert("Please log in to manage cart");

    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, qty: newQty } : item
    );

    const userRef = doc(db, "carts", user.uid);
    await setDoc(userRef, { items: updatedCart });

    setCart(updatedCart);
  };

  // Clear entire cart
  const clearCart = async () => {
    if (!user) return alert("Please log in to clear cart");

    const userRef = doc(db, "carts", user.uid);
    await setDoc(userRef, { items: [] });

    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, changeQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
