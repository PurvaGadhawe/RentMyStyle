package com.rentmystyle.demo.controller;

import com.rentmystyle.demo.entity.Product;
import com.rentmystyle.demo.entity.User;
import com.rentmystyle.demo.repository.UserRepository;
import com.rentmystyle.demo.service.ProductService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService productService;
    private final UserRepository userRepository;
    private final com.rentmystyle.demo.service.ProductImageService productImageService;

    public ProductController(ProductService productService,
            UserRepository userRepository,
            com.rentmystyle.demo.service.ProductImageService productImageService) {
        this.productService = productService;
        this.userRepository = userRepository;
        this.productImageService = productImageService;
    }

    // ADD PRODUCT (OWNER) - Multipart
    @PostMapping("/add/{ownerId}")
    public Product addProduct(@PathVariable Long ownerId,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("pricePerDay") java.math.BigDecimal pricePerDay,
            @RequestParam(value = "size", required = false) String size,
            @RequestParam(value = "conditionStatus", required = false) String conditionStatus,
            @RequestParam(value = "imageFile", required = false) org.springframework.web.multipart.MultipartFile imageFile) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        Product product = new Product();
        product.setTitle(title);
        product.setDescription(description);
        product.setPricePerDay(pricePerDay);
        product.setSize(size);
        product.setConditionStatus(conditionStatus);
        product.setOwner(owner);
        product.setStatus("AVAILABLE");
        product.setStock(1);

        Product savedProduct = productService.addProduct(product);

        // Handle Image Upload
        if (imageFile != null && !imageFile.isEmpty()) {
            try {
                String uploadDir = System.getProperty("user.dir") + "/uploads";
                java.io.File dir = new java.io.File(uploadDir);
                if (!dir.exists())
                    dir.mkdirs();

                String filename = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();
                java.nio.file.Path filePath = java.nio.file.Paths.get(uploadDir, filename);
                java.nio.file.Files.write(filePath, imageFile.getBytes());

                // Save Image Entity
                com.rentmystyle.demo.entity.ProductImage image = new com.rentmystyle.demo.entity.ProductImage();
                image.setImageUrl("/uploads/" + filename); // Simple relative path for now
                image.setProduct(savedProduct);
                productImageService.save(image);

            } catch (java.io.IOException e) {
                e.printStackTrace(); // In prod, use logger
            }
        }

        return savedProduct;
    }

    // GET ALL PRODUCTS
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // GET AVAILABLE PRODUCTS
    @GetMapping("/available")
    public List<Product> getAvailableProducts() {
        return productService.getAvailableProducts();
    }

    // SEARCH PRODUCTS
    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String category) {
        return productService.searchProducts(category);
    }

    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }
}
