import React from "react";
import './Navbar.css';
import { Link } from "react-router-dom";

export const Navbar = () => {
    return(
        <nav className="navbar">
            <h1 className="navbar-logo">Student Manager</h1>
            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/students/new">Add Student</Link>
            </div>
        </nav>
    )
}