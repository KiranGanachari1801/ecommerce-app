import { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../firebase/config";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);

  // ✅ FORM STATE
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const navigate = useNavigate();
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ LOGIN
const handleLogin = async () => {
  try {
    await signInWithEmailAndPassword(auth, form.email, form.password);

    alert("Login Successful ✅");

    // ✅ REDIRECT TO HOME
    navigate("/");

  } catch (err: any) {
    alert(err.message);
  }
};

  // ✅ SIGNUP WITH EXTRA DETAILS
 const handleSignup = async () => {
  try {
    const user = await createUserWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );

    await setDoc(doc(db, "users", user.user.uid), {
      uid: user.user.uid,
      name: form.name,
      email: form.email,
      phone: form.phone,
      role: "user",
      createdAt: new Date(),
    });

    alert("Signup Successful ✅");

    setIsSignup(false);

    // ✅ REDIRECT TO LOGIN
    navigate("/login");

  } catch (err: any) {
    alert(err.message);
  }
};
  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>{isSignup ? "Create Account" : "Login"}</h2>

        {/* ✅ SHOW ONLY IN SIGNUP */}
        {isSignup && (
          <>
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />
          </>
        )}

        {/* EMAIL */}
        <input
          name="email"
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />

        {/* PASSWORD */}
        <input
          name="password"
          type="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
        />

        {/* BUTTON */}
        <button onClick={isSignup ? handleSignup : handleLogin}>
          {isSignup ? "Signup" : "Login"}
        </button>

        {/* TOGGLE */}
        <p>
          {isSignup ? "Already have an account?" : "New user?"}
          <span
            onClick={() => setIsSignup(!isSignup)}
            style={{ color: "#f7b500", cursor: "pointer", marginLeft: "5px" }}
          >
            {isSignup ? "Login" : "Signup"}
          </span>
        </p>

      </div>
    </div>
  );
}