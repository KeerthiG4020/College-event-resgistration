import React, { useState } from 'react';

const RegisterEvent = () => {

  const [formData, setFormData] = useState({
    studentName: '',
    collegeName: '',
    email: '',
    password: '',
    department: 'BA English',
    eventName: 'Solo Dance',
    gender: 'Male',
    paymentMethod: 'UPI',
    comments: '',
    registrationDate: ''
  });

  const [isWinner, setIsWinner] = useState(false);
  const [rank, setRank] = useState('');

  const artsDepartments = ["BA English", "BA Tamil", "BA History", "B.Com General", "B.Com CA", "B.Sc Maths", "B.Sc CS", "B.Sc Physics", "BBA", "BCA"];

  const eventOptions = ["Solo Dance", "Group Dance", "Singing (Solo)", "Speech (Tamil/English)", "Painting", "Cricket", "Volleyball", "Chess", "100m Dash"];

  const handleRegister = (e) => {
    e.preventDefault();

    const results = [
      '1st Place (Winner)',
      '2nd Place (Runner)',
      '3rd Place',
      'Participant (Merit)'
    ];

    setRank(results[Math.floor(Math.random() * results.length)]);
    setIsWinner(true);
  };

  if (isWinner) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>

        <h2 style={{ color: "green" }}>
          Successfully Registered for <b>{formData.eventName}</b> 
        </h2>

        <div style={{
          border: '15px double #d4af37',
          padding: '50px',
          background: '#fffef0',
          display: 'inline-block',
          position: 'relative',
          maxWidth: '750px'
        }}>
          <h1 style={{color:'black',textAlign:'-khtml-center'}}>JK Arts College</h1>
          <h5>PROVIDES A</h5>

          <h1 style={{ color: '#d4af37', fontSize: '48px', fontFamily: 'serif', margin: 0 }}>
            CERTIFICATE
          </h1>

          <p style={{ letterSpacing: '5px' }}>OF EXCELLENCE</p>

          <hr style={{ width: '70%', margin: '20px auto' }} />

          <p style={{ fontSize: '18px' }}>
            This is to certify that <b>{formData.studentName.toUpperCase()}</b>
          </p>

          <p>from <b>{formData.collegeName}</b></p>

          <p>of <b>{formData.department}</b> department has achieved</p>

          <h2 style={{ color: '#2c3e50', fontSize: '35px' }}>{rank}</h2>

          <p>
            in the <b>{formData.eventName}</b> event held on {formData.registrationDate}.
          </p>

          <div style={{ marginTop: '30px' }}>

            <button
              onClick={() => window.print()}
              style={{
                padding: '12px 25px',
                background: '#27ae60',
                color: '#fff',
                border: 'none',
                borderRadius: '5px'
              }}
            >
              Download / Print
            </button>

            <button
              onClick={() => setIsWinner(false)}
              style={{
                marginLeft: '10px',
                padding: '12px 25px',
                background: '#95a5a6',
                color: '#fff',
                border: 'none',
                borderRadius: '5px'
              }}
            >
              Back
            </button>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 20px', display: 'flex', justifyContent: 'center' }}>
      <div style={{
        background: '#fff',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '550px'
      }}>

        <h2 style={{ textAlign: 'center', color: '#007bff', marginBottom: '30px' }}>
          Event Registration
        </h2>

        <form onSubmit={handleRegister} style={{ display: 'grid', gap: '15px' }}>

          <input
            placeholder="Student Full Name"
            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
            required
            style={fInput}
          />

          <input
            placeholder="College Name"
            onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
            required
            style={fInput}
          />

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            style={fInput}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            style={fInput}
          />

          <label style={lStyle}>Select Gender:</label>
          <select
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            style={fInput}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <label style={lStyle}>Department (Arts & Science):</label>
          <select
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            style={fInput}
          >
            {artsDepartments.map(d => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <label style={lStyle}>Choose Event:</label>
          <select
            onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
            style={fInput}
          >
            {eventOptions.map(ev => (
              <option key={ev}>{ev}</option>
            ))}
          </select>

          <label style={lStyle}>Payment Method:</label>
          <select
            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
            style={fInput}
          >
            <option>UPI</option>
            <option>Credit Card</option>
            <option>Debit Card</option>
            <option>Cash</option>
          </select>

          <textarea
            placeholder="Comments"
            onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
            style={fInput}
          />

          <label style={lStyle}>Event Date (March 2026 only):</label>

          <input
            type="date"
            min="2026-03-01"
            max="2026-03-31"
            required
            onChange={(e) => setFormData({ ...formData, registrationDate: e.target.value })}
            style={fInput}
          />

          <button
            type="submit"
            style={{
              padding: '15px',
              background: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Register & Get Certificate
          </button>

        </form>
      </div>
    </div>
  );
};

const fInput = {
  padding: '12px',
  border: '1px solid #ddd',
  borderRadius: '8px',
  fontSize: '15px',
  width: '100%',
  boxSizing: 'border-box'
};

const lStyle = {
  fontWeight: 'bold',
  fontSize: '14px',
  color: '#555',
  marginBottom: '-10px'
};

export default RegisterEvent;