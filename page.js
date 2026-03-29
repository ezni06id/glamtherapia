
"use client";
import { useState } from "react";

export default function Page() {
  const ADMIN_PHONE = "07044258402";
  const ADMIN_PASSWORD = "glam1234";

  const [user, setUser] = useState(null);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const [form, setForm] = useState({
    name: "",
    service: "",
    length: "",
    type: "",
    date: "",
    time: "",
    notes: ""
  });

  const [bookings, setBookings] = useState([]);

  const login = () => {
    if (phone === ADMIN_PHONE) {
      if (password !== ADMIN_PASSWORD) {
        alert("Wrong admin password");
        return;
      }
      setIsAdmin(true);
    }
    setUser(phone);
  };

  const book = () => {
    setBookings([...bookings, { ...form, phone }]);
    alert("Booked! Remember 30% deposit confirms booking.");
  };

  if (!user) {
    return (
      <div style={{ display:'flex', height:'100vh', alignItems:'center', justifyContent:'center' }}>
        <div style={{ padding:20, background:'#fff', borderRadius:20, width:300 }}>
          <h2 style={{ color:'#d63384' }}>Glamtherapia 💅</h2>
          <input placeholder="Phone" onChange={e=>setPhone(e.target.value)} style={{ width:'100%', marginBottom:10 }} />
          {phone === ADMIN_PHONE && (
            <input placeholder="Admin Password" type="password" onChange={e=>setPassword(e.target.value)} style={{ width:'100%', marginBottom:10 }} />
          )}
          <button onClick={login} style={{ width:'100%', padding:10, background:'#d63384', color:'#fff' }}>
            Enter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding:20 }}>
      <h1 style={{ color:'#d63384' }}>Glamtherapia 💖</h1>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
        <div style={{ background:'#fff', padding:20, borderRadius:20 }}>
          <h3>Book Appointment</h3>

          <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} />
          <input placeholder="Service" onChange={e=>setForm({...form,service:e.target.value})} />
          <input placeholder="Length" onChange={e=>setForm({...form,length:e.target.value})} />
          <input type="date" onChange={e=>setForm({...form,date:e.target.value})} />
          <input placeholder="Time" onChange={e=>setForm({...form,time:e.target.value})} />

          <textarea placeholder="Notes" onChange={e=>setForm({...form,notes:e.target.value})} />

          <button onClick={book} style={{ background:'#d63384', color:'#fff', padding:10, marginTop:10 }}>
            Book
          </button>

          <p style={{ fontSize:12 }}>
            30% deposit required. No refunds. Be punctual.
          </p>
        </div>

        <div style={{ background:'#fff', padding:20, borderRadius:20 }}>
          <h3>Payment</h3>
          <p>Access Bank</p>
          <p>1815430666</p>
          <p>Ezni Inieabasi Daniel</p>

          <h3>Contact</h3>
          <p>WhatsApp: 07044258402</p>
          <p>Email: ezni06id@gmail.com</p>
        </div>
      </div>

      {isAdmin && (
        <div style={{ marginTop:20, background:'#fff', padding:20 }}>
          <h2>Admin Dashboard</h2>
          {bookings.map((b,i)=>(
            <div key={i} style={{ borderBottom:'1px solid #ddd' }}>
              <p>{b.name} - {b.phone}</p>
              <p>{b.service} | {b.date} | {b.time}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
