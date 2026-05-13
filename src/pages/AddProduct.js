import React, { useState } from 'react';

const AddProduct = ({ addProduct }) => {
    const [product, setProduct] = useState({
        title: '',
        price: '',
        description: '',
        category: '',
        image: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prevProduct => ({
            ...prevProduct,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await addProduct(product); 
            setMessage(`Product "${product.title}" added successfully!`);
            setProduct({
                title: '',
                price: '',
                description: '',
                category: '',
                image: ''
            });
        } catch (error) {
            setMessage('Error adding product.');
            console.error(error);
        }
    };

    return (
        <div style={styles.addProductContainer}>
            <h1 style={styles.heading}>Add a New Product</h1>
            <form onSubmit={handleSubmit} style={styles.form}>
                <label style={styles.label}>Title:</label>
                <input
                    type="text"
                    name="title"
                    value={product.title}
                    onChange={handleChange}
                    style={styles.input}
                    required
                />

                <label style={styles.label}>Price:</label>
                <input
                    type="number"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    style={styles.input}
                    required
                />

                <label style={styles.label}>Description:</label>
                <textarea
                    name="description"
                    value={product.description}
                    onChange={handleChange}
                    style={styles.textarea}
                    required
                />

                <label style={styles.label}>Category:</label>
                <input
                    type="text"
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    style={styles.input}
                    required
                />

                <label style={styles.label}>Image URL:</label>
                <input
                    type="text"
                    name="image"
                    value={product.image}
                    onChange={handleChange}
                    style={styles.input}
                    required
                />

                <button type="submit" style={styles.submitButton}>Add Product</button>
            </form>

            {message && <p style={styles.message}>{message}</p>}
        </div>
    );
};

export default AddProduct;

const styles = {
    addProductContainer: {
        maxWidth: '500px',
        margin: '0 auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    },
    heading: {
        textAlign: 'center',
        marginBottom: '20px',
        color: '#880e4f', 
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
    },
    label: {
        fontSize: '1rem',
        marginBottom: '5px',
        color: '#880e4f', 
    },
    input: {
        padding: '10px',
        marginBottom: '15px',
        borderRadius: '5px',
        fontSize: '1rem',
    },
    textarea: {
        padding: '10px',
        marginBottom: '15px',
        borderRadius: '5px',
        fontSize: '1rem',
        resize: 'vertical',
    },
    submitButton: {
        backgroundColor: '#880e4f',
        color: 'white',
        padding: '10px 15px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: '0.3s ease',
    },
    message: {
        textAlign: 'center',
        marginTop: '20px',
        fontSize: '1.2rem',
        color: '#009688', 
    }
};
