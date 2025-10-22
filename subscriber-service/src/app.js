const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const { port } = require('./config');
const routes = require('./routes');
const { startListening } = require('./services/pubsubListener');

const app = express();

// Middlewares
app.use(express.json());

// Rutas de la API
app.use('/api', routes);

// Configuración de Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '📥 Subscriber Service API',
      version: '1.0.0',
      description: 'Microservicio que escucha Google Pub/Sub y expone los mensajes.',
    },
    servers: [
      {
        url: `http://localhost:${port}/api`,
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Iniciar servidor
app.listen(port, () => {
  console.log(`📥 Subscriber service corriendo en http://localhost:${port}`);
  console.log(`📄 Swagger docs disponibles en http://localhost:${port}/api-docs`);
  
  // ¡IMPORTANTE! Inicia el listener de Pub/Sub
  // Esto es equivalente a iniciar el listener_thread en tu Python 
  startListening();
});