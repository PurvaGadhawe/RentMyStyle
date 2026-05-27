package com.rentmystyle.demo.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "order_items")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /* ===== RELATIONS ===== */

    @ManyToOne
    @JoinColumn(name = "order_id", nullable = false)
    @JsonIgnore   // ✅ IMPORTANT: prevents infinite JSON loop
    private Order order;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    /* ===== PRICING ===== */

    @Column(nullable = false)
    private Integer days;   // ✅ RENTAL DAYS

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerDay;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalPrice;

    /* ===== AUTO CALCULATION ===== */
    @PrePersist
    @PreUpdate
    public void calculateTotalPrice() {
        if (days != null && pricePerDay != null) {
            this.totalPrice = pricePerDay.multiply(BigDecimal.valueOf(days));
        }
    }

    /* ===== GETTERS & SETTERS ===== */

    public Long getId() { return id; }

    public Order getOrder() { return order; }
    public void setOrder(Order order) { this.order = order; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }

    public Integer getDays() { return days; }
    public void setDays(Integer days) { this.days = days; }

    public BigDecimal getPricePerDay() { return pricePerDay; }
    public void setPricePerDay(BigDecimal pricePerDay) { this.pricePerDay = pricePerDay; }

    public BigDecimal getTotalPrice() { return totalPrice; }
}
