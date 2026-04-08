// backend code to handle the form submission
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(express.static('.'));

// MongoDB connection
const url = 'mongodb://localhost:27017';
const dbName = 'formdata';

mongoose.connect(url)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch(err => {
        console.error('Error connecting to MongoDB:', err);
    });

// User schema
const userschema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});

const navigationSchema = new mongoose.Schema({
    home: String,
    service: String,
    contact: String
});

const navigationData = {
    home: 'Home',
    service: 'Service',
    contact: 'Contact'
};

app.post('/navigation', async (req, res) => {
    try {
        const newNavigation = new navigationmodel(navigationData);
        await newNavigation.save();
        console.log('Navigation data saved:', navigationData);
        res.json({ success: true, message: 'Navigation data saved successfully!' });
    } catch (error) {
        console.error('Error saving navigation data:', error);
        res.status(500).json({ success: false, message: 'An error occurred while saving navigation data.' });
    }
});

const usermodel = mongoose.model('User', userschema);
const navigationmodel = mongoose.model('Navigation', navigationSchema);

app.post('/submit', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newUser = new usermodel({ name, email, message });
        await newUser.save();
        console.log('Received form data:', { name, email, message });
        res.json({ success: true, message: 'Form submitted successfully!' });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ success: false, message: 'An error occurred while submitting the form.' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});