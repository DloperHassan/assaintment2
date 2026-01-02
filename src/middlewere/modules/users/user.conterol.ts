import { Request, Response } from "express";
import { pool } from "../../../config/DB";
import { userService } from "./user.services";
import { Result } from 'pg';


const createUsers = async(req:Request,res:Response) => {
//    const {name, email, password, phone, role} = req.body 
       try {
     const result = await userService.createUsers(req.body)
     console.log(result.rows[0]);
   res.status(201).json({
       success:true,
       message: "User registered successfully",
       data:result.rows
     })
     
   } catch (err:any) {
    res.status(500).json({
      success:false,
      message:err.message
    })
  }
      
}

const getAllUserOnlyAdmin = async (req:Request,res:Response) => {
  try {
    const result = await userService.GetAllUsers()
       res.status(200).json({
       success:true,
        message:"Users retrieved successfully",
       data:result.rows
     })
    
  } catch (err:any) {
         res.status(500).json({
       seccess:false,
       message:err.message,
       datails:err
     })
  }
}

const updateOwnAndAdminControl =async (req:Request,res:Response) => {
   const {name,email} =req.body
    try {
      const result = await  userService.updatgeOwnAndAdmin(name,email,req.params.id as string)
  if (result.rows.length === 0) {
    res.status(404).json({
      success:false,
      message:"User Not Found...."
    })
  } else {
    
    res.status(200).json({
      success: true,
      message:"User updated successfully",
      data: result.rows[0]
    })
  }
      
    } catch (err:any) {
        res.status(500).json({
      seccess:false,
      message:err.message,
    })
    }
}

const deleteUsers = async (req:Request,res:Response) => {
  try {
    const result = await userService.deleteUsers(req.params.id as string)
      console.log("result : " , result);
  if (result.rowCount === 0) {
    res.status(404).json({
      success:false,
      message:"user Not Found"
    })
  } else {
       res.status(200).json({
      seccess:true,
      message:"User deleted successfully",
     
       
    })
  }
  } catch (err:any) {
     res.status(500).json({
      seccess:false,
      message:err.message,
      datails:err
    })
  }
}




  


export const usersControlls = {
    createUsers,
    getAllUserOnlyAdmin,
    updateOwnAndAdminControl,
    deleteUsers,
    
}