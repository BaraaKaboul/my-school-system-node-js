const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({

    userName:{
        type:String,
        required:[true, 'username is require !']
    },
    email:{
        type:String,
        required:[true, 'email is required !'],
        unique:[true,'the email is already exists !']
    },
    password:{
        type:String,
        required:[true, 'password is required !']
    },
});

module.exports = mongoose.model('Admin', adminSchema);