
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import './Navbar.css';

function Navbar({ cart }) {

    const navigate = useNavigate();

    function change() {
        let v = document.getElementById("product").value.trim();

        navigate(`/products?search=${encodeURIComponent(v)}`);
    }

    return (
        <>
            <nav className="nav">

                {/* Bakery Name */}
                <div className="bakery-name">
                    <span className="bakery-icon">🧁</span>
                    <h2>Sweet Crumbs</h2>
                    <span className="bakery-subtitle">BAKERY</span>
                </div>

                {/* Navigation Links */}
                <ul>
                    <li>
                        <Link to="/home" className="home">Home</Link>
                    </li>

                    <li>
                        <Link to="/about" className="home">About</Link>
                    </li>

                    <li>
                        <Link to="/contact" className="home">Contact</Link>
                    </li>

                    <li>
                        <Link to="/products" className="home">Products</Link>
                    </li>

                    <li>
                        <Link to="/products/cart" className="cart-link">
                            🛒 <span>{cart.length}</span>
                        </Link>
                    </li>
                </ul>

                {/* Search */}
                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Search delicious treats..."
                        id="product"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") change();
                        }}
                    />

                    <button onClick={change}>
                        Search
                    </button>

                </div>

            </nav>
        </>
    );
}

export default Navbar;
