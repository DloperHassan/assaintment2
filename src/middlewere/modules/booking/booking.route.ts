import express from 'express';
import logers from '../../logger';
import privetAuth from '../../auth';
import { bookingControl } from './booking.controls';




const route = express.Router()

route.post("/v1/bookings",logers,privetAuth("admin"),bookingControl.bookingPosCreate)
route.get("/v1/bookings",logers,privetAuth("admin","user"),bookingControl.bookingGetAllData)
route.put("/v1/bookings/:id",logers,privetAuth("admin"),bookingControl.updateBooking)


export const bookingRoutes = route