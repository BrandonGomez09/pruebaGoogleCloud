const { PubSub } = require('@google-cloud/pubsub');
const { projectId, topicId } = require('../config');

// Inicializa el cliente (similar a pubsub_v1.PublisherClient() )
const pubSubClient = new PubSub({ projectId });
const topicName = `projects/${projectId}/topics/${topicId}`;

async function publishMessage(messageText) {
  if (!messageText) {
    throw new Error('No message text provided.');
  }

  // Codifica el mensaje a utf-8, igual que .encode("utf-8") 
  const dataBuffer = Buffer.from(messageText, 'utf-8');

  try {
    // Publica el mensaje
    const messageId = await pubSubClient.topic(topicName).publishMessage({ data: dataBuffer });
    console.log(`✅ Mensaje ${messageId} publicado.`);
    return messageId;
  } catch (error) {
    console.error(`❌ Error al publicar mensaje: ${error.message}`);
    throw new Error(`Failed to publish message: ${error.message}`);
  }
}

module.exports = { publishMessage };