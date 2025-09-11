import React from 'react';

const GoogleSignInButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button className="google-btn" onClick={onClick} type="button">
    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" />
    Sign in with Google
  </button>
);

export default GoogleSignInButton;
