const { PubSub } = require('@google-cloud/pubsub');
const { projectId, subscriptionId } = require('../config');
const { addMessage } = require('./messageStore');

// Inicializa el cliente
const pubSubClient = new PubSub({ projectId });

function startListening() {
  // Obtiene la referencia a la suscripción
  const subscription = pubSubClient.subscription(`projects/${projectId}/subscriptions/${subscriptionId}`);

  // El "callback" que se ejecuta por cada mensaje 
  const messageHandler = (message) => {
    // Decodifica el mensaje (message.data.decode("utf-8") )
    const decodedMessage = message.data.toString('utf-8');
    
    // Guarda el mensaje en nuestro "store"
    addMessage(decodedMessage);
    
    // Confirma el mensaje para que Pub/Sub no lo vuelva a enviar (message.ack() )
    message.ack();
  };

  // Manejador de errores
  const errorHandler = (error) => {
    console.error(`❌ ERROR en el listener de Pub/Sub: ${error.message}`);
    // En Python, esto se enviaba a la cola 
    // Aquí solo lo logueamos en la consola del servicio
  };

  // Asigna los manejadores
  subscription.on('message', messageHandler);
  subscription.on('error', errorHandler);

  console.log(`🎧 Escuchando mensajes en la suscripción "${subscriptionId}"...`);
}

module.exports = { startListening };