const express = require('express')
const mongoose = require('mongoose');
const data = require('./data')
const app = express()
const port = 3000

const newData=data
const adminBookRoute=require('./routes/adminBookRoute');
const bookRoute=require('./routes/bookRoute');
const { sendToQueue } = require('./event_bus/producer');
const { initializeRabbitMQ } = require('./event_bus/rabbitMQ');
const cookieParser = require('cookie-parser');

app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));
app.use(express.json());
app.use(cookieParser());

app.use('/admin', adminBookRoute);
app.use('/', bookRoute);

app.get('/data', (req, res) => {

    res.status(200).json(newData)
})


const dbName = 'book-service';
const uri=`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.ckdynym.mongodb.net/${dbName}?retryWrites=true&w=majority&appName=Cluster0`

initializeRabbitMQ('amqp://rabbitmq')
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err));
app.listen(port, () => console.log(`Example app listening on port ${port}!`))