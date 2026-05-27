package com.rentmystyle.demo.service;

import com.rentmystyle.demo.entity.Product;
import com.rentmystyle.demo.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Product addProduct(Product product) {
        // Ensure default values are set for BigDecimal fields if needed
        if (product.getPricePerDay() == null) {
            product.setPricePerDay(java.math.BigDecimal.ZERO);
        }
        return productRepository.save(product);
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> getAvailableProducts() {
        // Status values in DB are stored as uppercase ("AVAILABLE"), make sure query matches
        return productRepository.findByStatus("AVAILABLE");
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public List<Product> searchProducts(String keyword) {
        return productRepository.findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(keyword, keyword);
    }
}
