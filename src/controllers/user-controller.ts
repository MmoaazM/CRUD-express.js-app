import type { Request,Response } from "express";
import { User } from "../models/user.js";

// get all users
const getAllUsers=async (req:Request,res:Response)=>{
    try{
        const users= await User.find()

        if(users.length === 0)
           return res.status(200).json({message:"no users"})

           return res.status(200).json({message:"All users",users})

    }catch(error){
           return res.status(500).json({message:"Wrong with something",error})
    }
}
// create new user 
const createUser=async (req:Request,res:Response)=>{
    try{
        const newUser= new User(req.body)
        await newUser.save()

        return res.status(201).json({message:"User created",newUser})
    }
    catch(error){
        return res.status(500).json({message:"Wrong with something",error})
    }
}

// get the user by his name 
const getUserByName=async(req : Request,res:Response)=>{
    try{
        
        const raw = req.params.name;
        if (typeof raw !== 'string') {
            return res.status(400).json({ message: 'invalid name parameter' });
        }
        const user = await User.findOne({name:raw});

        if(!user){
            return res.status(404).json({message:"no user with that name"})
        }
            return res.status(200).json({message:"user found",user})
    }
    catch(error){
        return res.status(500).json({message:"something wrong",error})
    }
}      


// Update user by id 
const UpdateUserById=async(req:Request,res:Response)=>{
    try{
       const retrievedUser= await User.findOneAndUpdate(
       { userId: req.params.id },
         req.body,
        { new: true}
);

        if(!retrievedUser){
            return res.status(404).json({message:"no user found by this id"})
        }
        return res.status(200).json({message:"User updated",retrievedUser})
    }
    catch(error){
            return res.status(500).json({message:"something wrong",error})
    }
}

// delete user by id 
const deleteUserById=async(req:Request,res:Response)=>{
    try{
        const userId=req.params.userId

        const deletedUser=await User.findOneAndDelete({userId:req.params.id})

        if(!deletedUser){
            return res.status(404).json({message:"no user with this id"})
        }

        return res.status(200).json({message:"user deleted successfully",deletedUser})
    }
    catch(error){
        return res.status(500).json({message:"something wrong happend",error})
    }
}

export {getAllUsers,
        createUser,
        getUserByName,
        UpdateUserById,
        deleteUserById
     };