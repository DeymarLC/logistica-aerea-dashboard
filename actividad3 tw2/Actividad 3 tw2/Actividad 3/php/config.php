<?php
/**
 * php/config.php
 * Archivo de configuración base para la conexión a la base de datos PDO.
 * Este archivo establece los cimientos para la integración de la Capa de Persistencia (Semana 3).
 * Cuando se migre el backend a Laravel (Semanas 3 a 6), este archivo puede ser 
 * reemplazado por la configuración .env de Laravel.
 */

// Simulación de credenciales de Base de Datos para el proyecto "Sincronía Aérea"
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'boa_sincronia');

try {
    // String de conexión PDO (Data Source Name)
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    
    // Opciones para la conexión
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // Lanza excepciones en caso de error
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // Devuelve arrays asociativos
        PDO::ATTR_EMULATE_PREPARES   => false,                  // Desactiva emulación para mayor seguridad
    ];

    // Descomentar en Semana 3 cuando la base de datos MySQL esté creada:
    // $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
    
    // Solo para pruebas iniciales:
    // echo "Conexión a la capa de persistencia preparada exitosamente.";

} catch (PDOException $e) {
    // Desarrollo de resiliencia ante errores
    // error_log("Error de conexión a la BD: " . $e->getMessage());
    // die("Error en la arquitectura Servidor-BD. Intente nuevamente más tarde.");
}
?>
