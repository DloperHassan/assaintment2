 
import { Pool } from "pg";
import config  from ".";
 
 import dotenv from 'dotenv';

export const pool = new Pool({
    connectionString: `${config.connection_srt}`
})
 
  const initDB = async () => {
  await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password VARCHAR(200) NOT NULL CHECK (LENGTH(password)>=6),
        phone VARCHAR(100),
        role VARCHAR(100) NOT NULL
        )
        `)

        await pool.query(`
          CREATE TABLE IF NOT EXISTS vehicles (
          id SERIAL PRIMARY KEY,
            vehicle_name VARCHAR(255) NOT NULL,
            type VARCHAR(50) NOT NULL,
            registration_number VARCHAR(50) NOT NULL UNIQUE,
            daily_rent_price NUMERIC(10,2) NOT NULL,
          availability_status VARCHAR(50) NOT NULL
)`)
await pool.query(`
  CREATE TABLE IF NOT EXISTS bookings(
    id SERIAL PRIMARY KEY, 
    customer_id INT NOT NULL REFERENCES Users(id),  
    vehicle_id INT NOT NULL REFERENCES Vehicles(id), 
    rent_start_date DATE NOT NULL,
    rent_end_date DATE NOT NULL CHECK (rent_end_date > rent_start_date),
    total_price NUMERIC(10,2) DEFAULT 250,
    status VARCHAR(20) DEFAULT 'active'
);

  `)

}

export default initDB