import Razorpay from "razorpay";
import crypto from "crypto";

// @desc    Create a Razorpay order
// @route   POST /api/payments/create-order
// @access  Public
export const createRazorpayOrder = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount) {
      res.status(400);
      throw new Error("Amount is required");
    }

    const razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      // Razorpay expects amount in the smallest subunit (e.g., paise for INR, cents for USD)
      amount: Math.round(amount * 100), 
      currency: "INR", // Changed to INR to prevent 'International payments not supported' errors
      receipt: `receipt_order_${Date.now()}`,
    };

    const order = await razorpayInstance.orders.create(options);

    if (!order) {
      res.status(500);
      throw new Error("Failed to create Razorpay order");
    }

    res.status(200).json({
      id: order.id,
      currency: order.currency,
      amount: order.amount,
    });
  } catch (error) {
    if (error.statusCode === 401) {
      console.error("Razorpay Authentication Error: Check your API Keys.");
    } else {
      console.error("Razorpay Create Order Error:", error);
    }
    next(error);
  }
};

// @desc    Verify Razorpay payment signature
// @route   POST /api/payments/verify
// @access  Public
export const verifyRazorpayPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      res.status(400);
      throw new Error("Missing payment verification details");
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Payment is verified
      res.status(200).json({
        success: true,
        message: "Payment verified successfully",
        paymentId: razorpay_payment_id
      });
    } else {
      res.status(400);
      throw new Error("Invalid payment signature");
    }
  } catch (error) {
    console.error("Razorpay Verification Error:", error);
    next(error);
  }
};
