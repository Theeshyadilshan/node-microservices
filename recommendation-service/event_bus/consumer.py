import pika
from utils.utils import byteStringToDic
from recommend.models import Book,User


def callback(ch, method, properties, body):
    if method.exchange=='add-book':
        bookDic=byteStringToDic(body)
        book=Book.dict_to_book(bookDic)
        book.save()
    if method.exchange=='add-user':
        print(body)
        userDic=byteStringToDic(body)
        user=User.dict_to_user(userDic)
        user.save()
    if method.exchange=='update-book':
        bookDic=byteStringToDic(body)
        Book.update_book(bookDic['_id'], bookDic)
    if method.exchange=='delete-book':
        id=body.decode('utf-8').strip('"')
        Book.delete_by_id(id)
    
def consume_exchange(exchange_name):
    connection = pika.BlockingConnection(pika.ConnectionParameters('rabbitmq'))
    channel = connection.channel()
    channel.exchange_declare(exchange=exchange_name, exchange_type='fanout')
    result = channel.queue_declare(queue='', exclusive=True)
    queue_name = result.method.queue
    channel.queue_bind(exchange=exchange_name, queue=queue_name)
    channel.basic_consume(queue=queue_name, on_message_callback=callback, auto_ack=True)
    print("Waiting for messages...")
    channel.start_consuming()

