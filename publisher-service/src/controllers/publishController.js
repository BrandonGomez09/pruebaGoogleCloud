const pubsubService = require('../services/pubsubService');

async function handlePublish(req, res) {
  const { message } = req.body;

  if (!message) {
    // Equivalente al messagebox.showwarning de Python 
    return res.status(400).json({ error: 'El campo "message" es requerido.' });
  }

  try {
    const messageId = await pubsubService.publishMessage(message);
    // Equivalente al status_label "✅ Mensaje enviado" 
    res.status(200).json({ success: true, messageId: messageId, messageSent: message });
  } catch (error) {
    // Equivalente al status_label "❌ Error al enviar" [cite: 3]
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { handlePublish };