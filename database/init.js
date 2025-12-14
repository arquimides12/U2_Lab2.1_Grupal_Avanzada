// database/init.js
import { openDatabase } from './db'; 
export const initDB = async () => { 
    const db = await openDatabase(); 
    // CONSULTA CRÍTICA: Debe estar limpia
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            categoria TEXT NOT NULL,
            cantidad INTEGER NOT NULL,
            fechaRegistro TEXT NOT NULL
        );
    `);
    // Verificar si ya hay datos
    const result = await db.getAllAsync('SELECT COUNT(*) as count FROM productos'); 
    const count = result[0].count; 
    
    // Insertar datos iniciales
    if (count === 0) { 
        await db.runAsync( 
            'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)', 
            ['Laptop HP', 'Electrónica', 5, '2025-11-28'] 
        );
        await db.runAsync( 
            'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)', 
            ['Mouse Logitech', 'Accesorios', 15, '2025-11-28'] 
        );
        await db.runAsync( 
            'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)', 
            ['Teclado Mecánico', 'Accesorios', 8, '2025-11-27'] 
        );
        await db.runAsync( 
            'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)', 
            ['Monitor Samsung 24"', 'Electrónica', 3, '2025-11-26'] 
        );
        await db.runAsync( 
            'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)', 
            ['Audífonos Sony', 'Audio', 12, '2025-11-25'] 
        );
    }
};