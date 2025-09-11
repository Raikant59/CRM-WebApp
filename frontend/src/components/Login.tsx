import React, { useState } from 'react';
import { useAuth } from '../auth';
import GoogleSignInButton from './GoogleSignInButton';
import AuthLayout from './AuthLayout';

const Login: React.FC<{ onSwitch: () => void }> = ({ onSwitch }) => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await login(username, password);
    if (!ok) setError('Invalid credentials');
  };

  const handleGoogle = () => {
    alert('Google Sign-In coming soon!');
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2>Sign In</h2>
        <form onSubmit={handleSubmit}>
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
          <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" required />
          <button type="submit" className="auth-main-btn">Sign In</button>
        </form>
        <div className="auth-or">or</div>
        <GoogleSignInButton onClick={handleGoogle} />
        {error && <div className="blue auth-msg">{error}</div>}
        <div className="auth-switch">
          Don't have an account?{' '}
          <button type="button" onClick={onSwitch} className="auth-link">Sign up</button>
        </div>
      </div>
    </AuthLayout>
  );
};
export default Login;