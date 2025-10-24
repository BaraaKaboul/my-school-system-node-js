const Admin = require('../models/admin');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const registerAdmin = async (req, res) => {
    const {userName, email, password} = req.body;

    try {
        
        //Validation
    if(!userName || !email || !password){
        return res.status(500).send({
            success: false,
            msg: 'You must fill all the fields'
        });
    }

    //Check user
    const exists = await findOne({email: email});
    if(exists){
        return res.status(500).send({
            success: false,
            msg: 'This use already exists'
        });
    }
    

    } catch (error) {
        
    }
}



module.exports = {registerAdmin,
                  }