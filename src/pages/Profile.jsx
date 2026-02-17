import React, { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
} from "firebase/firestore";
import "../styles/Profile.css";

const Profile = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    photoURL: "", // Base64 image
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  const user = auth.currentUser;

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      setForm((prev) => ({ ...prev, email: user.email ?? "" }));

      try {
        const profileDoc = await getDoc(doc(db, "profiles", user.uid));
        if (profileDoc.exists()) {
          setForm((prev) => ({ ...prev, ...profileDoc.data() }));
        } else {
          const ordersRef = collection(db, "orders");
          const q = query(
            ordersRef,
            where("userId", "==", user.uid),
            orderBy("createdAt", "desc"),
            limit(1)
          );
          const ordersSnap = await getDocs(q);

          let shipping = {};
          if (!ordersSnap.empty) shipping = ordersSnap.docs[0].data().shipping || {};

          setForm((prev) => ({
            ...prev,
            fullName: user.displayName || shipping.fullName || "",
            phone: shipping.phone || prev.phone,
            address: shipping.address || prev.address,
            city: shipping.city || prev.city,
            state: shipping.state || prev.state,
            zip: shipping.zip || prev.zip,
            email: user.email,
            photoURL: "", // default blank
          }));
        }
      } catch (err) {
        console.error("Error fetching profile/order data:", err);
      }
    };

    fetchProfile();
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Convert image to Base64 and update form
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, photoURL: reader.result }));
      setConfirmation("✅ Image updated!");
    };
    reader.readAsDataURL(file);
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!/^[0-9]{10}$/.test(form.phone)) newErrors.phone = "Phone must be 10 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!/^[0-9]{5,6}$/.test(form.zip)) newErrors.zip = "Invalid ZIP code";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if ((step === 1 && !validateStep1()) || (step === 2 && !validateStep2())) return;
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!user) throw new Error("User not logged in");
      await setDoc(doc(db, "profiles", user.uid), form);
      setConfirmation("✅ Profile updated successfully!");
    } catch (error) {
      setConfirmation(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div className="profile-container">
      {/* LEFT SECTION */}
      <div className="profile-left">
        <div className="user-card">
          <div className="image-container">
            <img
              src={form.photoURL || "https://via.placeholder.com/150"}
              alt="User"
              className="user-image"
            />
            <label className="edit-image-btn">
              ✏️
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: "none" }}
              />
            </label>
          </div>
          <h2>{form.fullName || "User Name"}</h2>
          <p>{form.email}</p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="profile-right">
        <h2>My Profile</h2>
        {confirmation && <div className="confirmation-message">{confirmation}</div>}

        <div className="step-indicator">
          <div className={step >= 1 ? "active" : ""}>1. User Info</div>
          <div className={step >= 2 ? "active" : ""}>2. Address</div>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          {step === 1 && (
            <>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <span className="error">{errors.fullName}</span>}

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                disabled
              />
              {errors.email && <span className="error">{errors.email}</span>}

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="error">{errors.phone}</span>}

              <div className="form-nav">
                <button type="button" onClick={nextStep} className="next-btn">
                  Next
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
              />
              {errors.address && <span className="error">{errors.address}</span>}

              <input
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />
              {errors.city && <span className="error">{errors.city}</span>}

              <input
                type="text"
                name="state"
                placeholder="State"
                value={form.state}
                onChange={handleChange}
              />
              {errors.state && <span className="error">{errors.state}</span>}

              <input
                type="text"
                name="zip"
                placeholder="ZIP Code"
                value={form.zip}
                onChange={handleChange}
              />
              {errors.zip && <span className="error">{errors.zip}</span>}

              <div className="form-nav">
                <button type="button" onClick={prevStep} className="prev-btn">
                  Back
                </button>
                <button type="submit" className="save-btn">
                  Save Profile
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;
