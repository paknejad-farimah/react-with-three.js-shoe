

import React, { useState } from 'react';
import { FaUser, FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import './navbar.css';
import {Link} from 'react-router-dom'
import UserMenu from '../user/UserMenu';
import {Modal, ModalBody, ModalHeader, ModalTitle} from 'react-bootstrap';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const [showModal, setShowModal] = useState(false); //   سبد خرید
  const handleShow=()=>{ setShowModal(true)}
  const handleClose=()=>{ setShowModal(false)}

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const toggleUserMenu = (e) => {
    e.preventDefault();
    setShowUserMenu(!showUserMenu);
  };
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* لوگو یا نام سایت */}
        <div className="navbar-logo">
          <Link to="/">shoe store</Link>

        </div>

        {/* منوی اصلی */}
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="navbar-item">
            {/* <a href="/" className="navbar-link">
              Home
            </a> */}
                        <Link to='/'className="navbar-link"> Home</Link> 

          </li>
          
          <li className="navbar-item">
            {/* <a href="/about" className="navbar-link">
              about us
            </a> */}
            <Link to='/about'className="navbar-link">about</Link>

          </li>
          
        </ul>

        {/* آیکون‌های کاربر و سبد خرید */}
        <div className="navbar-icons">
          <div className="navbar-icon"  onClick={toggleUserMenu}>
            <Link to='/login'className="navbar-link">

              <FaUser/>
              <span className="icon-text"> </span>
            </Link>
          </div>
          <div className="navbar-icon cart-icon" onClick={handleShow}>
            <Link to="/cart" className="navbar-link">
            
              <FaShoppingCart />
              
              {/* <span className="cart-badge">{cartItems}</span> */}
              <span className="icon-text"> </span>
            </Link>
          </div>
        </div>

        {/* منوی همبرگری   */}
        <div className="navbar-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
      {showUserMenu && <UserMenu onClose={() => setShowUserMenu(false)} />}
    
      
    </nav>
   
  );
};

export default Navbar;

{/* <Link to='/'className="navbar-link">Home</Link>
            <Link to='/about'className="navbar-link">about us</Link> */}
