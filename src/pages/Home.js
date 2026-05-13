import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
            } catch (error) {
                console.error('Error fetching products', error);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div>
            <div style={styles.productList}>
                {products.map(product => (
                    <div style={styles.productCard} key={product.id}>
                        <div style={styles.productImgContainer}>
                            <img src={product.image} alt={product.title} style={styles.productImage} />
                        </div>
                        <div style={styles.productTitle}>
                            <h2>{product.title}</h2>
                        </div>
                        <div style={styles.productPrice}>
                            <h2>{product.price}$</h2>
                        </div>
                        <div style={styles.productButtonContainer}>
                            <button style={styles.cartButton}>
                                Add to Cart
                            </button>
                            <button 
                                style={styles.detailsButton}
                                onClick={() => navigate(`/product/${product.id}`)}
                            >
                                Show More
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;

const styles = {
    productList: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        padding: '20px',
    },
    productCard: {
        border: '1px solid #ddd',
        borderRadius: '10px',
        padding: '15px',
        textAlign: 'center',
        backgroundColor: '#fff',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    },
    productImgContainer: {
        width: '100%',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: '10px',
    },
    productImage: {
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'cover',
    },
    productTitle: {
        fontSize: '1rem',
        fontWeight: 'bold',
        color: '#333',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    },
    productPrice: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#009688',
        margin: '10px 0',
    },
    productButtonContainer: {
        marginTop: '10px',
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
    },
    cartButton: {
        backgroundColor: '#28a745',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '25px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: '0.3s ease',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
    },
    detailsButton: {
        backgroundColor: '#007bff',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '25px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: '0.3s ease',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
    },
};
