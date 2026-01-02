import { Request, Response } from "express";
import { bookingService } from "./booking.service";



const bookingPosCreate =  async (req: Request, res: Response) => {
//   

  try {
    const result = await bookingService.createBooking(req.body)
    console.log(result);
    res.status(201).json({
      success: true,
      message: "Booking created successfully",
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


 
const bookingGetAllData = async (req: Request, res: Response) => {
  try {
   
    const role = (req as any).user.role;      
    const userId = (req as any).user.id;    

    const result = await bookingService.GetAllBookingAdminOrUserBase(role,userId);

    if (role === "admin") {
      return res.status(200).json({
        success: true,
        message: "Bookings retrieved successfully",
        data: result,
      });
    } else {
      return res.status(200).json({
        success: true,
        message: "Your bookings retrieved successfully",
        data: result,
      });
    }
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


 
const updateBooking = async (req: Request, res: Response) => {
  console.log("req.params:", req.params);

  try {
    const role = (req as any).user.role;
    const userId = (req as any).user.id;

    const bookingIdParam = req.params.id;
    if (!bookingIdParam) {
      return res.status(400).json({
        success: false,
        message: "bookingId parameter is missing in URL",
      });
    }

    const bookingId = Number(bookingIdParam);
    if (isNaN(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid bookingId parameter",
      });
    }

    const { status } = req.body;
    const booking = await bookingService.UpdateBookingStatus(role, userId, bookingId, status);

    if (status === "cancelled") {
      return res.status(200).json({
        success: true,
        message: "Booking cancelled successfully",
        data: booking,
      });
    }

    if (status === "returned") {
      return res.status(200).json({
        success: true,
        message: "Booking marked as returned. Vehicle is now available",
        data: {
          ...booking,
          vehicle: { availability_status: "available" },
        },
      });
    }

    return res.status(400).json({
      success: false,
      message: "Invalid status update",
    });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


export const bookingControl = {
    bookingPosCreate,
    bookingGetAllData,
    updateBooking
}
