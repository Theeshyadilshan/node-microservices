const express = require('express')
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const app = express()
const port = 3000

const commentRoute=require('./routes/commentRoute');
const { initializeRabbitMQ } = require('./event_bus/rabbitMQ');
const { consumeQueue } = require('./event_bus/consumer');

app.use(cookieParser());
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));
app.use(express.json());

app.use('/data',(req,res)=>{res.json({wfwy:'erfeferfer'})})

app.use('/', commentRoute);



const dbName = 'comment-service';
const uri=`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.ckdynym.mongodb.net/${dbName}?retryWrites=true&w=majority&appName=Cluster0`

initializeRabbitMQ('amqp://rabbitmq').then(async()=>await consumeQueue('add-user'))
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err));
app.listen(port, () => console.log(`Example app listening on port ${port}!`))