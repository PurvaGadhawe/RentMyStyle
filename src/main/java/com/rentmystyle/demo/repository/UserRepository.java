package com.rentmystyle.demo.repository;

import com.rentmystyle.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    // custom queries later if needed
    User findByEmail(String email);
}
