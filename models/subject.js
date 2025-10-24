const mongoose = require('mongoose');


const subjectSchema = new mongoose.Schema({

    name:{
        type:String,
        unique:true
    },
});

module.exports = mongoose.model('Subject',subjectSchema);