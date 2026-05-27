package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.entity.Payment;
import com.rentmystyle.demo.service.PaymentService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin("*")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // ==============================
    // 1️⃣ Create Razorpay Order API
    // ==============================
    @PostMapping("/create-order")
    public String createOrder(@RequestParam Long orderId,
                              @RequestParam Double amount) {
        // Convert double to BigDecimal
        BigDecimal amt = BigDecimal.valueOf(amount);
        return paymentService.createRazorpayOrder(orderId, amt);
    }

    // ==============================
    // 2️⃣ Verify Payment API
    // ==============================
    @PostMapping("/verify")
    public String verifyPayment(@RequestParam String razorpayOrderId,
                                @RequestParam String razorpayPaymentId,
                                @RequestParam String razorpaySignature,
                                @RequestParam Long orderId,
                                @RequestParam Double amount) {

        boolean isValid = paymentService.verifyPayment(
                razorpayOrderId,
                razorpayPaymentId,
                razorpaySignature
        );

        if (isValid) {
            // Save payment in database
            Payment payment = paymentService.savePayment(
                    orderId,
                    BigDecimal.valueOf(amount),
                    "RAZORPAY"
            );

            return "✅ Payment Verified & Saved Successfully! Payment ID: " + payment.getId();
        }

        return "❌ Payment Verification Failed!";
    }
}
