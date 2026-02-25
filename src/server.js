const express = require('express');
const startGateway = require('./gateway');
const { isCloudConnected } = require('./cloudClient');

const app = express();

app.get('/health', (req, res) => {
    res.json({
        status: "running",
        cloudConnected: isCloudConnected()
    });
});

app.listen(3000, () => {
    console.log("Gateway API running on http://localhost:3000");
});

startGateway();