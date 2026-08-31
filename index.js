const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const tourRoutes = require('./routes/tour.route');

dotenv.config();

const app = express();

//Middleware
app.use(express.json());

connectDB();

app.use('/api',tourRoutes);

app.get('/',(req,res)=>{
    res.send('Travello Tour API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
})


















