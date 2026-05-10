import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-image-side">
        <img src="/Hero.png" alt="Learning" className="auth-image" />
        <div className="auth-image-overlay">
          <h2>Welcome Back</h2>
          <p>Sign in to continue your learning journey and access your personalized dashboard.</p>
        </div>
      </div>
      <div className="auth-form-side">
        <div style={{width: '100%', maxWidth: '400px', margin: '0 auto'}}>
          <Link to="/" className="auth-logo">EduSphere</Link>
          <div className="auth-header">
            <h1>Sign In</h1>
            <p>Enter your details to access your account</p>
          </div>
          
          <form className="auth-form" onSubmit={handleLogin}>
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
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            <div className="auth-options">
              <label className="auth-checkbox">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="auth-forgot" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
            </div>

            <button type="submit" className="btn-auth">Sign In</button>
          </form>

          <div className="auth-footer">
            Don't have an account? <Link to="/signup">Sign up for free</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
