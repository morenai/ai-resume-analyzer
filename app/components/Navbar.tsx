import { Link } from 'react-router';
import React from 'react';

const Navbar: React.FunctionComponent = () => {
  return (
    <nav className="navbar">
        <Link to="/">
          <p className="text-2xl font-bold -text-gradient">RESUMIND</p>
        </Link>
        <Link to="/upload">
          <p className="primary-button w-fit">UPLOAD</p>
        </Link>
    </nav>
  )
};
export default Navbar;