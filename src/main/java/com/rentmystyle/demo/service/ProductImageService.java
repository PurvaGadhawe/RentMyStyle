package com.rentmystyle.demo.service;

import com.rentmystyle.demo.entity.ProductImage;
import com.rentmystyle.demo.repository.ProductImageRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductImageService {

    private final ProductImageRepository repository;

    public ProductImageService(ProductImageRepository repository) {
        this.repository = repository;
    }

    public ProductImage save(ProductImage image) {
        return repository.save(image);
    }

    public List<ProductImage> getByProduct(Long productId) {
        return repository.findByProductId(productId);
    }
}
