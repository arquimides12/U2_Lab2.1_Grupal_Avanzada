// services/ProductoService.js
import { openDatabase } from "../database/db"; 
export const getAllProducts = async () => {
    try {
        const db = await openDatabase();
        const result = await db.getAllAsync('SELECT * FROM productos'); 
        return result;
    } catch (error) {
        console.log("Error al obtener productos", error);
        return [];
    }
};
export const insertProduct = async (producto) => {
    try {
        const db = await openDatabase();
        await db.runAsync(
            'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)',
            [producto.nombre, producto.categoria, producto.cantidad, producto.fechaRegistro]
        );
        return true;
    } catch (error) {
        console.log("Error al insertar producto", error);
        return false;
    }
};
export const updateProduct = async (producto) => {
    try {
        const db = await openDatabase();
        const result = await db.runAsync(
            'UPDATE productos SET nombre = ?, categoria = ?, cantidad = ?, fechaRegistro = ? WHERE id = ?',
            [producto.nombre, producto.categoria, producto.cantidad, producto.fechaRegistro, producto.id]
        );
        return result.changes > 0;
    } catch (error) {
        console.log("Error al actualizar producto", error);
        return false;
    }
};
export const deleteProduct = async (id) => {
    try {
        const db = await openDatabase();
        const result = await db.runAsync(
            'DELETE FROM productos WHERE id = ?',
            [id]
        );
        return result.changes > 0;
    } catch (error) {
        console.log("Error al eliminar producto", error);
        return false;
    }
};