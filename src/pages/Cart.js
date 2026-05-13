import React from 'react';
import { useCart } from '../context/CartContext'; 

const Cart = () => {
    const { cartItems, removeFromCart } = useCart(); 

    return (
        <div style={styles.cartContainer}>
            <h1>Your Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <div style={styles.cartList}>
                    {cartItems.map((item, index) => (
                        <div key={index} style={styles.cartItem}>
                            <img src={item.image} alt={item.title} style={styles.cartImage} />
                            <div style={styles.cartInfo}>
                                <h2>{item.title}</h2>
                                <p>${item.price}</p>
                            </div>
                            <button 
                                style={styles.deleteButton} 
                                onClick={() => removeFromCart(item.id)} 
                            >
                                🗑️ Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Cart;

const styles = {
    cartContainer: {
        maxWidth: '900px',
        margin: '40px auto',
        padding: '20px',
        textAlign: 'center',
    },
    cartList: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    cartItem: {
        display: 'flex',
        marginBottom: '20px',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
        width: '80%',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cartImage: {
        maxWidth: '100px',
        height: 'auto',
        borderRadius: '8px',
    },
    cartInfo: {
        flex: 2,
        paddingLeft: '20px',
        textAlign: 'left', 
    },
    deleteButton: {
        padding: '5px 10px',
        backgroundColor: '#880e4f', 
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: '0.3s',
    },
};

