import React, { useState, useContext } from "react";
import { CartContext } from "../hooks/CartContext";
import { useNavigate } from "react-router-dom";
import { db, auth } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "../styles/CheckoutPage.css";
import { OrdersContext } from "../hooks/OrdersContext";

// Stripe imports
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

// Load Stripe with your test public key
const stripePromise = loadStripe("pk_test_51Raw3VPrHY2uRtzpKMaySI6LyUMc8Oirt02Qtho1JRCZIm7ainDdnaBnhNDepFOrDT18N5Uy3pBc5qvpcoaFwazz000NluAtNx"); // replace with your test key

const StripePaymentForm = ({ form, setForm, nextStep, setErrors, prevStep }) => {
  const stripe = useStripe();
  const elements = useElements();

  const handleStripePayment = async () => {
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
      billing_details: {
        name: form.cardName,
        email: form.email,
      },
    });

    if (error) {
      setErrors({ cardNumber: error.message });
    } else {
      console.log("Stripe test payment method created:", paymentMethod);

      setForm(prev => ({
        ...prev,
        paymentMethodId: paymentMethod.id,
        transactionId: paymentMethod.id,
      }));

      nextStep();
    }
  };

  return (
    <>
      <CardElement options={{ hidePostalCode: true }} />

      <div className="form-nav">
        <button type="button" onClick={prevStep} className="prev-btn">
          Back
        </button>
        <button type="button" onClick={handleStripePayment} className="next-btn">
          Next
        </button>
      </div>
    </>
  );
};



const CheckoutPage = () => {
  const { refreshOrders } = useContext(OrdersContext);
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: ""
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validateStep1 = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!/^[0-9]{10}$/.test(form.phone)) newErrors.phone = "Phone must be 10 digits";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!/^[0-9]{5,6}$/.test(form.zip)) newErrors.zip = "Invalid ZIP code";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!form.cardName.trim()) newErrors.cardName = "Card name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const saveOrderToFirestore = async () => {
    try {
      console.log("Placing order for user:", auth.currentUser);
      console.log("Order details:", form);
      const userId = auth.currentUser ? auth.currentUser.uid : null;

      await addDoc(collection(db, "orders"), {
  userId: userId,
  shipping: {
    fullName: form.fullName,
    email: form.email,
    phone: form.phone,
    address: form.address,
    city: form.city,
    state: form.state,
    zip: form.zip,
  },
  payment: {
    paymentMethodId: form.paymentMethodId || null,
    transactionId: form.transactionId || null,
  },
  cart: cart.map(item => ({
    id: item.id,
    title: item.title,
    price: item.price,
    qty: item.qty,
    image: item.image ?? ""
  })),
  totalAmount: cart.reduce((acc, item) => acc + item.price * item.qty, 0),
  createdAt: serverTimestamp(),
});

      clearCart();
      setConfirmation("✅ Order placed successfully! Thank you for shopping with us.");
      navigate("/order-confirmation");
    } catch (error) {
      setConfirmation(`❌ Error placing order: ${error.message}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveOrderToFirestore();
  };

  return (
    <div className="checkout-wrapper">
      <h2>Checkout</h2>
      {confirmation && <div className="confirmation-message">{confirmation}</div>}
      <div className="step-indicator">
        <div className={step >= 1 ? "active" : ""}>1. Shipping</div>
        <div className={step >= 2 ? "active" : ""}>2. Payment</div>
        <div className={step >= 3 ? "active" : ""}>3. Review</div>
      </div>

      <div className="checkout-content">
        <form className="checkout-form" onSubmit={handleSubmit}>
          {step === 1 && (
            <>
              <h3>Shipping Details</h3>
              <input type="text" name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} />
              {errors.fullName && <span className="error">{errors.fullName}</span>}
              <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="error">{errors.email}</span>}
              <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
              {errors.phone && <span className="error">{errors.phone}</span>}
              <input type="text" name="address" placeholder="Address" value={form.address} onChange={handleChange} />
              {errors.address && <span className="error">{errors.address}</span>}
              <input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} />
              {errors.city && <span className="error">{errors.city}</span>}
              <input type="text" name="state" placeholder="State" value={form.state} onChange={handleChange} />
              {errors.state && <span className="error">{errors.state}</span>}
              <input type="text" name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleChange} />
              {errors.zip && <span className="error">{errors.zip}</span>}
              <div className="form-nav">
                <button type="button" onClick={nextStep} className="next-btn">Next</button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3>Payment Details</h3>
              <input type="text" name="cardName" placeholder="Name on Card" value={form.cardName} onChange={handleChange} />
              {errors.cardName && <span className="error">{errors.cardName}</span>}

              {/* Stripe Elements */}
              <Elements stripe={stripePromise}>
                <StripePaymentForm form={form}   setForm={setForm}   nextStep={nextStep} setErrors={setErrors} prevStep={prevStep} />
              </Elements>

              
            </>
          )}

          {step === 3 && (
            <>
              <h3>Review & Confirm</h3>
              <div className="review-section">
                <h4>Shipping:</h4>
                <p>{form.fullName}, {form.address}, {form.city}, {form.state}, {form.zip}</p>
                <p>Email: {form.email} | Phone: {form.phone}</p>
                <h4>Payment:</h4>
                <p>Transaction ID :  {form.transactionId}</p>
                <h4>Order Summary:</h4>
                <ul className="review-items">
                  {cart.map((item, idx) => (
                    <li key={idx} className="review-item">
                      <img src={item.image} alt={item.title} className="review-img" />
                      <div className="review-details">
                        <p className="review-title">{item.title}</p>
                        <p>Qty: {item.qty}</p>
                        <p>₹{item.price * item.qty}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <h4>Total: ₹{cart.reduce((acc, item) => acc + item.price * item.qty, 0)}</h4>
              </div>
              <div className="form-nav">
                <button type="button" onClick={prevStep} className="prev-btn">Back</button>
                <button type="submit" className="checkout-btn">Place Order</button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
