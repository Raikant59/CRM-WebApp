import React from 'react';

const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="auth-container">
      <header className="auth-header">
        <div className="auth-logo">CRM</div>
      </header>
      <main className="auth-main">
        <div className="animated-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
        </div>
        {children}
      </main>
    </div>
  );
};

export default AuthLayout;
