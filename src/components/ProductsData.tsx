import { useState } from "react";
import "../style.css";

const productsData = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 },
];

const ShoppingCart = () => {
    const [cart, setCart] = useState([]);

    // Add to cart
    const handleAdd = (product) => {
        const exists = cart.find((item) => item.id === product.id);

        if (exists) {
            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                )
            );
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    // Increase qty
    const increaseQty = (id) => {
        setCart(
            cart.map((item) =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };

    // Decrease qty
    const decreaseQty = (id) => {
        setCart(
            cart
                .map((item) =>
                    item.id === id
                        ? { ...item, qty: item.qty - 1 }
                        : item
                )
                .filter((item) => item.qty > 0)
        );
    };

    // Remove item
    const removeItem = (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    // Total price
    const total = cart.reduce(
        (acc, item) => acc + item.price * item.qty,
        0
    );

    return (
        <div className="cart-container">
            <div className="cart-card">
                <h2>Shopping Cart</h2>

                {/* Products */}
                <h3>Products</h3>
                {productsData.map((p) => (
                    <div key={p.id} className="product">
                        <span>{p.name} - ₹{p.price}</span>
                        <button onClick={() => handleAdd(p)}>Add</button>
                    </div>
                ))}

                {/* Cart Items */}
                <h3>Cart</h3>
                {cart.length === 0 && <p>No items in cart</p>}

                {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <span>
                            {item.name} (₹{item.price})
                        </span>

                        <div className="cart-actions">
                            <button onClick={() => decreaseQty(item.id)}>-</button>
                            <span>{item.qty}</span>
                            <button onClick={() => increaseQty(item.id)}>+</button>
                            <button onClick={() => removeItem(item.id)}>
                                Remove
                            </button>
                        </div>
                    </div>
                ))}

                {/* Total */}
                <h3>Total: ₹{total}</h3>
            </div>
        </div>
    );
};

export default ShoppingCart;