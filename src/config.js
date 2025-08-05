const { name } = require('ejs');
const mongoose = require('mongoose');
const connect = mongoose.connect('mongodb://localhost:27017/admin_acc');

connect.then(() => {
   console.log('Connected correctly to database');
})
.catch((err) => {
    console.log('Unable connected correctly to database');   
});

//schema
const LoginSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    }
});

//model
const collection = new mongoose.model('users', LoginSchema);

module.exports = collection;