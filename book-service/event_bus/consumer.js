const amqp = require("amqplib");
const { getChannel } = require("./rabbitMQ");

async function consumeQueue(queueName) {
  const channel = getChannel();
  await channel.assertExchange(queueName, 'fanout', { durable: false });
  const { queue } = await channel.assertQueue("", { exclusive: true });

  // Bind the queue to the fanout exchange
  await channel.bindQueue(queue, queueName, "");

  channel.consume(
    queue,
    (msg) => {
      console.log("Message received:", msg.content.toString());
    },
    { noAck: true }
  );
}
