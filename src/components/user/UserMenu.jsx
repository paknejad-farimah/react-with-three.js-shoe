import React, { useState } from 'react';
import './usermenu.css';

const UserMenu = () => {
  
  const [activeTab, setActiveTab] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // منطق ورود کاربر
    console.log('Login data:', { email: formData.email, password: formData.password });
    
    // پس از ورود موفق:
    setIsLoggedIn(true);
    // در حالت واقعی، نام کاربری از پاسخ سرور دریافت می‌شود
    setFormData(prev => ({ ...prev, username: 'کاربر تست' }));
    // ریدایرکت به صفحه اصلی
    window.location.href = '/';
  };

  const handleRegister = (e) => {
    e.preventDefault();
    // منطق ثبت نام کاربر
    console.log('Register data:', formData);
    
    // پس از ثبت نام موفق:
    setIsLoggedIn(true);
    // در حالت واقعی، نام کاربری از پاسخ سرور دریافت می‌شود
    setFormData(prev => ({ ...prev, username: formData.username }));
    // ریدایرکت به صفحه اصلی
    window.location.href = '/';
  };

  const handleLogout = () => {
    // منطق خروج کاربر
    setIsLoggedIn(false);
    setFormData({ username: '', email: '', password: '' });
    console.log('User logged out');
  };

  if (isLoggedIn) {
    return (
      <div className="user-profile">
        <span className="username">{formData.username}</span>
        <button className="logout-btn" onClick={handleLogout}>
          log out
        </button>
        <div className="user-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-form-container">
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'login' ? 'active' : ''}`}
          onClick={() => setActiveTab('login')}
        >
          login
        </button>
        <button 
          className={`tab ${activeTab === 'register' ? 'active' : ''}`}
          onClick={() => setActiveTab('register')}
        >
           Registration
        </button>
      </div>

      {activeTab === 'login' ? (
        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">password :</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit" className="submit-button">
          login
          </button>
          <p className="switch-auth" onClick={() => setActiveTab('register')}>
          You do not have an account? <span>Sign up  </span>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="auth-form">
          <div className="form-group">
            <label htmlFor="username">username :</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">password :</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit" className="submit-button">
          Registration
          </button>
          <p className="switch-auth" onClick={() => setActiveTab('login')}>
          Have you already registered?<span>log in </span>
          </p>
        </form>
      )}
    </div>
  );
};

export default UserMenu;