module.exports = function transformMessage(raw) {
    return {
        gatewayId: "gateway-1",
        deviceId: raw.deviceId,
        temperatureC: Number(raw.temperature),
        receivedAt: new Date().toISOString()
    };
};