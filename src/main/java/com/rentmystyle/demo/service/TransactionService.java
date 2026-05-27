package com.rentmystyle.demo.service;

import com.rentmystyle.demo.dto.TransactionRequest;
import com.rentmystyle.demo.entity.Transaction;
import com.rentmystyle.demo.repository.TransactionRepository;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Value("${razorpay.key-id}")
    private String keyId;

    @Value("${razorpay.key-secret}")
    private String keySecret;

    public Transaction createTransaction(TransactionRequest request) {
        try {
            RazorpayClient client = new RazorpayClient(keyId, keySecret);

            JSONObject options = new JSONObject();
            options.put("amount", (int) (request.getAmount() * 100)); // paise
            options.put("currency", "INR");
            options.put("receipt", "txn_" + System.currentTimeMillis());

            com.razorpay.Order order = client.orders.create(options);

            String productIds = request.getProductIds() != null
                    ? request.getProductIds().stream().map(String::valueOf).collect(Collectors.joining(","))
                    : "";

            Transaction transaction = new Transaction();
            transaction.setUserId(request.getUserId());
            transaction.setProductIds(productIds);
            transaction.setAmount(request.getAmount());
            transaction.setStatus("CREATED");
            transaction.setRazorpayOrderId(order.get("id"));
            transaction.setTimestamp(LocalDateTime.now());

            System.out.println("Creating Transaction for User: " + request.getUserId());
            Transaction saved = transactionRepository.save(transaction);
            System.out.println("Transaction Saved: " + saved.getId());
            return saved;

        } catch (Exception e) {
            throw new RuntimeException("Error creating Razorpay order", e);
        }
    }

    public Transaction updateTransaction(Long id, String paymentId, String signature) {
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        try {
            JSONObject options = new JSONObject();
            options.put("razorpay_order_id", transaction.getRazorpayOrderId());
            options.put("razorpay_payment_id", paymentId);
            options.put("razorpay_signature", signature);

            boolean isValid = Utils.verifyPaymentSignature(options, keySecret);

            if (isValid) {
                transaction.setStatus("SUCCESS");
                transaction.setRazorpayPaymentId(paymentId);
                transaction.setRazorpaySignature(signature);
                System.out.println("Verifying Transaction ID: " + id);
                Transaction saved = transactionRepository.save(transaction);
                System.out.println("Transaction Verified & Updated: " + saved.getId());
                return saved;
            } else {
                transaction.setStatus("FAILED");
                transactionRepository.save(transaction);
                throw new RuntimeException("Invalid Signature");
            }
        } catch (Exception e) {
            transaction.setStatus("FAILED");
            transactionRepository.save(transaction);
            throw new RuntimeException("Payment Verification Failed", e);
        }
    }
}
