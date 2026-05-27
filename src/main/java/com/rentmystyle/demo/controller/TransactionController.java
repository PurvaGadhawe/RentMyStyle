package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.dto.TransactionRequest;
import com.rentmystyle.demo.entity.Transaction;
import com.rentmystyle.demo.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:3000") // Allow frontend access
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping("/pay")
    public ResponseEntity<Transaction> payNow(@RequestBody TransactionRequest request) {
        Transaction transaction = transactionService.createTransaction(request);
        return ResponseEntity.ok(transaction); // Returns transaction with razorpayOrderId
    }

    @PostMapping("/verify")
    public ResponseEntity<Transaction> verifyPayment(@RequestBody Map<String, Object> data) {
        Long transactionId = Long.valueOf(data.get("transactionId").toString());
        String paymentId = data.get("razorpayPaymentId").toString();
        String signature = data.get("razorpaySignature").toString();

        Transaction transaction = transactionService.updateTransaction(transactionId, paymentId, signature);
        return ResponseEntity.ok(transaction);
    }
}
