package com.bouquet.repository;

import com.bouquet.entity.Bouquet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * BouquetRepository — handles all database operations for Bouquet.
 * 
 * By extending JpaRepository, Spring automatically gives us:
 * - findAll(): get all bouquets
 * - findById(id): get one bouquet by ID
 * - save(bouquet): insert or update a bouquet
 * - deleteById(id): delete a bouquet
 * 
 * We don't need to write SQL — JPA handles it!
 */
@Repository
public interface BouquetRepository extends JpaRepository<Bouquet, Long> {

    // Custom method: find only bouquets where available = true
    // Spring generates the SQL automatically from the method name!
    List<Bouquet> findByAvailableTrue();
}
