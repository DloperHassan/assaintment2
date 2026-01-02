import { Request, Response } from "express";
import { vehiclesService } from "./vehices.service";
import { vehiclesRoute } from './vehicles.routes';
import { error } from "console";
import { Result } from "pg";
 


const vehiclesPosCreate =  async (req: Request, res: Response) => {
//   

  try {
    const result = await  vehiclesService.createVehicles(req.body)
    console.log(result);
    res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
     
    });
    console.log(err);
  }
}

const vehiclesGetAllData = async(req:Request,res:Response) => {
  try {
     const  result = await vehiclesService.GetAllVehicles()
     res.status(201).json({
      success: true,
      message:"Vehicles retrieved successfully",
      data: result.rows,
     })
  } catch (err:any) {
    res.status(500).json({
      success: false,
      message: err.message,
     
    });
    console.log(err);
  }
}

const vehiclesGetSingleData =async (req:Request, res:Response) => {
  try {
    const resutl = await vehiclesService.GetVehiclesSingleId(req.params.id as string)
    if (resutl.rows.length === 0) {
      return res.status(404).json({ error: "vehicles not found" })
    }
    res.status(201).json({
      success: true,
      message:"Vehicle retrieved successfully",
      data: resutl.rows[0]
    })
  } catch (err:any) {
    res.status(500).json({
      success: false,
      message: err.message,
     
    });
  }
}

const vehiclesPutOnlyAdminUpdatesDatas = async (req:Request,res:Response) => {
  const {vehicle_name,registration_number} =req.body
  try {
    const result = await vehiclesService.PutVehiclesOnlyAdminUpdateData(vehicle_name,registration_number,req.params.id!)
    console.log(result);
    if (result.rows.length === 0) {
    res.status(404).json({
      success:false,
      message:"Vehicles Not Found...."
    })
  }  res.status(201).json({
      success: true,
      message:"Vehicle Update successfully",
      data: result.rows[0]
    })
  } catch (err:any) {
     res.status(500).json({
      success: false,
      message: err.message,
     
    });
  }
}


const DeletVehicle = async (req:Request,res:Response) => {
  try {
    const result = await vehiclesService.DeleteSingleVehicles(req.params.id as string)
    if (result.rowCount === 0) {
      res.status(404).json({
      success:true,
      message:"vehicles Not Found"
    })
    } else {
      res.status(200).json({
      seccess:true,
      message:"Vehicle deleted successfully",
      
    })
    }
  } catch (err:any) {
      res.status(500).json({
      seccess:false,
      message:err.message,
    })
  }
}









export const vehiclesControls={
 vehiclesPosCreate,
 vehiclesGetAllData,
 vehiclesGetSingleData,
  vehiclesPutOnlyAdminUpdatesDatas,
DeletVehicle,
}