package com.rentmystyle.demo.repository;

import com.rentmystyle.demo.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // ✅ Get all payments of a user
    List<Payment> findByOrder_User_UserId(Long userId);

    // ✅ Needed for Razorpay verification
    Payment findByRazorpayOrderId(String razorpayOrderId);
}
