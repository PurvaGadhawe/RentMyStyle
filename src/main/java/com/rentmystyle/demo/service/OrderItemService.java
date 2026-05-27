package com.rentmystyle.demo.service;

import com.rentmystyle.demo.entity.Order;
import com.rentmystyle.demo.entity.OrderItem;
import com.rentmystyle.demo.entity.Product;
import com.rentmystyle.demo.repository.OrderItemRepository;
import com.rentmystyle.demo.repository.OrderRepository;
import com.rentmystyle.demo.repository.ProductRepository;
import org.springframework.stereotype.Service;

@Service
public class OrderItemService {

    private final OrderItemRepository repository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderItemService(OrderItemRepository repository,
                            OrderRepository orderRepository,
                            ProductRepository productRepository) {
        this.repository = repository;
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    public OrderItem addOrderItem(Long orderId, Long productId, Integer days) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        OrderItem item = new OrderItem();
        item.setOrder(order);
        item.setProduct(product);
        item.setDays(days);
        item.setPricePerDay(product.getPricePerDay()); // 👈 from product

        return repository.save(item); // totalPrice auto-calculated
    }
}
