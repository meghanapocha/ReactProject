
import React from "react";
import './Cart.css';

function Cart({ cart, setCart }) {

    function increase(id) {
        setCart(cart.map((x) =>
            x.id === id ? { ...x, quantity: x.quantity + 1 } : x
        ));
    }

    function decrease(id) {
        setCart(cart.map((x) =>
            x.id === id && x.quantity > 1
                ? { ...x, quantity: x.quantity - 1 }
                : x
        ));
    }

    function remove(id) {
        setCart(cart.filter((x) => x.id !== id));
    }

    return (
        <div className="cart-container">

            {cart.length === 0 ? (
                <h3>Your cart is empty!</h3>
            ) : (
                <>
                    <div className="cart-items">

                        {cart.map((x) => (
                            <div className="cart-card" key={x.id}>

                                <img src={x.image} alt={x.name} />

                                <h3>{x.name}</h3>

                                <p>{x.description}</p>

                                <h4>₹{x.price}</h4>

                                <div className="quantity-controls">

                                    <button onClick={() => decrease(x.id)}>
                                        -
                                    </button>

                                    <span>{x.quantity}</span>

                                    <button onClick={() => increase(x.id)}>
                                        +
                                    </button>

                                </div>

                                <h4>
                                    Subtotal: ₹{x.price * x.quantity}
                                </h4>

                                <button
                                    className="remove-btn"
                                    onClick={() => remove(x.id)}
                                >
                                    Remove
                                </button>

                            </div>
                        ))}

                    </div>

                    <h2 className="cart-total">
                        Total: ₹{cart.reduce(
                            (total, x) =>
                                total + Number(x.price) * x.quantity, 0
                        )}
                    </h2>
                </>
            )}

        </div>
    );
}

export default Cart;
