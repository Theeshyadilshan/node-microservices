
import os
import pymongo
import certifi

class MongoDBSingleton:
    _instance = None

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._client = None
            cls._instance._db = None
            cls._instance._initialize_client()
        return cls._instance

    def _initialize_client(self):
        self._client = pymongo.MongoClient("mongodb+srv://"+os.environ.get('DB_USERNAME')+":"+os.environ.get('DB_PASSWORD')+"@cluster0.ckdynym.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", tlsCAFile=certifi.where())
        self._db = self._client['recommendation-service']

    @property
    def db(self):
        return self._db

# Usage
mongo_singleton = MongoDBSingleton()
db = mongo_singleton.db
