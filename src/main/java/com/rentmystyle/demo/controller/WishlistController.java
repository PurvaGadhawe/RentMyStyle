package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.entity.Wishlist;
import com.rentmystyle.demo.service.WishlistService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = "*")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @PostMapping("/toggle")
    public void toggleWishlist(@RequestParam Long userId, @RequestParam Long productId) {
        wishlistService.toggleWishlist(userId, productId);
    }

    @GetMapping("/{userId}")
    public List<Wishlist> getWishlist(@PathVariable Long userId) {
        return wishlistService.getWishlistByUser(userId);
    }
}
