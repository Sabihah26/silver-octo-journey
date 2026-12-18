import React from "react";
import BookIcon from "./BookIcon";
import { NavLink } from "react-router-dom";
import { usePremium } from "../context/PremiumContext";
import "./Navbar.css";

export default function Navbar() {
  const { user } = usePremium();

  return (
    <nav className="navbar">

      <div className="nav-buttons">

        {/* HOME */}
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon">🏠</span>
          <span>Home</span>
        </NavLink>

        {/* VERBS */}
        <NavLink 
          to="/verbs/categories"
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon"><BookIcon type="verb" onDark /></span>
          <span>Verbs</span>
        </NavLink>

        {/* ⭐ FIXED — NOUNS NOW GOES TO /nouns */}
        <NavLink 
          to="/nouns/categories"
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon"><BookIcon type="noun" onDark /></span>
          <span>Nouns</span>
        </NavLink>

        {/* ADJECTIVES */}
        <NavLink 
          to="/adjectives/category" 
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon"><BookIcon type="adjective" onDark /></span>
          <span>Adjectives</span>
        </NavLink>

        {/* ⭐ FIXED — this was the cause of the blank page */}
        <NavLink 
          to="/adverbs"
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon"><BookIcon type="adverb" onDark /></span>
          <span>Adverbs</span>
        </NavLink>

        <NavLink
          to="/grammar"
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon"><BookIcon type="verb" onDark /></span>
          <span>Grammar</span>
        </NavLink>

        <NavLink
          to="/phrases"
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon">💬</span>
          <span>Phrases</span>
        </NavLink>

        {/* ⭐ ABOUT PAGE */}
        <NavLink 
          to="/about" 
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon">ℹ️</span>
          <span>About</span>
        </NavLink>

        {/* ⭐ CONTACT PAGE */}
        <NavLink 
          to="/contact" 
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon">✉️</span>
          <span>Contact</span>
        </NavLink>

        {/* ⭐ REPORT ERROR PAGE — NEW */}
        <NavLink 
          to="/report-error" 
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon">⚠️</span>
          <span>Report Error</span>
        </NavLink>

        <NavLink
          to="/billing"
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon">💳</span>
          <span>Premium</span>
        </NavLink>

        <NavLink
          to="/auth"
          className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}
        >
          <span className="nav-icon">👤</span>
          <span>{user ? "Account" : "Sign in / Create account"}</span>
        </NavLink>

      </div>

    </nav>
  );
}
