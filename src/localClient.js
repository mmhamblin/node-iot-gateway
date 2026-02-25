const mqtt = require('mqtt');

const localClient = mqtt.connect('mqtt://localhost:1883');

module.exports = localClient;