import pika
from .rabbit_mq import channel


def send_to_exchange(exchange_name, message):
    connection = pika.BlockingConnection(pika.ConnectionParameters('rabbitmq'))
    channel = connection.channel()
    channel.exchange_declare(exchange=exchange_name, exchange_type='fanout')
    channel.basic_publish(exchange=exchange_name, routing_key='', body=message)
    print("Message sent to exchange")
    connection.close()

