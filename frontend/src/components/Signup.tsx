import React, { useState } from 'react';
import { useAuth } from '../auth';
import GoogleSignInButton from './GoogleSignInButton';
import AuthLayout from './AuthLayout';

const Signup: React.FC<{ onSwitch: () => void }> = ({ onSwitch }) => {
  const { signup } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await signup(username, password);
    if (ok) {
      setSuccess(true);
      setError('');
    } else {
      setError('Username already exists');
      setSuccess(false);
    }
  };

  const handleGoogle = () => {
    alert('Google Sign-Up coming soon!');
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
          <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" required />
          <button type="submit" className="auth-main-btn">Sign Up</button>
        </form>
        <div className="auth-or">or</div>
        <GoogleSignInButton onClick={handleGoogle} />
        {success && <div className="blue auth-msg">Account created! You can now log in.</div>}
        {error && <div className="blue auth-msg">{error}</div>}
        <div className="auth-switch">
          Already have an account?{' '}
          <button type="button" onClick={onSwitch} className="auth-link">Login</button>
        </div>
      </div>
    </AuthLayout>
  );
};
export default Signup;