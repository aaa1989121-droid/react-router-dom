import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 

const Navbar = () => {
    const { getCartItemCount } = useCart(); 

    return (
        <nav style={styles.navbar}>
            <ul style={styles.navList}>
                <li style={styles.navItem}>
                    <Link to="/products" style={styles.navLink}>Show Products</Link>
                </li>
                <li style={styles.navItem}>
                    <Link to="/addproduct" style={styles.navLink}>Add Product</Link>
                </li>
                <li style={styles.navItem}>
                    <Link to="/categories" style={styles.navLink}>Categories</Link>
                </li>
                <li style={styles.navItem}>
                    <Link to="/cart" style={styles.navLink}>
                        Cart ({getCartItemCount()}) 
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

const styles = {
    navbar: {
        backgroundColor: '#880e4f', 
        padding: '10px 20px',
        marginBottom: '20px',
    },
    navList: {
        display: 'flex',
        listStyleType: 'none',
        margin: 0,
        padding: 0,
        justifyContent: 'space-around',
    },
    navItem: {
        display: 'inline',
    },
    navLink: {
        color: '#fff',
        textDecoration: 'none',
        padding: '10px 15px',
        fontSize: '16px',
        fontWeight: 'bold',
        transition: 'background-color 0.3s',
    },
};

export default Navbar;
