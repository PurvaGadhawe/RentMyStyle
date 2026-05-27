package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.dto.OrderItemRequest;
import com.rentmystyle.demo.entity.OrderItem;
import com.rentmystyle.demo.service.OrderItemService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/order-items")
@CrossOrigin(origins = "*")
public class OrderItemController {

    private final OrderItemService service;

    public OrderItemController(OrderItemService service) {
        this.service = service;
    }

    @PostMapping("/add")
    public OrderItem addItem(@RequestBody OrderItemRequest request) {
        return service.addOrderItem(
                request.getOrderId(),
                request.getProductId(),
                request.getDays()
        );
    }
}
