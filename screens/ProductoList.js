// screens/ProductoList.js (CÓDIGO COMPLETO PARA LISTAR, ELIMINAR Y NAVEGAR A EDITAR/AGREGAR)
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";

import { initDB } from "../database/init"; 
import { getAllProducts, deleteProduct } from "../services/ProductoService"; 

/**
 * Componente principal que muestra la lista de productos y maneja las operaciones básicas.
 * * @param {object} props - Propiedades de navegación y recarga.
 * @param {function} props.onNavigateToAdd - Función para ir a la pantalla de Agregar.
 * @param {function} props.onNavigateToEdit - Función para ir a la pantalla de Editar.
 * @param {number} props.forceReload - Clave para forzar la recarga de la lista.
 */
const ProductList = ({ onNavigateToAdd, forceReload, onNavigateToEdit }) => { 
    const [productos, setProductos] = useState([]);

    const loadProducts = async () => {
        console.log("Cargando productos...");
        const data = await getAllProducts(); 
        setProductos(data);
    };
    
    const handleDeleteProduct = (id) => {
        Alert.alert(
            "Confirmar Eliminación",
            "¿Estás seguro de que quieres eliminar este producto?",
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Eliminar",
                    onPress: async () => {
                        const success = await deleteProduct(id); 
                        if (success) {
                            await loadProducts();
                            Alert.alert("Éxito", "Producto eliminado correctamente.");
                        } else {
                            Alert.alert("Error", "No se pudo eliminar el producto.");
                        }
                    },
                    style: "destructive"
                }
            ]
        );
    };


    useEffect(() => {
        const initAndLoad = async () => {
            try {
                await initDB(); 
                await loadProducts(); 
            } catch (e) {
                console.error("Error durante la inicialización de la DB o carga inicial:", e);
            }
        };
        initAndLoad();
    }, [forceReload]); // forceReload recarga la lista al volver de agregar/editar


    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text>Categoría: {item.categoria}</Text>
            <Text>Cantidad: {item.cantidad}</Text>
            <Text style={styles.fecha}>Registrado: {item.fechaRegistro}</Text>

            <View style={styles.row}>
                {/* Botón Editar - AHORA LLAMA A LA NAVEGACIÓN */}
                <TouchableOpacity 
                    style={styles.btnEdit} 
                    onPress={() => onNavigateToEdit(item.id)} // Llama a la navegación con el ID
                >
                    <Text style={styles.btnEditText}>Editar</Text>
                </TouchableOpacity>
                
                {/* Botón Eliminar - Funcional */}
                <TouchableOpacity 
                    style={styles.btnDelete} 
                    onPress={() => handleDeleteProduct(item.id)}
                >
                    <Text style={styles.btnDeleteText}>Eliminar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lista de Productos</Text>

            <FlatList
                data={productos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={
                    <Text style={styles.empty}>No hay productos registrados</Text>
                }
            />

            {/* Botón para recargar manualmente */}
            <TouchableOpacity style={styles.reloadBtn} onPress={loadProducts}>
                <Text style={styles.reloadText}>Recargar</Text>
            </TouchableOpacity>
            
            {/* Botón para AGREGAR - Llama a la navegación */}
            <TouchableOpacity style={styles.addBtn} onPress={onNavigateToAdd}>
                <Text style={styles.addText}>+ Agregar Producto</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ProductList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        paddingTop: 40,
        backgroundColor: "#f5f5f5",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 16,
    },
    item: {
        backgroundColor: "white",
        padding: 12,
        marginBottom: 10,
        borderRadius: 8,
        elevation: 2,
    },
    nombre: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 4,
    },
    fecha: {
        fontSize: 12,
        color: "#666",
        marginTop: 4,
    },
    empty: {
        marginTop: 20,
        textAlign: "center",
        color: "#999",
    },
    row: {
        flexDirection: "row",
        marginTop: 8,
        gap: 8,
    },
    // NUEVO ESTILO: Botón de Edición
    btnEdit: { 
        flex: 1,
        paddingVertical: 6,
        backgroundColor: "#f39c12", // Naranja para Editar
        borderRadius: 6,
        alignItems: "center",
    },
    btnEditText: {
        fontSize: 12,
        color: "white",
        fontWeight: "bold",
    },
    // ESTILO EXISTENTE: Botón de Eliminación
    btnDelete: {
        flex: 1,
        paddingVertical: 6,
        backgroundColor: "#e74c3c", // Rojo
        borderRadius: 6,
        alignItems: "center",
    },
    btnDeleteText: {
        fontSize: 12,
        color: "white",
        fontWeight: "bold",
    },
    // Estilo que ya no se usa (era el TODO deshabilitado)
    btnText: {
        fontSize: 12,
        color: "#333",
    },
    reloadBtn: {
        marginTop: 12,
        paddingVertical: 10,
        backgroundColor: "#006b3f",
        borderRadius: 8,
        alignItems: "center",
    },
    addBtn: {
        marginTop: 8,
        paddingVertical: 10,
        backgroundColor: "#3498db", // Azul para agregar
        borderRadius: 8,
        alignItems: "center",
    },
    reloadText: {
        color: "white",
        fontWeight: "600",
    },
    addText: {
        color: "white",
        fontWeight: "600",
    },
});