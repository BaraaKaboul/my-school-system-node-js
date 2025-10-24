const mongoose = require('mongoose');


const sectionSchema = new mongoose.Schema({

    name:{
        type:String,
        unique:true
    },
    classId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Class'
    },
});

module.exports = mongoose.model('Section',sectionSchema);