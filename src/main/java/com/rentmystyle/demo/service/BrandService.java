package com.rentmystyle.demo.service;

import com.rentmystyle.demo.entity.Brand;
import com.rentmystyle.demo.repository.BrandRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BrandService {

    private final BrandRepository repository;

    public BrandService(BrandRepository repository) {
        this.repository = repository;
    }

    public Brand save(Brand brand) {
        return repository.save(brand);
    }

    public List<Brand> getAll() {
        return repository.findAll();
    }

    public Brand getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Brand not found"));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
