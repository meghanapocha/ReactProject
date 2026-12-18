import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./Products.css";

function Products() {
    return (
        <div className="products-page">

            <h2 className="category-title">Explore Our Treats</h2>

            <div className="category-container">

                <Link to="cake" className="category-card">
                    <span>🎂</span>
                    <h3>Delicious Cakes</h3>
                    <p>Make every celebration special</p>
                </Link>

                <Link to="cookie" className="category-card">
                    <span>🍪</span>
                    <h3>Fresh Cookies</h3>
                    <p>Crunchy bites of happiness</p>
                </Link>

                <Link to="pastry" className="category-card">
                    <span>🥐</span>
                    <h3>Lovely Pastries</h3>
                    <p>Soft, creamy and delicious</p>
                </Link>

                <Link to="donut" className="category-card">
                    <span>🍩</span>
                    <h3>Sweet Donuts</h3>
                    <p>A little sweetness in every bite</p>
                </Link>

            </div>

            <Outlet />

        </div>
    );
}

export default Products;
