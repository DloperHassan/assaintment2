 



import { pool } from "../../../config/DB";

const createBooking = async (payload: Record<string, unknown>) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  console.log(payload);

  const result = await pool.query(
    `
    WITH inserted AS (
      INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    )
    SELECT 
      inserted.id,
      inserted.customer_id,
      inserted.vehicle_id,
      inserted.rent_start_date,
      inserted.rent_end_date,
      inserted.total_price,
      inserted.status,
      json_build_object(
        'vehicle_name', v.vehicle_name,
        'daily_rent_price', v.daily_rent_price
      ) AS vehicle
    FROM inserted
    JOIN vehicles v ON v.id = inserted.vehicle_id;
    `,
    [customer_id, vehicle_id, rent_start_date, rent_end_date]
  );
  if (result.rows.length === 0) { throw new Error("No booking created or vehicle not found"); }  

  console.log(result.rows[0]);
  return result;
};


 
 

const GetAllBookingAdminOrUserBase = async (role: string, userId: number) => {
  console.log("Decoded Role:", role);
  console.log("Decoded UserId:", userId);

  if (role === "admin") {
    const result = await pool.query(`
      SELECT 
        b.id,
        b.customer_id,
        b.vehicle_id,
        b.rent_start_date,
        b.rent_end_date,
        b.total_price,
        b.status,
        json_build_object(
          'name', u.name,
          'email', u.email
        ) AS customer,
        json_build_object(
          'vehicle_name', v.vehicle_name,
          'registration_number', v.registration_number
        ) AS vehicle
      FROM bookings b
      JOIN users u ON b.customer_id = u.id   -- যদি আপনার টেবিলের নাম users হয়
      JOIN vehicles v ON b.vehicle_id = v.id
      ORDER BY b.id DESC
    `);
    return result;
  } else {
    const result = await pool.query(`
      SELECT 
        b.id,
        b.vehicle_id,
        b.rent_start_date,
        b.rent_end_date,
        b.total_price,
        b.status,
        json_build_object(
          'vehicle_name', v.vehicle_name,
          'registration_number', v.registration_number,
          'type', v.type
        ) AS vehicle
      FROM bookings b
      JOIN vehicles v ON b.vehicle_id = v.id
      WHERE b.customer_id = $1
      ORDER BY b.id DESC
    `, [userId]);
    return result;
  }
};

 

const UpdateBookingStatus = async (role: string, userId: number, bookingId: number, status: string) => {
  if (role === "customer" && status === "cancelled") {
 
    const result = await pool.query(
      `UPDATE bookings 
       SET status = $1 
       WHERE id = $2 AND customer_id = $3 
       RETURNING *`,
      [status, bookingId, userId]
    );
    return result;
  }

  if (role === "admin" && status === "returned") {
 
    const bookingResult = await pool.query(
      `UPDATE bookings 
       SET status = $1 
       WHERE id = $2 
       RETURNING *`,
      [status, bookingId]
    );

    const booking = bookingResult.rows[0];

   
    await pool.query(
      `UPDATE vehicles 
       SET availability_status = 'available' 
       WHERE id = $1`,
      [booking.vehicle_id]
    );

    return booking;
  }

  throw new Error("Unauthorized action or invalid status");
};

 


export const bookingService = {
  createBooking,
  GetAllBookingAdminOrUserBase,
  UpdateBookingStatus
};
