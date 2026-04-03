import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Smartphone, Mail } from 'lucide-react';

export default function Login() {
  const { login, updateFullName, user } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    if(phone.length >= 10) setStep(2); // Mock sending OTP
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if(otp === '1234') {
      login({ phone, role: 'user' });
      setStep(3); // Mock verification success -> move to Name capture
    } else {
      alert("Invalid OTP, use 1234");
    }
  };

  const handleGoogleLogin = () => {
    login({ email: "user@demo.com", role: 'user' });
    setStep(3); // Mock Google Login -> move to Name capture
  };

  const handleSaveName = (e) => {
    e.preventDefault();
    if(name.trim()) {
      updateFullName(name);
      navigate('/city-select'); // Proceed to city select
    }
  };

  if(user?.fullName) {
    // Already fully logged in
    navigate('/city-select');
  }

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card animate-fade-in" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Welcome to SalonBook</h2>
        
        {step === 1 && (
          <div>
            <button className="btn-secondary" style={{ width: '100%', marginBottom: '1rem' }} onClick={handleGoogleLogin}>
              <Mail size={18} /> Continue with Google
            </button>
            <div style={{ textAlign: 'center', margin: '1rem 0', color: 'var(--text-muted)' }}>OR</div>
            <form onSubmit={handleSendOtp}>
              <label className="input-label">Mobile Number</label>
              <input type="tel" className="input" placeholder="Enter mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} type="submit">
                <Smartphone size={18} /> Send OTP
              </button>
            </form>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="animate-fade-in">
            <label className="input-label">Enter OTP (Mock: 1234)</label>
            <input type="text" className="input" placeholder="OTP format: 1234" value={otp} onChange={(e) => setOtp(e.target.value)} required />
            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} type="submit">
              Verify OTP
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleSaveName} className="animate-fade-in">
            <h3 style={{ marginBottom: '1rem' }}>Almost there!</h3>
            <label className="input-label">Full Name (Mandatory)</label>
            <input type="text" className="input" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required />
            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} type="submit">
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
