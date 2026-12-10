import { getProductById, getAllProducts, saveProduct, deleteProduct } from '../models/products.model.js';

export const getAllProductsService = async () => {
    const products = await getAllProducts();
    return products;
}

export const getProductByIdService = async (id) => {
    const product = await getProductById(id);
    return product;
}

export const createProductService = async (product) => {
    const new_product = await saveProduct(product);
    return new_product;
}

export const deleteProductService = async (id) => {
    const deleted_id = await deleteProduct(id);
    return deleted_id;
}