const express = require('express')
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const cookieParser = require('cookie-parser');
const app = express()
const port = 3000

const authRoute=require('./routes/userRoute');
const visitorRoute=require('./routes/visitorRoute');
const { initializeRabbitMQ } = require('./event_bus/rabbitMQ');
const { authenticateToken } = require('./middlewares/authMiddleware');

app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));
app.use(express.json());
app.use(cookieParser());

app.use(session({
  secret: 'your_secret_key',
  resave: false,
  saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRoute);
app.use('/',visitorRoute)
const dbName = 'user-service';
const uri=`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.ckdynym.mongodb.net/${dbName}?retryWrites=true&w=majority&appName=Cluster0`

initializeRabbitMQ('amqp://rabbitmq')
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err));
app.listen(port, () => console.log(`Example app listening on port ${port}!`))