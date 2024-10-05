const amqp = require("amqplib");
const { getChannel } = require("./rabbitMQ");
const User = require("../models/userModel");

async function consumeQueue(queueName) {
  const channel = getChannel();
  await channel.assertExchange(queueName, 'fanout', { durable: false });
  const { queue } = await channel.assertQueue("", { exclusive: true });

  await channel.bindQueue(queue, queueName, "");
  channel.consume(
    queue,
    (msg) => {
      if (queueName === "add-user") {
        const msgContent = JSON.parse(msg.content.toString());
        const user = new User(msgContent);
        user.save();
      }
    },
    { noAck: true }
  );
}

module.exports = { consumeQueue };
