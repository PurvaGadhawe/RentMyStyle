package com.rentmystyle.demo.service;

import com.rentmystyle.demo.entity.Category;
import com.rentmystyle.demo.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository repository;

    public CategoryService(CategoryRepository repository) {
        this.repository = repository;
    }

    public Category save(Category category) {
        return repository.save(category);
    }

    public List<Category> getAll() {
        return repository.findAll();
    }

    public List<Category> getByGender(String gender) {
        return repository.findByGender(gender);
    }
}
