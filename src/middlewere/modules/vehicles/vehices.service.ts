import { pool } from "../../../config/DB";
import { Result } from 'pg';


const createVehicles = async(payload:Record<string,unknown>) => {
    const {vehicle_name,type,registration_number,daily_rent_price,availability_status} = payload
    console.log(payload);
    const result = await pool.query(
          `INSERT INTO vehicles(vehicle_name,type,registration_number,daily_rent_price,availability_status) VALUES($1,$2,$3,$4,$5) RETURNING *`,
          [vehicle_name,type,registration_number,daily_rent_price,availability_status]
        )
        console.log(result);
        return result
        console.log(result);
}

const GetAllVehicles = async () => {
  const resut = await pool.query(`SELECT * FROM vehicles`)
  return resut
}

const GetVehiclesSingleId =async (id:string) => {
  const Result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`,[id])
  return Result
}

const PutVehiclesOnlyAdminUpdateData = async(vehicle_name:string, registration_number:string,id:string) => {
  const result = await pool.query(`UPDATE vehicles SET vehicle_name=$1,registration_number=$2 WHERE id=$3 RETURNING *`,[vehicle_name,registration_number,id])
  return result
  console.log(result);
}

const DeleteSingleVehicles = async (id:string) => {
  const result = await pool.query(`DELETE FROM vehicles WHERE id=$1`,[id])
  return result
  
}





export const  vehiclesService={
createVehicles,
GetAllVehicles,
GetVehiclesSingleId,
PutVehiclesOnlyAdminUpdateData,
DeleteSingleVehicles,
}

