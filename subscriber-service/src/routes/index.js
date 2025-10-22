const express = require('express');
const { handleGetMessages } = require('../controllers/messageController');
const router = express.Router();

/**
 * @swagger
 * tags:
 * - name: Subscriber
 * description: API para consultar mensajes recibidos
 */

/**
 * @swagger
 * /messages:
 * get:
 * summary: Obtiene todos los mensajes recibidos por la suscripción
 * tags: [Subscriber]
 * responses:
 * '200':
 * description: Una lista de mensajes.
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * success:
 * type: boolean
 * example: true
 * count:
 * type: integer
 * example: 1
 * messages:
 * type: array
 * items:
 * type: object
 * properties:
 * text:
 * type: string
 * example: "Hola microservicio 2!"
 * receivedAt:
 * type: string
 * format: date-time
 * example: "2025-10-21T18:30:00.000Z"
 */
router.get('/messages', handleGetMessages);

module.exports = router;