import React, { useState } from "react";
import ProductoList from "./screens/ProductoList";
import AgregarProducto from "./screens/AgregarProducto";
import EditarProducto from "./screens/EditarProducto"; // Importación de la nueva pantalla

const SCREENS = {
    LIST: 'list',
    ADD: 'add',
    EDIT: 'edit', // Nuevo estado de pantalla
};

export default function App() {
    const [currentScreen, setCurrentScreen] = useState(SCREENS.LIST);
    const [reloadKey, setReloadKey] = useState(0); 
    const [editingId, setEditingId] = useState(null); 

    // Navegación a Agregar
    const handleNavigateToAdd = () => {
        setCurrentScreen(SCREENS.ADD);
    };

    // Nueva Navegación a Editar
    const handleNavigateToEdit = (id) => {
        setEditingId(id); // Guarda el ID del producto a editar
        setCurrentScreen(SCREENS.EDIT);
    };

    // Navegación de vuelta a la lista (usada por Agregar y Editar)
    const handleGoBack = (shouldReload) => {
        setEditingId(null); // Limpia el ID al volver
        setCurrentScreen(SCREENS.LIST);
        if (shouldReload) {
            setReloadKey(prev => prev + 1); 
        }
    };

    const renderScreen = () => {
        if (currentScreen === SCREENS.ADD) {
            return <AgregarProducto onGoBack={handleGoBack} />;
        }
        if (currentScreen === SCREENS.EDIT) {
            return <EditarProducto 
                onGoBack={handleGoBack} 
                productoId={editingId} 
            />;
        }
        
        // Muestra ProductoList, pasando todos los handlers
        return (
            <ProductoList 
                onNavigateToAdd={handleNavigateToAdd} 
                onNavigateToEdit={handleNavigateToEdit} // Pasa el nuevo handler
                forceReload={reloadKey}
            />
        );
    };

    return renderScreen();
}