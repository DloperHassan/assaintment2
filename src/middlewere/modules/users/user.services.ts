import { pool } from "../../../config/DB";
import initDB from '../../../config/DB';
import bcrypt from "bcryptjs";
import { Result } from 'pg';


const createUsers = async (payload:Record<string,unknown>) => {
       const {name, email, password, phone, role} = payload
       const hasspass = await bcrypt.hash(password as string , 10) 
       console.log("hassapasword",hasspass);
      const result = await pool.query(
       `INSERT INTO users(name, email, password, phone, role) VALUES($1,$2,$3,$4,$5) RETURNING *`,
       [name, email, hasspass, phone, role]
     );
     return result
}
const GetAllUsers = async() => {
  const result = await pool.query(`SELECT * FROM users`)
  return result
}

const updatgeOwnAndAdmin =async (name:string,email:string,id:string) => {
    const result = await pool.query(`UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *`, [name,email,id])
  return result
}

const deleteUsers =async (id:string) => {
  const result = await pool.query(`DELETE FROM users WHERE id =$1`,[id])
  return result
}









export const userService ={
    createUsers,
    GetAllUsers,
    updatgeOwnAndAdmin,
    deleteUsers,

}