import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

const Navbar = () => {
  const { auth } = usePuterStore();
  const navigate = useNavigate()

  useEffect(() => {
    if (!auth.isAuthenticated) {
      navigate('/auth?next=/')
    }
  }, [auth.isAuthenticated])

  return (
    <div className="flex items-center justify-around">
      <nav className="navbar">
        <Link to="/">
          <p className="text-2xl font-bold text-gradient">RESUMIND</p>
        </Link>
        <Link to="/upload" className="primary-button w-fit">
          Upload Resume
        </Link>
      </nav>
      <button className="primary-button w-[150px]" onClick={auth.signOut}>
        <p>Log out</p>
      </button>
    </div>
  );
};

export default Navbar;
