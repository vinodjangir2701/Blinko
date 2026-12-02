
import { useEffect, useState } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>

      {/* Top Bar */}
      <div className="top-bar">
        <div className="header-container">
          <span>Welcome to MadeFurni</span>

          <div className="top-links">
            <a href="/track-order">Track Order</a>
            <a href="/my-account">Login / Register</a>
            <a href="/cart">0 Items ₹0.00</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="header-container">

           

          <div className="search-box">
            <input
              type="text"
              placeholder="Search for products..."
            />
            <button>Search</button>
          </div>

          <div className="header-actions">
            <a href="/my-account">Account</a>
            <a href="/cart">Cart</a>
          </div>

        </div>
      </div>

      {/* Navigation */}
      <nav className="navigation">
        <div className="header-container">
          <a href="/shop">Categories</a>
          <a href="/shop">Furniture</a>
          <a href="/shop">Bedroom</a>
          <a href="/shop">Living Room</a>
          <a href="/shop">Dining Room</a>
          <a href="/shop">Contact</a>
        </div>
      </nav>

    </header>
  );
}
