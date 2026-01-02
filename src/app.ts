
 import express, { NextFunction, Request, Response } from'express'
 import {Pool, Result} from "pg"
 import dotenv from 'dotenv';
 import path from 'path';
import config from './config';
import initDB, { pool } from './config/DB';
 
import { userRouter } from './middlewere/modules/users/users.routes';
 
import { authRouth } from './middlewere/modules/auth/auth.routes';
import cors from "cors"
import { vehiclesRoute } from './middlewere/modules/vehicles/vehicles.routes';
import { bookingRoutes } from './middlewere/modules/booking/booking.route';


 dotenv.config({path:path.join(process.cwd(),".env")})
const app = express()
app.use(express.urlencoded({ extended: true }));
app.use(cors())
const port = config.port

// Database Pool COnect
 
initDB()



// use parse
app.use(express.json())

 
 


// root routes
app.get('/', (req:Request, res:Response) => {
   res.send('this is a root derectories')
 } )

 
// user Route
app.use("/api/v1/auth",userRouter)
app.use("/api",userRouter)
app.use("/api",userRouter)
app.use("/api",userRouter)


// vehicles routes

app.use("/api/v1",vehiclesRoute);
app.use("/api",vehiclesRoute)
app.use("/api",vehiclesRoute)
app.use("/api",vehiclesRoute)
app.use("/api",vehiclesRoute)


// booking Route

app.use("/api",bookingRoutes)
app.use("/api",bookingRoutes)
app.use("/api",bookingRoutes)

 // userLoging

app.use("/api/v1/auth",authRouth)

app.use((req,res) => {
  res.status(404).json({
    success:false,
    message:'Route Note Found',
    data:req.path
  })
})


export default app
