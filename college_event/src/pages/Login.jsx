import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({
    emailOrRoll: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login(formData);
      const { token, user } = response.data;
      
      login(token, user);
      
      // Redirect based on role
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/events');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container fade-in" style={{
      backgroundImage: 'url(https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=800&fit=crop&overlay=dark)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '400px', width: '100%' }}>
        <div className="card slide-up text-center" style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ marginBottom: '20px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              backgroundColor: '#007bff',
              borderRadius: '50%',
              margin: '0 auto 15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              color: 'white',
              animation: 'pulse 2s infinite'
            }}>
              🎓
            </div>
            <h2 style={{ marginBottom: '10px' }}>College Event Management</h2>
            <p style={{ color: '#666' }}>Sign in to your account</p>
          </div>
          
          {error && (
            <div className="slide-in-right" style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '10px',
              borderRadius: '4px',
              marginBottom: '20px'
            }}>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px', textAlign: 'left' }}>
              <label>Email or Roll Number:</label>
              <input
                type="text"
                value={formData.emailOrRoll}
                onChange={(e) => setFormData({...formData, emailOrRoll: e.target.value})}
                required
                style={{ marginTop: '5px' }}
              />
            </div>
            
            <div style={{ marginBottom: '20px', textAlign: 'left' }}>
              <label>Password:</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                style={{ marginTop: '5px' }}
              />
            </div>
            
            <button type="submit" disabled={loading} style={{ width: '100%' }}>
              {loading ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <div className="loading-spinner" style={{ width: '16px', height: '16px', border: '2px solid #fff', borderTop: '2px solid transparent' }}></div>
                  Logging in...
                </div>
              ) : 'Login'}
            </button>
          </form>
          
          <p style={{ marginTop: '20px' }}>
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;