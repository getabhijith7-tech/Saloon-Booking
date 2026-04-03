import { useState, useEffect } from "react";

function App() {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [salons, setSalons] = useState([]);

  // Send OTP
  const sendOtp = async () => {
    const res = await fetch("http://localhost:3000/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, phone }),
    });

    const data = await res.json();
    alert("OTP: " + data.otp);
    setStep(2);
  };

  // Verify OTP
  const verifyOtp = async () => {
    const res = await fetch("http://localhost:3000/api/users/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone, otp }),
    });

    const data = await res.json();

    if (data.message === "User verified") {
      alert("Login successful ✅");
      setStep(3);
      fetchSalons();
    } else {
      alert("Invalid OTP ❌");
    }
  };

  // Fetch salons
  const fetchSalons = async () => {
    const res = await fetch("http://localhost:3000/api/salons");
    const data = await res.json();
    setSalons(data);
  };

  // Book slot
  const bookSlot = async (salonId) => {
    const res = await fetch("http://localhost:3000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        salonId,
        time: "10:00 AM",
      }),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Salon Booking 💈</h1>

      {/* Step 1 */}
      {step === 1 && (
        <>
          <input
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <input
            placeholder="Phone"
            onChange={(e) => setPhone(e.target.value)}
          />
          <br />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <>
          <input
            placeholder="Enter OTP"
            onChange={(e) => setOtp(e.target.value)}
          />
          <br />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div>
          <h2>Available Salons</h2>

          {salons.map((salon) => (
            <div
              key={salon._id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px",
              }}
            >
              <h3>{salon.name}</h3>
              <p>Location: {salon.location}</p>

              <button onClick={() => bookSlot(salon._id)}>
                Book 10:00 AM
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
