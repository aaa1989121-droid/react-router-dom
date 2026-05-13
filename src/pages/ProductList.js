import React, { useEffect, useState } from 'react'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [editProduct, setEditProduct] = useState(null); 
    const [productData, setProductData] = useState({ title: '', price: '', description: '', image: '' }); 
    const [cart, setCart] = useState([]);  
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

        const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(savedCart);
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`https://fakestoreapi.com/products/${id}`);
            setProducts(products.filter(product => product.id !== id));
        } catch (error) {
            console.error('Error deleting product', error);
        }
    };

    const handleEdit = (product) => {
        setEditProduct(product);
        setProductData({
            title: product.title,
            price: product.price,
            description: product.description,
            image: product.image
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const updatedProduct = {
                title: productData.title,
                price: parseFloat(productData.price),
                description: productData.description,
                image: productData.image
            };
            await axios.put(`https://fakestoreapi.com/products/${editProduct.id}`, updatedProduct);
            setProducts(products.map(product => product.id === editProduct.id ? { ...product, ...updatedProduct } : product));
            setEditProduct(null); 
        } catch (error) {
            console.error('Error updating product', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductData({ ...productData, [name]: value });
    };

    const handleAddToCart = (product) => {
        setCart(prevCart => {
            const updatedCart = [...prevCart, product];
            localStorage.setItem('cart', JSON.stringify(updatedCart));  
            return updatedCart;
        });
    };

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
                            <button 
                                style={styles.detailsButton}
                                onClick={() => navigate(`/product/${product.id}`)}
                            >
                                Show More
                            </button>
                            <button 
                                style={styles.editButton}
                                onClick={() => handleEdit(product)}
                            >
                                Edit
                            </button>
                            <button 
                                style={styles.deleteButton}
                                onClick={() => handleDelete(product.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {editProduct && (
                <div style={styles.editForm}>
                    <h2 style={styles.editFormTitle}>Update Product</h2>
                    <form onSubmit={handleUpdate}>
                        <input
                            type="text"
                            name="title"
                            value={productData.title}
                            onChange={handleChange}
                            style={styles.inputField}
                            placeholder="Product Title"
                            required
                        />
                        <input
                            type="text"
                            name="price"
                            value={productData.price}
                            onChange={handleChange}
                            style={styles.inputField}
                            placeholder="Product Price"
                            required
                        />
                        <textarea
                            name="description"
                            value={productData.description}
                            onChange={handleChange}
                            style={styles.inputField}
                            placeholder="Product Description"
                            required
                        />
                        <input
                            type="text"
                            name="image"
                            value={productData.image}
                            onChange={handleChange}
                            style={styles.inputField}
                            placeholder="Product Image URL"
                            required
                        />
                        <button type="submit" style={styles.button}>Update Product</button>
                        <button
                            type="button"
                            onClick={() => setEditProduct(null)}
                            style={{ ...styles.button, ...styles.buttonCancel }}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            )}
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
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        padding: '15px',
        textAlign: 'center',
        backgroundColor: '#fff',
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
        transition: '0.3s ease-in-out',
        '&:hover': {
            transform: 'scale(1.05)',
            boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)',
        }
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
        '&:hover': {
            backgroundColor: '#880e4f',  
            transform: 'scale(1.05)',
        },
    },
    editButton: {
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
        '&:hover': {
            backgroundColor: '#880e4f',
            transform: 'scale(1.05)',
        },
    },
    deleteButton: {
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
        '&:hover': {
            backgroundColor: '#880e4f',  
            transform: 'scale(1.05)',
        },
    },
    editForm: {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#fff',
        padding: '30px 40px',
        borderRadius: '10px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        zIndex: 999,
        maxWidth: '500px',
        width: '100%',
        fontFamily: 'Arial, sans-serif',
    },
    editFormTitle: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: '#333',
        marginBottom: '20px',
        textAlign: 'center',
    },
    inputField: {
        width: '100%',
        padding: '10px 15px',
        margin: '10px 0',
        border: '1px solid #ccc',
        borderRadius: '8px',
        fontSize: '1rem',
        color: '#333',
        backgroundColor: '#f9f9f9',
    }
};
