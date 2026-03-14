import React from 'react';
import { useNavigate } from 'react-router-dom';
const Signup = () => {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '80px' }}>
      <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', width: '320px' }}>
        <h2 style={{ textAlign: 'center' }}>Signup</h2>
        <input type="text" placeholder="Full Name" style={sInput} />
        <input type="email" placeholder="Email" style={sInput} />
        <input type="password" placeholder="Password" style={sInput} />
        <button onClick={() => navigate('/register')} style={{ width: '100%', padding: '12px', background: '#27ae60', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Create Account</button>
      </div>
    </div>
  );
};
const sInput = { width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box' };
export default Signup;