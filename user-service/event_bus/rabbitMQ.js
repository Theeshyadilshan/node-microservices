const amqp = require('amqplib');

let connection = null;
let channel = null;

const RETRY_INTERVAL = 5000; // Retry every 5 seconds
const MAX_RETRIES = 100; // Max number of retries

async function initializeRabbitMQ(url, retries = MAX_RETRIES) {
    while (!connection && retries > 0) {
        try {
            connection = await amqp.connect(url);
            channel = await connection.createChannel();
            await channel.assertExchange('broadcast_exchange', 'fanout', { durable: false });
            console.log('Connected to RabbitMQ');
        } catch (error) {
            console.error(`Failed to connect to RabbitMQ. Retries left: ${retries - 1}. Error: ${error.message}`);
            retries -= 1;
            if (retries > 0) {
                await new Promise(resolve => setTimeout(resolve, RETRY_INTERVAL));
            } else {
                console.error('Max retries reached. Could not connect to RabbitMQ.');
                throw error;
            }
        }
    }
}

function getConnection() {
    return connection;
}

function getChannel() {
    return channel;
}

module.exports = {
    initializeRabbitMQ,
    getConnection,
    getChannel
};
