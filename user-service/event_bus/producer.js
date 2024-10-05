const { getChannel } = require('./rabbitMQ');

async function sendToExchange(exchangeName, message) {
    const channel = getChannel();
    if (!channel) {
        throw new Error('Channel is not initialized. Ensure initializeRabbitMQ has been called.');
    }

    await channel.assertExchange(exchangeName, 'fanout', { durable: false });
    channel.publish(exchangeName, '', Buffer.from(JSON.stringify(message)));
    console.log('Message sent to exchange');
}


module.exports={sendToExchange}
