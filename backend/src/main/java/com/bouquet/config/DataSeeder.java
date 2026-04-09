package com.bouquet.config;

import com.bouquet.entity.Bouquet;
import com.bouquet.repository.BouquetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * DataSeeder — automatically populates the database with sample bouquets.
 * 
 * CommandLineRunner runs this code ONCE when the application starts.
 * We check if data already exists before adding, so it only seeds once.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final BouquetRepository bouquetRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only seed data if the bouquets table is empty
        if (bouquetRepository.count() == 0) {
            System.out.println("🌸 Seeding sample bouquet data...");

            bouquetRepository.save(createBouquet(
                "Rose Garden Bouquet",
                "A stunning arrangement of hand-crocheted roses in blush pink and red. " +
                "Each petal is carefully crafted to mimic the softness of real roses. " +
                "Perfect for anniversaries and special occasions. Comes with a satin ribbon.",
                new BigDecimal("29.99"),
                "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop"
            ));

            bouquetRepository.save(createBouquet(
                "Sunflower Dreams",
                "Bright and cheerful crochet sunflowers that never wilt! This vibrant bouquet " +
                "features 6 large sunflowers with detailed yellow petals and a dark brown center. " +
                "Guaranteed to bring sunshine into any room. Great as a gift or home decoration.",
                new BigDecimal("24.99"),
                "https://images.unsplash.com/photo-1490750967868-88df5691cc3f?w=600&q=80&fit=crop"
            ));

            bouquetRepository.save(createBouquet(
                "Lavender Whisper",
                "Delicate crochet lavender stems bundled in a romantic arrangement. " +
                "Made with soft purple and lilac yarn, this bouquet brings a calming, " +
                "spa-like feel. Includes 12 lavender stems tied with a rustic jute bow. " +
                "A beautifully unique gift for any occasion.",
                new BigDecimal("34.99"),
                "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80&fit=crop"
            ));

            bouquetRepository.save(createBouquet(
                "Daisy Chain Delight",
                "Sweet and simple, this daisy bouquet captures the joy of a summer meadow. " +
                "White petals with sunny yellow centers, arranged in a cheerful cluster of 10 daisies. " +
                "Lightweight and perfect for gifting to someone who loves nature. " +
                "Finished with a pastel green ribbon.",
                new BigDecimal("19.99"),
                "https://images.unsplash.com/photo-1562619371-b67725b6fde2?w=600&q=80&fit=crop"
            ));

            bouquetRepository.save(createBouquet(
                "Wildflower Paradise",
                "A gorgeous mixed bouquet inspired by wildflower fields. Features a variety " +
                "of crochet flowers in coral, peach, cream, and sage green. Every bouquet is " +
                "one-of-a-kind with a slightly different flower mix. Our most popular and " +
                "most colourful arrangement — a wonderful statement piece for any home.",
                new BigDecimal("44.99"),
                "https://images.unsplash.com/photo-1487530811015-780d81fb5a80?w=600&q=80&fit=crop"
            ));

            System.out.println("✅ Successfully seeded 5 bouquets into the database!");
        } else {
            System.out.println("ℹ️  Database already has data — skipping seed.");
        }
    }

    /**
     * Helper method to build a Bouquet object.
     */
    private Bouquet createBouquet(String name, String description, BigDecimal price, String imageUrl) {
        Bouquet bouquet = new Bouquet();
        bouquet.setName(name);
        bouquet.setDescription(description);
        bouquet.setPrice(price);
        bouquet.setImageUrl(imageUrl);
        bouquet.setAvailable(true);
        return bouquet;
    }
}
