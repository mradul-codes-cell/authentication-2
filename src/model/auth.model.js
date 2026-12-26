import mongoose from 'mongoose'

const authSchema=new mongoose.Schema({
     name:{
        type:String,
        reuired:true,
        minLength:[3,"name must atleast 3 characeters long"],
        maxLength:[50,"name must not be more than 50 characters"]
     },
     email:{
        type:String,
        required:true,
        unique:true,
        
     },
     passwordHash:{
        type:String,
        required:true
     },
     refresh_token:{
        type:String,

     }
})

const usermodel=mongoose.model('user',authSchema)

export default usermodel