 import express, { Request, Response } from "express";
 
 
import { usersControlls } from "./user.conterol";
import logers from "../../logger";
import privetAuth from "../../auth";
 


 const router = express.Router()

 

 router.post('/signup',usersControlls.createUsers)
 router.get("/v1/users",logers,privetAuth("admin"),usersControlls.getAllUserOnlyAdmin)
 router.put("/v1/users/:id",logers,privetAuth("admin","user"),usersControlls.updateOwnAndAdminControl)
 router.delete("/v1/users/:id",logers,privetAuth("admin"),usersControlls.deleteUsers)

  
 

 export const userRouter = router

