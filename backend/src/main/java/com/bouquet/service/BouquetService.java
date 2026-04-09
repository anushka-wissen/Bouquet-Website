package com.bouquet.service;

import com.bouquet.entity.Bouquet;
import com.bouquet.repository.BouquetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * BouquetService — contains the business logic for bouquets.
 * 
 * The Service layer sits between the Controller (web) and Repository (database).
 * This is where we put rules and logic — not in the controller or repository.
 * 
 * @RequiredArgsConstructor (Lombok) generates a constructor that injects all
 * final fields — this is how Spring's Dependency Injection works.
 */
@Service
@RequiredArgsConstructor
public class BouquetService {

    // Spring automatically injects (provides) the BouquetRepository
    private final BouquetRepository bouquetRepository;

    /**
     * Get all available bouquets (for the public product listing page)
     */
    public List<Bouquet> getAllAvailableBouquets() {
        return bouquetRepository.findByAvailableTrue();
    }

    /**
     * Get ALL bouquets including unavailable ones (for admin view)
     */
    public List<Bouquet> getAllBouquets() {
        return bouquetRepository.findAll();
    }

    /**
     * Find a single bouquet by its ID
     * Returns Optional — could be empty if ID doesn't exist
     */
    public Optional<Bouquet> getBouquetById(Long id) {
        return bouquetRepository.findById(id);
    }

    /**
     * Save a new bouquet to the database (admin only)
     */
    public Bouquet createBouquet(Bouquet bouquet) {
        // Make sure new bouquets are available by default
        if (bouquet.getAvailable() == null) {
            bouquet.setAvailable(true);
        }
        return bouquetRepository.save(bouquet);
    }

    /**
     * Update an existing bouquet (admin only)
     */
    public Bouquet updateBouquet(Long id, Bouquet updatedBouquet) {
        // First check it exists
        Bouquet existing = bouquetRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Bouquet not found with ID: " + id));

        // Update fields
        existing.setName(updatedBouquet.getName());
        existing.setDescription(updatedBouquet.getDescription());
        existing.setPrice(updatedBouquet.getPrice());
        existing.setImageUrl(updatedBouquet.getImageUrl());
        existing.setAvailable(updatedBouquet.getAvailable());

        return bouquetRepository.save(existing);
    }

    /**
     * Delete a bouquet by ID (admin only)
     */
    public void deleteBouquet(Long id) {
        bouquetRepository.deleteById(id);
    }
}
