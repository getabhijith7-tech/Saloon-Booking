import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user._id) {
       fetch(`http://localhost:5000/api/bookings/user/${user._id}`)
         .then(res => res.json())
         .then(data => {
            setBookings(data.reverse()); // latest first
            setLoading(false);
         })
         .catch(err => {
            console.error(err);
            setLoading(false);
         });
    } else {
       setLoading(false);
    }
  }, [user]);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Cancel this booking? A 9.5% cancellation fee may apply.")) return;
    
    try {
      const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
         method: 'PUT'
      });
      if (res.ok) {
         setBookings(bookings.map(b => b._id === bookingId ? { ...b, status: 'cancelled' } : b));
      } else {
         alert("Failed to cancel booking.");
      }
    } catch (err) {
      alert("Error processing cancellation.");
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>My Dashboard</h1>
        <button className="btn-secondary" onClick={() => { logout(); navigate('/login'); }}>Logout</button>
      </div>
      
      <div className="card animate-fade-in" style={{ marginBottom: '3rem' }}>
        <h3>Profile Details</h3>
        <p style={{ marginTop: '0.5rem' }}><strong>Name:</strong> {user?.fullName}</p>
        <p><strong>Contact:</strong> {user?.phone || user?.email}</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
         <h2>My Bookings</h2>
         <button className="btn-primary" onClick={() => navigate('/home')}>Book New</button>
      </div>

      {loading ? (
        <p>Loading bookings...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {bookings.length === 0 ? (
            <div className="card">
               <p style={{ color: 'var(--text-muted)' }}>You have no bookings yet.</p>
            </div>
          ) : (
            bookings.map(b => (
              <div key={b._id} className="card animate-fade-in" style={{ borderColor: b.status === 'cancelled' ? 'var(--error)' : 'var(--primary)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                   <div>
                      <h3 style={{ margin: 0 }}>{b.salon?.name || "Salon"}</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{b.date} at {b.timeSlot}</p>
                   </div>
                   <div style={{ textAlign: 'right' }}>
                      <span style={{ 
                         display: 'inline-block', 
                         padding: '0.25rem 0.5rem', 
                         borderRadius: 'var(--radius-sm)',
                         fontSize: '0.875rem',
                         fontWeight: 600,
                         backgroundColor: b.status === 'cancelled' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                         color: b.status === 'cancelled' ? 'var(--error)' : 'var(--success)'
                      }}>
                         {b.status.toUpperCase()}
                      </span>
                   </div>
                 </div>
                 
                 <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                    {b.services.map((s, idx) => (
                       <span key={idx} style={{ padding: '0.25rem 0.5rem', backgroundColor: 'var(--surface-light)', borderRadius: '4px', fontSize: '0.875rem', border: '1px solid var(--border)' }}>
                          {s.name}
                       </span>
                    ))}
                 </div>

                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: 600 }}>Total: ₹{b.totalAmount}</div>
                    {b.status === 'confirmed' && (
                       <button className="btn-secondary" style={{ color: 'var(--error)', padding: '0.5rem 1rem' }} onClick={() => handleCancel(b._id)}>
                          Cancel Appointment
                       </button>
                    )}
                 </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
