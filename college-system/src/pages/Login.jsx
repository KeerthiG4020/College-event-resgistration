import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '80px' }}>
      
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/register'); // go to event registration
        }}
        style={{
          background: '#fff',
          padding: '40px',
          borderRadius: '8px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          width: '320px'
        }}
      >
        <h2 style={{ textAlign: 'center' }}>Login</h2>

        <input type="email" placeholder="Email" required style={sInput} />
        <input type="password" placeholder="Password" required style={sInput} />

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            background: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Login
        </button>

        {/* Signup Navigation */}
        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: '#007bff', fontWeight: 'bold' }}>
            Signup here
          </Link>
        </p>

      </form>
    </div>
  );
};

const sInput = {
  width: '100%',
  padding: '10px',
  marginBottom: '15px',
  border: '1px solid #ddd',
  borderRadius: '5px',
  boxSizing: 'border-box'
};

export default Login;