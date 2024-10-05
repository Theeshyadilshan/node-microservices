import os
import threading 
from celery import Celery, shared_task
from celery.signals import worker_ready

# Set the default Django settings module for the 'celery' program.
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')

app = Celery('core')

# Using a string here means the worker doesn't have to serialize
# the configuration object to child processes.
# - namespace='CELERY' means all celery-related configuration keys
#   should have a `CELERY_` prefix.
app.config_from_object('django.conf:settings', namespace='CELERY')

# Load task modules from all registered Django apps.
app.autodiscover_tasks()
 
 
@worker_ready.connect
def start_consuming_messages(**kwarg):
    from event_bus.consumer import consume_exchange
    # Create threads for each queue
    thread1 = threading.Thread(target=consume_exchange, args=('add-book',))
    thread2 = threading.Thread(target=consume_exchange, args=('add-user',))
    thread3 = threading.Thread(target=consume_exchange, args=('update-book',))
    thread4 = threading.Thread(target=consume_exchange, args=('delete-book',))
    # Start the threads
    thread1.start()
    thread2.start()
    thread3.start()
    thread4.start()


@app.task(bind=True, ignore_result=True)
def debug_task(self):
    print(f'Request: {self.request!r}')