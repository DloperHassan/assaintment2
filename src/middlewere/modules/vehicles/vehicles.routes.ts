import express from "express"
import { vehiclesControls } from "./vehicles.controls"
import { vehiclesService } from "./vehices.service"
import logers from "../../logger"
import privetAuth from "../../auth"


const route = express.Router()


route.post("/vehicles",vehiclesControls.vehiclesPosCreate)
route.get("/v1/vehicles",vehiclesControls.vehiclesGetAllData)
route.get("/v1/vehicles/:id",vehiclesControls.vehiclesGetSingleData)
route.put("/v1/vehicles/:id",logers,privetAuth("admin"),vehiclesControls.vehiclesPutOnlyAdminUpdatesDatas)
route.delete("/v1/vehicles/:id",logers,privetAuth("admin"),vehiclesControls.DeletVehicle)



export const vehiclesRoute =route