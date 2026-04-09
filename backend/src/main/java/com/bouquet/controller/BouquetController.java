package com.bouquet.controller;

import com.bouquet.entity.Bouquet;
import com.bouquet.service.BouquetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * BouquetController — handles HTTP requests related to bouquets.
 * 
 * @RestController = @Controller + @ResponseBody (returns JSON automatically)
 * @RequestMapping("/api/bouquets") sets the base URL for all endpoints
 * @CrossOrigin: allow requests from our Angular frontend on port 4200
 */
@RestController
@RequestMapping("/api/bouquets")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class BouquetController {

    private final BouquetService bouquetService;

    /**
     * GET /api/bouquets
     * Returns all available bouquets — used on the Products page
     */
    @GetMapping
    public ResponseEntity<List<Bouquet>> getAllBouquets() {
        List<Bouquet> bouquets = bouquetService.getAllAvailableBouquets();
        return ResponseEntity.ok(bouquets);
    }

    /**
     * GET /api/bouquets/all
     * Returns ALL bouquets including unavailable ones — ADMIN ONLY
     */
    @GetMapping("/all")
    public ResponseEntity<List<Bouquet>> getAllBouquetsAdmin() {
        List<Bouquet> bouquets = bouquetService.getAllBouquets();
        return ResponseEntity.ok(bouquets);
    }

    /**
     * GET /api/bouquets/{id}
     * Returns one bouquet by ID — used on the Product Detail page
     */
    @GetMapping("/{id}")
    public ResponseEntity<Bouquet> getBouquetById(@PathVariable Long id) {
        return bouquetService.getBouquetById(id)
            // If found, return it with 200 OK
            .map(bouquet -> ResponseEntity.ok(bouquet))
            // If not found, return 404 Not Found
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * POST /api/bouquets
     * Creates a new bouquet — ADMIN ONLY (protected by Spring Security)
     */
    @PostMapping
    public ResponseEntity<Bouquet> createBouquet(@RequestBody Bouquet bouquet) {
        Bouquet created = bouquetService.createBouquet(bouquet);
        // Return 201 Created with the saved bouquet
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /**
     * PUT /api/bouquets/{id}
     * Updates an existing bouquet — ADMIN ONLY
     */
    @PutMapping("/{id}")
    public ResponseEntity<Bouquet> updateBouquet(
            @PathVariable Long id,
            @RequestBody Bouquet bouquet) {
        Bouquet updated = bouquetService.updateBouquet(id, bouquet);
        return ResponseEntity.ok(updated);
    }

    /**
     * DELETE /api/bouquets/{id}
     * Deletes a bouquet — ADMIN ONLY
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBouquet(@PathVariable Long id) {
        bouquetService.deleteBouquet(id);
        // 204 No Content = success, but no body to return
        return ResponseEntity.noContent().build();
    }
}
