
import mongoose from "mongoose"
const Schema= mongoose.Schema

const userSchema=new Schema({
    name: {type:String , required:true},
    email : {type : String , required:true , unique:true},
    password : {type:String , required:true},
    ID:{type:String , required:true , unique:true}
})

 const User = mongoose.model('User',userSchema)
 export {User}


