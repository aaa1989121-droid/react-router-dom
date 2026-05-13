import axios from 'axios';

const API_URL = 'https://fakestoreapi.com';

export const getProducts = async () => {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
};

export const getProductById = async (id) => {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data;
};

export const addProduct = async (product) => {
    const response = await axios.post(`${API_URL}/products`, product);
    return response.data;
};

export const updateProduct = async (id, product) => {
    const response = await axios.put(`${API_URL}/products/${id}`, product);
    return response.data;
};

export const deleteProduct = async (id) => {
    await axios.delete(`${API_URL}/products/${id}`);
};


export const getProductsByCategory = async (category) => {
    try {
        const response = await axios.get(`${API_URL}/products/category/${category}`);
        return response.data; 
    } catch (error) {
        console.error('Error fetching products by category:', error);
        return [];
    }
};


getProductsByCategory('jewelery').then((products) => {
    console.log('Jewelry Products:', products);
});
