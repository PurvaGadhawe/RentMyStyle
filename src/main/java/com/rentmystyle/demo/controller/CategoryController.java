package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.entity.Category;
import com.rentmystyle.demo.service.CategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "*")
public class CategoryController {

    private final CategoryService service;

    public CategoryController(CategoryService service) {
        this.service = service;
    }

    @PostMapping
    public Category create(@RequestBody Category category) {
        return service.save(category);
    }

    @GetMapping
    public List<Category> getAll() {
        return service.getAll();
    }

    @GetMapping("/gender/{gender}")
    public List<Category> getByGender(@PathVariable String gender) {
        return service.getByGender(gender.toUpperCase());
    }
}
