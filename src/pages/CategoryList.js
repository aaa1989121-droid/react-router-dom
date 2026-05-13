import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 

const CategoryList = () => {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const navigate = useNavigate(); 

    const fetchCategories = async () => {
        try {
            const response = await axios.get('https://fakestoreapi.com/products/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchProductsByCategory = async (category) => {
        setLoading(true);
        try {
            const response = await axios.get(`https://fakestoreapi.com/products/category/${category}`);
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(storedCart);
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        if (selectedCategory) {
            fetchProductsByCategory(selectedCategory);
        }
    }, [selectedCategory]);

    const handleShowMore = (productId) => {
        navigate(`/product/${productId}`);
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Shop by Category</h1>
            <div style={styles.categoryList}>
                {categories.map((category, index) => (
                    <button
                        key={index}
                        style={styles.categoryButton}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                ))}
            </div>

            {selectedCategory && (
                <div>
                    <h2 style={styles.categoryTitle}>
                        {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products
                    </h2>
                    {loading ? (
                        <p style={styles.loadingText}>Loading products...</p>
                    ) : (
                        <div style={styles.productList}>
                            {products.length === 0 ? (
                                <p style={styles.noProductsText}>No products found in this category.</p>
                            ) : (
                                products.map((product) => (
                                    <div key={product.id} style={styles.productCard}>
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
                                            <button 
                                                style={styles.detailsButton}
                                                onClick={() => handleShowMore(product.id)}
                                            >
                                                Show More
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        padding: '30px',
        textAlign: 'center',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh',
    },
    title: {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#880e4f', 
        marginBottom: '20px',
    },
    categoryList: {
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '15px',
        marginBottom: '30px',
    },
    categoryButton: {
        padding: '12px 25px',
        backgroundColor: '#880e4f',
        color: 'white',
        border: 'none',
        borderRadius: '30px',
        cursor: 'pointer',
        fontSize: '16px',
        transition: 'background 0.3s ease',
    },
    categoryTitle: {
        fontSize: '1.8rem',
        fontWeight: 'bold',
        color: '#444',
        marginBottom: '20px',
    },
    loadingText: {
        fontSize: '1.2rem',
        color: '#888',
    },
    noProductsText: {
        fontSize: '1.2rem',
        color: '#777',
        fontStyle: 'italic',
    },
    productList: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        padding: '20px',
    },
    productCard: {
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        padding: '15px',
        textAlign: 'center',
        backgroundColor: '#fff',
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
        transition: '0.3s ease-in-out',
    },
    productImgContainer: {
        width: '100%',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: '12px',
    },
    productImage: {
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'cover',
        borderRadius: '8px',
    },
    productTitle: {
        fontSize: '1.1rem',
        fontWeight: 'bold',
        color: '#333',
        margin: '10px 0',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    },
    productPrice: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#880e4f', 
        margin: '10px 0',
    },
    productButtonContainer: {
        marginTop: '10px',
        display: 'flex',
        gap: '12px',
        justifyContent: 'center',
        flexDirection: 'column',
    },
    detailsButton: {
        backgroundColor: '#880e4f', 
        color: 'white',
        padding: '12px 18px',
        border: 'none',
        borderRadius: '50px',
        cursor: 'pointer',
        fontSize: '1.1rem',
        fontWeight: 'bold',
        transition: '0.3s',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
};

export default CategoryList;
