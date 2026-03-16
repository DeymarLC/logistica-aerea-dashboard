<?php
/**
 * php/api_mock.php
 * Script demostrativo de una API RESTful ligera (JSON).
 * Este endpoint simulará la respuesta que el Frontend Reactivo consumirá asíncronamente (Fetch API).
 */

// Headers para permitir solicitudes CORS y especificar contenido JSON
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// Verificación del método HTTP
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // Simulación de una respuesta de base de datos
    $response = [
        "status" => "success",
        "data" => [
            "vuelos_activos" => 24,
            "flota_operativa" => "92%",
            "alertas_latencia" => 0,
            "mensaje" => "Conexión a la API simulada exitosa. Listo para integrar con Vue.js/React y Laravel."
        ]
    ];
    
    // Convertir el array de PHP a un objeto JSON
    echo json_encode($response);
    http_response_code(200);
} else {
    // Si no es un GET, devolver un error de método no permitido
    $error = ["status" => "error", "message" => "Método $method no soportado en este endpoint simulación."];
    echo json_encode($error);
    http_response_code(405);
}
?>
