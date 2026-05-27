package com.rentmystyle.demo.repository;

import com.rentmystyle.demo.entity.Product;
import com.rentmystyle.demo.entity.User;
import com.rentmystyle.demo.entity.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {
    List<Wishlist> findByUser_UserId(Long userId);
    Optional<Wishlist> findByUserAndProduct(User user, Product product);
}
