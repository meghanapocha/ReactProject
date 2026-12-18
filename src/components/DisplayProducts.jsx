
import React from "react";
import { useParams, useSearchParams } from "react-router-dom";
import './DisplayProducts.css';

import Cakes from "./Data/Cakes.js";
import Cookies from "./Data/Cookies.js";
import Pastries from "./Data/Pastries.js";
import Donuts from "./Data/Donuts.js";

function DisplayProducts({ cart, setCart }) {

    const [searchparams] = useSearchParams();
    const val = searchparams.get('search');

    const { categoryname } = useParams();

    let data = [];

    if (categoryname === "cake") {
        data = Cakes;
    }
    else if (categoryname === "cookie") {
        data = Cookies;
    }
    else if (categoryname === "pastry") {
        data = Pastries;
    }
    else if (categoryname === "donut") {
        data = Donuts;
    }
    else {
        data = [...Cakes, ...Cookies, ...Donuts, ...Pastries];
    }

    if (val) {
        data = data.filter((x) =>
            x.name.toLowerCase().includes(val.toLowerCase())
        );
    }

    function cartitems(i) {

        let obj = data.find((n) => n.id === Number(i));

        let exist = cart.some((o) => o.id === obj.id);

        if (exist) {
            alert('Product already added');
        }
        else {
            alert('Product added successfully');
            setCart([...cart, { ...obj, quantity: 1 }]);
        }
    }

    if (data.length === 0) {
        return (
            <p>Product not found</p>
        );
    }

    return (
        <div className="product-container">

            {data.map((x) => (
                <div className="product-card" key={x.id}>

                    <img src={x.image} alt={x.name} />

                    <h3>{x.name}</h3>

                    <p>{x.description}</p>

                    <h4>₹{x.price}</h4>

                    <button
                        className="cart-btn"
                        onClick={() => cartitems(x.id)}
                    >
                        Add to Cart
                    </button>

                </div>
            ))}

        </div>
    );
}

export default DisplayProducts;
