import mongoose  from "mongoose";

const userSchema = mongoose.Schema({
   
     password:{
        type:String,
        required:true
    },
     email: 
     { type: String, 
        required: true, 
        unique: true },
})

const userModel = mongoose.model('users',userSchema)
export default userModel
