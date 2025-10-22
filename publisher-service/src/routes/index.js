const express = require('express');
const { handlePublish } = require('../controllers/publishController');
const router = express.Router();

/**
 * @swagger
 * tags:
 * - name: Publisher
 * description: API para publicar mensajes
 */

/**
 * @swagger
 * /publish:
 * post:
 * summary: Publica un nuevo mensaje en el topic de Pub/Sub
 * tags: [Publisher]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * message:
 * type: string
 * description: El contenido del mensaje a enviar.
 * example: "Hola microservicio 2!"
 * responses:
 * '200':
 * description: Mensaje publicado exitosamente.
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * success:
 * type: boolean
 * example: true
 * messageId:
 * type: string
 * example: "1234567890"
 * messageSent:
 * type: string
 * example: "Hola microservicio 2!"
 * '400':
 * description: Error de validación (ej. mensaje vacío).
 * '500':
 * description: Error interno del servidor o al conectar con Pub/Sub.
 */
router.post('/publish', handlePublish);

module.exports = router;    