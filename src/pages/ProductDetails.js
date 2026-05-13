import React, { useEffect, useState } from 'react'; 
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProductDetails = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error('Error fetching product details', error);
            }
        };
        fetchProductDetails();
    }, [id]);

    if (!product) {
        return <div style={styles.loading}>Loading...</div>;
    }

    return (
        <div style={styles.productDetails}>
            <div style={styles.productImage}>
                <img src={product.image} alt={product.title} style={styles.image} />
            </div>
            <div style={styles.productInfo}>
                <h1 style={styles.title}>{product.title}</h1>
                <h2 style={styles.price}>${product.price}</h2>
                <p style={styles.description}>{product.description}</p>
                <button 
                    style={styles.cartButton}
                    onClick={() => addToCart(product)} 
                >
                    🛒 Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductDetails;

const styles = {
    productDetails: {
        display: 'flex',
        maxWidth: '900px',
        margin: '40px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
        backgroundColor: '#fff',
    },
    productImage: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        maxWidth: '100%',
        height: 'auto',
        borderRadius: '8px',
    },
    productInfo: {
        flex: 2,
        paddingLeft: '20px',
    },
    title: {
        fontSize: '1.5rem',
        marginBottom: '10px',
        color: '#880e4f', 
    },
    price: {
        fontSize: '1.3rem',
        color: '#880e4f',  
        fontWeight: 'bold',
        marginBottom: '10px',
    },
    description: {
        fontSize: '1rem',
        lineHeight: '1.5',
        color: '#555',
    },
    cartButton: {
        marginTop: '15px',
        padding: '10px 20px',
        backgroundColor: '#880e4f', 
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: '0.3s',
    },
    loading: {
        textAlign: 'center',
        fontSize: '1.5rem',
        color: '#777',
        marginTop: '50px',
    }
};
