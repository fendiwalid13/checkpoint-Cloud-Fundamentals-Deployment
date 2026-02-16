const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
const User =require('../Models/User');

exports.SignUp=async(req,res)=>{
    try {
        const {email,password}=req.body
        const found =await User.findOne({email})
        if(found){
          return res.status(400).send({errors:[{msg:"email already exist"}]})
        }
        const account= new User(req.body)
        
        const saltRounds = 10;
        const salt = bcrypt.genSaltSync(saltRounds);
        const hashedPassword = bcrypt.hashSync(password, salt);
        account.password=hashedPassword
        account.save()
        const payload ={ id: account._id }
        var token = jwt.sign(payload, process.env.privateKey)
        res.status(200).send({msg : "Account created", account, token})
        

        
    } catch (error) {
        res.status(500).send({errors:[{msg:"could not create account"}]})
    }
}

exports.SignIn=async(req,res)=>{
    try {
        const {email,password}=req.body
        const found =await User.findOne({email})
        if(!found){
            return res.status(400).send({errors:[{msg:"wrong email"}]})
        }
        const matched =bcrypt.compareSync(password, found.password);
        if (!matched) {
             return res.status(400).send({errors:[{msg:"wrong password"}]})
        }
        const payload ={ id: found._id }
        var token = jwt.sign(payload, process.env.privateKey)
        res.status(200).send({msg : "Connected",token,found})


        
    } catch (error) {
        res.status(500).send({errors:[{msg:"could not log in"}]})
    }
}