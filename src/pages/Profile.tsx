import { useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import {
  doc,
  getDoc,
  enableNetwork,
} from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [userData, setUserData]: any = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    enableNetwork(db);

    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      try {
        const docRef = doc(db, "users", user.uid);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          setUserData(snap.data());
        } else {
          setUserData({
            name: "User",
            email: user.email,
            phone: "Not available",
            role: "user",
          });
        }
      } catch (error) {
        console.error("🔥 Firestore error:", error);

        setUserData({
          name: "Offline User",
          email: user.email,
          phone: "N/A",
          role: "user",
        });
      }
    });

    return () => unsub();
  }, []);

  const logout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (!userData) {
    return <h2 style={{ padding: "20px" }}>Loading...</h2>;
  }

  return (
    <div className="profile-page">

      <div className="profile-card">

        <h2>👤 My Profile</h2>

        <div className="profile-row">
          <span>Name:</span>
          <p>{userData.name}</p>
        </div>

        <div className="profile-row">
          <span>Email:</span>
          <p>{userData.email}</p>
        </div>

        <div className="profile-row">
          <span>Phone:</span>
          <p>{userData.phone}</p>
        </div>

        <div className="profile-row">
          <span>Role:</span>
          <p>{userData.role}</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

      </div>

    </div>
  );
}