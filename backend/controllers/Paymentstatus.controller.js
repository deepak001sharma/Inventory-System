import Payment from "../models/Paymentstatus.js";



// ADD PAYMENT
export const addPayment = async (req, res) => {
  try {

    const payment = await Payment.create(req.body);

    res.status(201).json({
      success: true,
      payment,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};




// GET PAYMENTS
export const getPayments = async (req, res) => {
  try {

    const payments = await Payment.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      payments,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};




// DELETE PAYMENT
export const deletePayment = async (req, res) => {
  try {

    await Payment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Payment deleted",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};