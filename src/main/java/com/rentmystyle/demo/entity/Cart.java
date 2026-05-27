package com.rentmystyle.demo.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "cart")
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    private int quantity = 1;

    @Column(name = "subtotal", precision = 10, scale = 2)
    private BigDecimal subtotal;

    // ======= Getters & Setters =======
    public Long getId() { return id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { 
        this.product = product; 
        updateSubtotal(); // recalc subtotal
    }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { 
        this.quantity = quantity; 
        updateSubtotal(); // recalc subtotal
    }

    public BigDecimal getSubtotal() { return subtotal; }

    // ======= Utility Method =======
    public void updateSubtotal() {
        if (product != null && product.getPricePerDay() != null) {
            this.subtotal = product.getPricePerDay().multiply(BigDecimal.valueOf(quantity));
        } else {
            this.subtotal = BigDecimal.ZERO;
        }
    }
}
