import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function SalonDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [salon, setSalon] = useState(null);

  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [paymentOption, setPaymentOption] = useState('');

  useEffect(() => {
    fetch(`http://localhost:5000/api/salons/${id}`)
      .then(res => res.json())
      .then(data => setSalon(data));
  }, [id]);

  if (!salon) return <div className="container" style={{ paddingTop: '4rem' }}>Loading...</div>;

  const toggleService = (srv) => {
    if (selectedServices.find(s => s._id === srv._id)) {
      setSelectedServices(selectedServices.filter(s => s._id !== srv._id));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const totalAmount = selectedServices.reduce((sum, srv) => sum + srv.price, 0);

  const handleBooking = async () => {
    try {
      const payload = {
        user,
        salon: salon._id,
        date,
        timeSlot,
        services: selectedServices,
        paymentModel: paymentOption,
        totalAmount,
        feePaid: paymentOption === 'AdvanceFee' ? 9 : 0
      };

      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setStep(4);
      }
    } catch (err) {
      alert("Error creating booking.");
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <button className="btn-secondary" style={{ marginBottom: '1rem', padding: '0.5rem 1rem' }} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '2rem' }}>
        <div>
          <img src={salon.images[0]} alt={salon.name} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }} />
          <h1>{salon.name}</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{salon.address}</p>

          {step === 1 && (
            <div className="animate-fade-in">
              <h3>Select Services</h3>
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {salon.services.map(srv => (
                  <label key={srv._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderColor: selectedServices.find(s => s._id === srv._id) ? 'var(--primary)' : 'var(--border)' }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{srv.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{srv.duration} mins</div>
                    </div>
                    <div>
                      <span style={{ marginRight: '1rem', fontWeight: 600 }}>₹{srv.price}</span>
                      <input type="checkbox" checked={!!selectedServices.find(s => s._id === srv._id)} onChange={() => toggleService(srv)} />
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <h3>Select Date & Time</h3>
              <div style={{ marginTop: '1rem' }}>
                <label className="input-label">Date</label>
                <input type="date" className="input" style={{ marginBottom: '1.5rem' }} value={date} onChange={e => setDate(e.target.value)} />

                <label className="input-label">Time Slot</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {['10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '04:00 PM', '05:00 PM'].map(slot => (
                    <button key={slot} className={timeSlot === slot ? 'btn-primary' : 'btn-secondary'} onClick={() => setTimeSlot(slot)}>
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in">
              <h3>Payment Options</h3>
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', borderColor: paymentOption === 'AdvanceFee' ? 'var(--primary)' : 'var(--border)' }}>
                  <input type="radio" name="payment" value="AdvanceFee" checked={paymentOption === 'AdvanceFee'} onChange={() => setPaymentOption('AdvanceFee')} />
                  <div>
                    <div style={{ fontWeight: 600 }}>Pay via UPI/Razorpay (₹9 Confirmation Fee)</div>
                    <div style={{ color: 'var(--success)', fontSize: '0.875rem' }}>High Priority Booking</div>
                  </div>
                </label>

                <label className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', borderColor: paymentOption === 'PayAtSalon' ? 'var(--primary)' : 'var(--border)' }}>
                  <input type="radio" name="payment" value="PayAtSalon" checked={paymentOption === 'PayAtSalon'} onChange={() => setPaymentOption('PayAtSalon')} />
                  <div>
                    <div style={{ fontWeight: 600 }}>Pay at Salon</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Standard Booking Queue</div>
                  </div>
                </label>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-fade-in" style={{ textAlign: 'center', padding: '3rem 0' }}>
              <CheckCircle size={64} color="var(--success)" style={{ margin: '0 auto 1rem' }} />
              <h2>Booking Confirmed!</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Your appointment is set for {date} at {timeSlot}.</p>
              <button className="btn-primary" style={{ marginTop: '2rem' }} onClick={() => navigate('/home')}>Back to Home</button>
            </div>
          )}
        </div>

        {step < 4 && (
          <div>
            <div className="card" style={{ position: 'sticky', top: '100px' }}>
              <h3>Summary</h3>
              <hr style={{ borderColor: 'var(--border)', margin: '1rem 0' }} />
              {selectedServices.map(s => (
                <div key={s._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                  <span>{s.name}</span>
                  <span>₹{s.price}</span>
                </div>
              ))}
              <hr style={{ borderColor: 'var(--border)', margin: '1rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '1.25rem' }}>
                <span>Total</span>
                <span>₹{totalAmount}</span>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                {step === 1 && (
                  <button className="btn-primary" style={{ width: '100%' }} disabled={selectedServices.length === 0} onClick={() => setStep(2)}>
                    Continue to Date
                  </button>
                )}
                {step === 2 && (
                  <button className="btn-primary" style={{ width: '100%' }} disabled={!date || !timeSlot} onClick={() => setStep(3)}>
                    Continue to Payment
                  </button>
                )}
                {step === 3 && (
                  <button className="btn-primary" style={{ width: '100%' }} disabled={!paymentOption} onClick={handleBooking}>
                    Confirm Booking
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
