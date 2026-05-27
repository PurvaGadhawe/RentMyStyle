package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.entity.Product;
import com.rentmystyle.demo.entity.ProductImage;
import com.rentmystyle.demo.repository.ProductRepository;
import com.rentmystyle.demo.service.ProductImageService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/product-images")
@CrossOrigin(origins = "*")
public class ProductImageController {

    private final ProductImageService service;
    private final ProductRepository productRepository;

    public ProductImageController(ProductImageService service,
                                  ProductRepository productRepository) {
        this.service = service;
        this.productRepository = productRepository;
    }

    @PostMapping("/add/{productId}")
    public ProductImage add(@PathVariable Long productId,
                            @RequestBody ProductImage image) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        image.setProduct(product);
        return service.save(image);
    }
}
