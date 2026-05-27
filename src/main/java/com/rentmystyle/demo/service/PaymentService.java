package com.rentmystyle.demo.service;

import com.rentmystyle.demo.entity.Order;
import com.rentmystyle.demo.entity.OrderStatus;
import com.rentmystyle.demo.entity.Payment;
import com.rentmystyle.demo.repository.OrderRepository;
import com.rentmystyle.demo.repository.PaymentRepository;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
// import com.razorpay.Order as RazorpayOrder;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final String keyId;
    private final String keySecret;

    // Constructor injection for Razorpay keys from application.properties
    public PaymentService(
            PaymentRepository paymentRepository,
            OrderRepository orderRepository,
            @Value("${razorpay.key-id}") String keyId,
            @Value("${razorpay.key-secret}") String keySecret
    ) {
        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
        this.keyId = keyId;
        this.keySecret = keySecret;
    }

    // ==============================
    // CREATE RAZORPAY ORDER
    // ==============================
    public String createRazorpayOrder(Long orderId, BigDecimal amount) {
        try {
            RazorpayClient client = new RazorpayClient(keyId, keySecret);

            JSONObject options = new JSONObject();
            options.put("amount", amount.multiply(new BigDecimal(100))); // amount in paise
            options.put("currency", "INR");
            options.put("receipt", "order_rcpt_" + orderId);

            // Correct usage for Razorpay SDK
            com.razorpay.Order razorpayOrder = client.orders.create(options);
            // Order razorpayOrder = client.orders.create(options);

            return razorpayOrder.toString();
        } catch (Exception e) {
            throw new RuntimeException("Error creating Razorpay order: " + e.getMessage());
        }
    }

    // ==============================
    // VERIFY PAYMENT
    // ==============================
    public boolean verifyPayment(String razorpayOrderId,
                                 String razorpayPaymentId,
                                 String razorpaySignature) {
        try {
            JSONObject options = new JSONObject();
            options.put("razorpay_order_id", razorpayOrderId);
            options.put("razorpay_payment_id", razorpayPaymentId);
            options.put("razorpay_signature", razorpaySignature);

            return Utils.verifyPaymentSignature(options, keySecret);
        } catch (Exception e) {
            return false;
        }
    }

    // ==============================
    // SAVE PAYMENT IN DATABASE
    // ==============================
    public Payment savePayment(Long orderId, BigDecimal amount, String paymentMethod) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setAmount(amount);
        payment.setPaymentMethod(paymentMethod);
        payment.setStatus("SUCCESS");
        payment.setPaymentTime(LocalDateTime.now());

        Payment savedPayment = paymentRepository.save(payment);

        // Update order status
        order.setStatus(OrderStatus.PAID);
        orderRepository.save(order);

        return savedPayment;
    }

    // ==============================
    // GET ALL PAYMENTS
    // ==============================
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    // ==============================
    // GET PAYMENTS BY USER
    // ==============================
    public List<Payment> getPaymentsByUser(Long userId) {
        return paymentRepository.findByOrder_User_UserId(userId);
    }
}
