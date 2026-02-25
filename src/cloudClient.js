const mqtt = require('mqtt');

const cloudClient = mqtt.connect('mqtt://broker.hivemq.com:1883');

let isConnected = false;

cloudClient.on('connect', () => {
    console.log("Connected to cloud broker");
    isConnected = true;
});

cloudClient.on('close', () => {
    console.log("Cloud disconnected");
    isConnected = false;
});

module.exports = {
    cloudClient,
    isCloudConnected: () => isConnected
};