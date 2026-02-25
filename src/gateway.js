const localClient = require('./localClient');
const { cloudClient, isCloudConnected } = require('./cloudClient');
const transform = require('./transform');
const buffer = require('./buffer');

async function startGateway() {
    await buffer.init();

    localClient.on('connect', () => {
        console.log("Gateway connected to local broker");
        localClient.subscribe('home/+/temp');
    });

    localClient.on('message', async (topic, message) => {
        const raw = JSON.parse(message.toString());
        const transformed = transform(raw);

        if (isCloudConnected()) {
            cloudClient.publish('cloud/devices/data', JSON.stringify(transformed));
            console.log("Forwarded to cloud:", transformed);
        } else {
            await buffer.add(transformed);
            console.log("Buffered (cloud offline):", transformed);
        }
    });

    cloudClient.on('connect', async () => {
        const messages = await buffer.getAll();

        for (const item of messages) {
            cloudClient.publish('cloud/devices/data', JSON.stringify(item.message));
        }

        if (messages.length > 0) {
            console.log("Flushed buffered messages");
            await buffer.clear();
        }
    });
}

module.exports = startGateway;