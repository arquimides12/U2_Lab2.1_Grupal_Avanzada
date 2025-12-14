// screens/AgregarProducto.js
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
// Asegúrate de que esta ruta sea correcta:
import { insertProduct } from "../services/ProductoService"; 

/**
 * Pantalla para agregar un nuevo producto.
 * @param {object} props - Propiedades de la pantalla.
 * @param {function} props.onGoBack - Función para volver a la lista (true para forzar recarga).
 */
const AgregarProducto = ({ onGoBack }) => {
    const [nombre, setNombre] = useState('');
    const [categoria, setCategoria] = useState('');
    const [cantidad, setCantidad] = useState('');
    
    const handleSave = async () => {
        if (!nombre || !categoria || !cantidad) {
            Alert.alert("Error", "Todos los campos son obligatorios.");
            return;
        }
        
        // Objeto de producto a insertar
        const nuevoProducto = {
            nombre: nombre,
            categoria: categoria,
            // Convertir la cantidad a número entero
            cantidad: parseInt(cantidad, 10), 
            // Generar la fecha actual en formato YYYY-MM-DD
            fechaRegistro: new Date().toISOString().split('T')[0] 
        };

        const success = await insertProduct(nuevoProducto);

        if (success) {
            Alert.alert("Éxito", "Producto agregado correctamente.");
            // Regresar a la pantalla de lista y forzar la recarga (true)
            onGoBack(true); 
        } else {
            Alert.alert("Error", "No se pudo agregar el producto. Revise el log.");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Agregar Nuevo Producto</Text>

            <TextInput
                style={styles.input}
                placeholder="Nombre del Producto"
                value={nombre}
                onChangeText={setNombre}
            />
            <TextInput
                style={styles.input}
                placeholder="Categoría (Ej: Electrónica)"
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
                    <Text style={styles.buttonText}>Guardar Producto</Text>
                </TouchableOpacity>

                {/* Botón para volver sin guardar */}
                <TouchableOpacity 
                    style={[styles.button, styles.cancelButton]} 
                    onPress={() => onGoBack(false)} // Regresar a la lista sin recargar
                >
                    <Text style={styles.buttonText}>Cancelar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default AgregarProducto;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 40,
        backgroundColor: "#f5f5f5",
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
        backgroundColor: "#2ecc71", // Verde para Guardar
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    cancelButton: {
        backgroundColor: "#e74c3c", // Rojo para Cancelar
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
});