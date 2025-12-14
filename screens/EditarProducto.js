// screens/EditarProducto.js
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { updateProduct, getAllProducts } from "../services/ProductoService"; 
// Usaremos getAllProducts para simular la obtención por ID, filtrando localmente.

/**
 * Pantalla para editar un producto existente.
 * @param {object} props - Propiedades de la pantalla.
 * @param {function} props.onGoBack - Función para volver a la lista (true para forzar recarga).
 * @param {number} props.productoId - ID del producto a editar.
 */
const EditarProducto = ({ onGoBack, productoId }) => {
    const [nombre, setNombre] = useState('');
    const [categoria, setCategoria] = useState('');
    const [cantidad, setCantidad] = useState('');
    const [loading, setLoading] = useState(true);

    // Cargar datos iniciales del producto
    useEffect(() => {
        const loadProductData = async () => {
            setLoading(true);
            try {
                // Simulamos obtener el producto por ID filtrando todos los productos
                const allProducts = await getAllProducts();
                const productToEdit = allProducts.find(p => p.id === productoId);

                if (productToEdit) {
                    setNombre(productToEdit.nombre);
                    setCategoria(productToEdit.categoria);
                    setCantidad(productToEdit.cantidad.toString());
                } else {
                    Alert.alert("Error", "Producto no encontrado.");
                    onGoBack(false);
                }
            } catch (error) {
                console.error("Error al cargar datos para edición:", error);
                Alert.alert("Error", "No se pudieron cargar los datos del producto.");
                onGoBack(false);
            } finally {
                setLoading(false);
            }
        };

        if (productoId) {
            loadProductData();
        }
    }, [productoId]);

    const handleSave = async () => {
        if (!nombre || !categoria || !cantidad) {
            Alert.alert("Error", "Todos los campos son obligatorios.");
            return;
        }

        const productoActualizado = {
            id: productoId, // ¡Importante pasar el ID!
            nombre: nombre,
            categoria: categoria,
            cantidad: parseInt(cantidad, 10), 
            fechaRegistro: new Date().toISOString().split('T')[0] 
        };

        const success = await updateProduct(productoActualizado);

        if (success) {
            Alert.alert("Éxito", "Producto actualizado correctamente.");
            // Regresar a la lista y forzar la recarga
            onGoBack(true); 
        } else {
            Alert.alert("Error", "No se pudo actualizar el producto.");
        }
    };
    
    if (loading) {
        return <View style={[styles.container, styles.loading]}><ActivityIndicator size="large" color="#3498db" /></View>;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Editar Producto ID: {productoId}</Text>

            <TextInput
                style={styles.input}
                placeholder="Nombre del Producto"
                value={nombre}
                onChangeText={setNombre}
            />
            <TextInput
                style={styles.input}
                placeholder="Categoría"
                value={categoria}
                onChangeText={setCategoria}
            />
            <TextInput
                style={styles.input}
                placeholder="Cantidad (unidades)"
                value={cantidad}
                onChangeText={setCantidad}
                keyboardType="numeric"
            />
            
            <View style={styles.row}>
                <TouchableOpacity style={styles.button} onPress={handleSave}>
                    <Text style={styles.buttonText}>Guardar Cambios</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.button, styles.cancelButton]} 
                    onPress={() => onGoBack(false)}
                >
                    <Text style={styles.buttonText}>Cancelar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default EditarProducto;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 40,
        backgroundColor: "#f5f5f5",
    },
    loading: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#ddd",
        padding: 10,
        borderRadius: 6,
        marginBottom: 15,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        gap: 10,
    },
    button: {
        flex: 1,
        backgroundColor: "#f39c12", // Naranja para Editar
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    cancelButton: {
        backgroundColor: "#e74c3c",
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
});