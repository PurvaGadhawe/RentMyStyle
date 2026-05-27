package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.entity.Brand;
import com.rentmystyle.demo.service.BrandService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/brands")
@CrossOrigin(origins = "*")
public class BrandController {

    private final BrandService service;

    public BrandController(BrandService service) {
        this.service = service;
    }

    @PostMapping("/add")
    public Brand addBrand(@RequestBody Brand brand) {
        return service.save(brand);
    }

    @GetMapping("/all")
    public List<Brand> getAllBrands() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Brand getBrand(@PathVariable Long id) {
        return service.getById(id);
    }

    @DeleteMapping("/delete/{id}")
    public void deleteBrand(@PathVariable Long id) {
        service.delete(id);
    }
}
