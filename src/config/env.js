require('dotenv').config();

module.exports = {
    port: process.env.port || 3000,
    mongoUri: process.env.MONGO_URI,
    mongDb: process.env.MONG_DB,
    nodeEnv: process.env.NODE_ENV || 'development'
};

