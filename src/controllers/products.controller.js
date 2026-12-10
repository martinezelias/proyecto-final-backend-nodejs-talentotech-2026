import { getAllProductsService, getProductByIdService, createProductService, deleteProductService } from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
    try {
        const products = await getAllProductsService();
        if (products.length > 0) {
            console.log(`${products.length} product${products.length == 1 ? '' : 's'} found. Products:`);
            console.log(products);
            res.status(200).json({
                message: `${products.length} product${products.length == 1 ? '' : 's'} found.`,
                data: products
            });
        } else {
            res.status(404).json({
                error: '404 Not found',
                message: 'No products are found.'
            });
        }
    } catch (error) {
        console.error('Internal error:', error);
        res.status(500).json({
            error: '500 Internal server error',
            message: 'An error occurred when trying to get all products.'
        });
    }
}
export async function getProductById(req, res) {
    const id = req.params.id;
    console.log('id:', id);
    if (id) {
        try {
            const product = await getProductByIdService(id);
            if (product) {
                console.log(`Product ${id} found. Product:`);
                console.log(product);
                res.status(200).json({
                    message: 'Product found.',
                    data: product
                });
            } else {
                console.log(`Product ${id} not found.`);
                res.status(404).json({
                    error: '404 Not found',
                    message: `No product found with the id ${id}.`
                });
            }
        } catch(error) {
            console.error('Internal error:', error);
            res.status(500).json({
                error: '500 Internal server error',
                message: `An error occurred when trying to get product with id ${id}.`
            });
        }
    } else {
        res.status(400).json({
            error: '400 Bad request',
            message: 'The product id is required.'
        });
    }
}

export async function createProduct(req, res) {
    const product = req.body;
    if (product) {
        try {
            const new_product = await createProductService(product)
            res.status(200).json({
                message: 'Successful product creation.',
                data: new_product
            });
        } catch (error) {
            console.error('Internal error:', error);
            res.status(500).json({
                error: '500 Internal server error',
                message: `An error occurred when trying to create product ${product}.`
            });
        }
    } else {
        res.status(400).json({
            error: '400 Bad request',
            message: 'The product is required.'
        });
    }
}

export async function deleteProduct(req, res) {
    const id = req.params.id;
    if (id) {
        try {
            const deleted_id = await deleteProductService(id);
            if (deleted_id) {
                console.log('Deleted product with id', deleted_id);
                res.status(200).json({
                    message: `Product deleted with id ${deleted_id}.`
                });
            } else {
                res.status(404).json({
                    error: '404 Not found',
                    message: `Product not found with id ${id}.`
                });
            }
        } catch (error) {
            console.error('Internal error:', error);
            res.status(500).json({
                error: '500 Internal server error',
                message: `An error occurred when trying to delete product with id ${id}.`
            });
        }
    } else {
        res.status(400).json({
            error: '400 Bad request',
            message: 'The product id is required.'
        });
    }
}