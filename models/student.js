const mongoose = require('mongoose');


const studentSchema = new mongoose.Schema({

    name:{
        type:String,
        required:[true,'name of student is required']
    },
    email:{
        type:String,
        required:[true,'email of student is required'],
        unique:[true,'this email is already exists']
    },
    password:{
        type:String,
        required:[true,'password is required']
    },
    birth:{
        type:Date,
        required:[true,'birth date of student is required']
    },
    classId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Class'
    },
    sectionId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Section'
    }
})


module.exports = mongoose.model('Student', studentSchema);