const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const { port } = require('./config');
const routes = require('./routes');

const app = express();

// Middlewares
app.use(express.json()); // Para parsear body JSON

// Rutas de la API
app.use('/api', routes);

// Configuración de Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '📢 Publisher Service API',
      version: '1.0.0',
      description: 'Microservicio para publicar mensajes en Google Pub/Sub.',
    },
    servers: [
      {
        url: `http://localhost:${port}/api`,
      },
    ],
  },
  apis: ['./src/routes/*.js'], // Apunta a tus archivos de rutas
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs)); // Ruta para ver la UI de Swagger

// Iniciar servidor
app.listen(port, () => {
  console.log(`📢 Publisher service corriendo en http://localhost:${port}`);
  console.log(`📄 Swagger docs disponibles en http://localhost:${port}/api-docs`);
});