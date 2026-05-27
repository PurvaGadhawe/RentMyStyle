package com.rentmystyle.demo.repository;

import com.rentmystyle.demo.entity.Cart;
import com.rentmystyle.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CartRepository extends JpaRepository<Cart, Long> {

    List<Cart> findByUser(User user);
}
