import express from "express";

import {
  addPayment,
  getPayments,
  deletePayment,
} from "../controllers/Paymentstatus.controller.js";

const router = express.Router();



// ROUTES
router.post("/add", addPayment);

router.get("/", getPayments);

router.delete("/:id", deletePayment);



export default router;