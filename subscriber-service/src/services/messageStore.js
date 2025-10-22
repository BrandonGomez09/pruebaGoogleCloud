// Una base de datos en memoria muy simple
const messages = [];

function addMessage(messageText) {
  const messageData = {
    text: messageText,
    receivedAt: new Date().toISOString(),
  };
  messages.push(messageData);
  console.log(`📬 Mensaje recibido y almacenado: "${messageText}"`);

  // Opcional: Limitar el tamaño del array para no agotar la memoria
  if (messages.length > 100) {
    messages.shift(); // Elimina el mensaje más antiguo
  }
}

function getMessages() {
  // Devuelve una copia de los mensajes
  return [...messages];
}

module.exports = { addMessage, getMessages };