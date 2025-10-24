const mongoose = require('mongoose');


const teacherModel = new mongoose.Schema({

    userName:{
        type:String,
        required:[true,'username is required']
    },
    email:{
        type:String,
        required:[true,'email is required'],
        unique:[true,'the email is already exists']
    },
    password:{
        type:String,
        required:[true,'password is required']
    },
    subjectId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Subject'
    },
    classId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Class'
    },
    sectionId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Section'
    },


});

module.exports = mongoose.model('Teacher', teacherModel);