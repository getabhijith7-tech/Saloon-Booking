import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function CitySelection() {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");

  const handleCitySelect = (city) => {
    if (city === 'Kochi') {
      navigate('/home');
    } else {
      setErrorMsg("Service available soon in this city.");
    }
  };

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <div className="card animate-fade-in" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
        <MapPin size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ marginBottom: '2rem' }}>Select Your City</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {['Kochi', 'Bangalore', 'Chennai', 'Delhi'].map(city => (
            <button key={city} className="btn-secondary" onClick={() => handleCitySelect(city)}>
              {city}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div style={{ marginTop: '1.5rem', color: 'var(--error)', fontWeight: '500' }} className="animate-fade-in">
            {errorMsg}
          </div>
        )}
      </div>
    </div>
  );
}
