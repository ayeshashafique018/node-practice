module.exports = function logMessage(message) {
    console.log(`[${new Date().toISOString()}] ${message}`);
};
