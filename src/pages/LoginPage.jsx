import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [fullName, setFullName] = useState('');
  const [userRole, setUserRole] = useState('Guest');
  const navigate = useNavigate();  // Hook to navigate programmatically

  // Function to handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome, ${fullName}! You are logged in as ${userRole}.`);
    let user= {
        fullName,
        userRole
    }
    localStorage.setItem("user",JSON.stringify(user))
    // Navigate to the home page after successful login
    navigate('/home');
  };

  return (
    <div
      style={{
        backgroundColor: '#343a40',
        color: 'white',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
      }}
    >
      {/* Welcome Message */}
      <h2
        style={{
          fontSize: '30px',
          fontWeight: 'bold',
          marginBottom: '20px',
          textAlign: 'center',
        }}
      >
        Welcome to Campus Connect
      </h2>
      <p style={{ fontSize: '18px', textAlign: 'center' }}>
        Please log in to continue
      </p>

      {/* Login Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#495057',
          padding: '30px',
          borderRadius: '8px',
          width: '100%',
          maxWidth: '400px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        }}
      >
        {/* Full Name Input */}
        <div style={{ marginBottom: '20px' }}>
          <label
            htmlFor="fullName"
            style={{
              display: 'block',
              fontSize: '16px',
              marginBottom: '8px',
              fontWeight: 'bold',
            }}
          >
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              backgroundColor: '#fff',
              color: '#333',
            }}
          />
        </div>

        {/* Role Dropdown */}
        <div style={{ marginBottom: '20px' }}>
          <label
            htmlFor="role"
            style={{
              display: 'block',
              fontSize: '16px',
              marginBottom: '8px',
              fontWeight: 'bold',
            }}
          >
            Select Role
          </label>
          <select
            id="role"
            value={userRole}
            onChange={(e) => setUserRole(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              backgroundColor: '#fff',
              color: '#333',
            }}
          >
            <option value="Guest">Guest</option>
            <option value="Student">Student</option>
            <option value="Staff">Staff</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '18px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Log In
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
