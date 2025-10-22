const dotenv = require('dotenv');
// Esta es la ruta correcta
dotenv.config({ path: '../../../.env' }); 

module.exports = {
  projectId: process.env.PROJECT_ID,
  topicId: process.env.TOPIC_ID,
  port: process.env.PUBLISHER_PORT || 3000,
};