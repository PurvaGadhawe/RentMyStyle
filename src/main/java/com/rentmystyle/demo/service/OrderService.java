package com.rentmystyle.demo.service;

import com.rentmystyle.demo.entity.Order;
import com.rentmystyle.demo.entity.OrderStatus;
import com.rentmystyle.demo.entity.Product;
import com.rentmystyle.demo.entity.User;
import com.rentmystyle.demo.repository.OrderRepository;
import com.rentmystyle.demo.repository.ProductRepository;
import com.rentmystyle.demo.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public OrderService(OrderRepository orderRepository,
                        UserRepository userRepository,
                        ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    public Order createOrder(Long userId, Long productId, int quantity) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Order order = new Order();
        order.setUser(user);
        order.setProduct(product);
        order.setStatus(OrderStatus.CREATED);

        // ✅ Calculate totalAmount = pricePerDay * quantity using BigDecimal
        BigDecimal totalAmount = product.getPricePerDay().multiply(BigDecimal.valueOf(quantity));
        order.setTotalAmount(totalAmount);

        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUser_UserId(userId);
    }

    public void deleteOrder(Long orderId) {
        orderRepository.deleteById(orderId);
    }
}
