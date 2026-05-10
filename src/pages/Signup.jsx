import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (name && email && password) {
      // Upon successful signup, navigate to dashboard
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-image-side">
        <img src="/Hero.png" alt="Learning" className="auth-image" />
        <div className="auth-image-overlay">
          <h2>Start Learning Today</h2>
          <p>Join millions of students and professionals who are upgrading their skills with EduSphere.</p>
        </div>
      </div>
      <div className="auth-form-side">
        <div style={{width: '100%', maxWidth: '400px', margin: '0 auto'}}>
          <Link to="/" className="auth-logo">EduSphere</Link>
          <div className="auth-header">
            <h1>Create Account</h1>
            <p>Sign up to unlock thousands of courses</p>
          </div>
          
          <form className="auth-form" onSubmit={handleSignup}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="John Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="text" 
                id="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                placeholder="Create a strong password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            <button type="submit" className="btn-auth">Create Account</button>
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
