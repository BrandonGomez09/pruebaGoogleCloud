const dotenv = require('dotenv');
// Sube 3 niveles para encontrar el .env en la raíz
dotenv.config({ path: '../../../.env' }); 

module.exports = {
  projectId: process.env.PROJECT_ID,
  subscriptionId: process.env.SUBSCRIPTION_ID,
  port: process.env.SUBSCRIBER_PORT || 3001,
};