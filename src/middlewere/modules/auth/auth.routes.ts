import { Router } from "express";
import { authControls } from "./auth.control";

const route =Router()

// https://localhost:3000/api/v1/auth/signin
route.post("/signin",authControls.loginUsers)





export const authRouth = route