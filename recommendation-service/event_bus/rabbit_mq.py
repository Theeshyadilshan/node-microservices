import pika

class RabbitMQSingleton:
    _instance = None

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._connection = None
            cls._instance._channel = None
            cls._instance._initialize_connection()
        return cls._instance

    def _initialize_connection(self):
        self._connection = pika.BlockingConnection(pika.ConnectionParameters('rabbitmq'))
        self._channel = self._connection.channel()

    @property
    def connection(self):
        return self._connection

    @property
    def channel(self):
        return self._channel

# Usage
rabbitmq_singleton = RabbitMQSingleton()
connection = rabbitmq_singleton.connection
channel = rabbitmq_singleton.channel
