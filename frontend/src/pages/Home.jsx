import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star } from 'lucide-react';

export default function Home() {
  const [salons, setSalons] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch salons from local API
    fetch('http://localhost:5000/api/salons?city=Kochi')
      .then(res => res.json())
      .then(data => setSalons(data))
      .catch(err => console.error("Error fetching salons:", err));
  }, []);

  const filtered = salons.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.address.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <h1 style={{ marginBottom: '1rem' }}>Find Salons in Kochi</h1>
      
      <div style={{ position: 'relative', marginBottom: '2rem' }}>
        <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          className="input" 
          style={{ paddingLeft: '3rem' }} 
          placeholder="Search by location or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {filtered.map(salon => (
          <div key={salon._id} className="card animate-fade-in" style={{ cursor: 'pointer', padding: 0, overflow: 'hidden' }} onClick={() => navigate(`/salon/${salon._id}`)}>
            <img src={salon.images[0]} alt={salon.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ margin: 0 }}>{salon.name}</h3>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)' }}>
                  <Star size={16} fill="var(--primary)" /> {salon.rating}
                </span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{salon.address}</p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p>No salons found matching your search.</p>}
      </div>
    </div>
  );
}
