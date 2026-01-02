import { Request, Response,  } from "express";
import { Result } from "pg";
import { authServices } from "./auth.services";


const loginUsers = async (req:Request,res:Response) => {
  const { email, password } = req.body;
       try {
         const result = await authServices.loginUser(email,password)
         console.log("data Paici Resulet",result );
       res.status(200).json({
           success:true,
           message: "Login Successully",
           data:result 
         })
         
       } catch (err:any) {
         res.status(500).json({
           success:false,
           message:err.message
         })
       }
  
}
 

export const authControls ={
    loginUsers
}
