const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db')

const app = express();

//.env configration
dotenv.config();

//Connect to mongodb
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


//Provided Routes
app.use('/api/admin/', require('./routes/admin'));
app.use('/api/teacher/', require('./routes/teacher'));
app.use('/api/student/', require('./routes/student'));



const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server is listening in ${PORT}`);
});