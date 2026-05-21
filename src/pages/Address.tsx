import { useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Address() {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    addressLine: "",
    pincode: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) return navigate("/login");

      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) {
        setAddresses(snap.data().addresses || []);
      }
    });

    return () => unsub();
  }, []);

  // ✅ ADD ADDRESS
  const addAddress = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const newAddress = { ...form, id: Date.now() };

    const updated = [...addresses, newAddress];

    await updateDoc(doc(db, "users", user.uid), {
      addresses: updated,
    });

    setAddresses(updated);
    setForm({ name: "", phone: "", addressLine: "", pincode: "" });
  };

  return (
    <div className="address-page">

      <h2>📍 Manage Addresses</h2>

      {/* FORM */}
      <div className="address-form">
        <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="Address" onChange={e => setForm({ ...form, addressLine: e.target.value })} />
        <input placeholder="Pincode" onChange={e => setForm({ ...form, pincode: e.target.value })} />

        <button onClick={addAddress}>Add Address</button>
      </div>

      {/* LIST */}
      {addresses.map((a) => (
        <div key={a.id} className="address-card">
          <p><b>{a.name}</b></p>
          <p>{a.addressLine}</p>
          <p>{a.phone}</p>
          <p>{a.pincode}</p>
        </div>
      ))}

    </div>
  );
}