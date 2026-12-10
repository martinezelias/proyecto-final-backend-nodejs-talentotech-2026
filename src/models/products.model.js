import { db } from '../data/data.js';
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc } from 'firebase/firestore';

const productsCollection = collection(db, 'products');

// Método para buscar un producto por su ID
export async function getProductById(id) {
    const products = await getAllProducts();
    return products.find(product => product.id === id);
};

// Método para obtener todos los productos
export async function getAllProducts() {
    const querySnapshot = await getDocs(productsCollection);
    const products = [];
    querySnapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() });
    });
    return products;
};

// Método para guardar un producto en Firestore
export async function saveProduct(product) {
    return await addDoc(productsCollection, product);
};

// Método para eliminar un producto por su ID
export async function deleteProduct(id) {
    try {
        const docRef = doc(db, "products", id);
        const productDoc = await getDoc(docRef);

        if (!productDoc.exists()) {
            return null;
        }

        await deleteDoc(docRef);
        return id;
    } catch (error) {
        console.error(`Error eliminando el documento con ID ${id}:`, error);
        throw error;
    }
};