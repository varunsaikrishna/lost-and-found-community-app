package com.varun.lostandfound.config;

import com.varun.lostandfound.model.*;
import com.varun.lostandfound.repository.ItemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    public CommandLineRunner loadData(ItemRepository repo) {
        return args -> {

            if (repo.count() == 0) {
                Item item1 = new Item();
                item1.setTitle("Lost Wallet");
                item1.setDescription("Black leather wallet lost near cafeteria.");
                item1.setType(ItemType.LOST);
                item1.setStatus(ItemStatus.OPEN);
                item1.setCommunity(Community.COMMUNITY_A);
                item1.setCategory("PERSONAL");
                item1.setLocation("Cafeteria");
                item1.setContactEmail("test@example.com");
                item1.setContactPhone("1234567890");
                repo.save(item1);

                Item item2 = new Item();
                item2.setTitle("Found Keys");
                item2.setDescription("Set of car keys found near parking lot.");
                item2.setType(ItemType.FOUND);
                item2.setStatus(ItemStatus.OPEN);
                item2.setCommunity(Community.COMMUNITY_B);
                item2.setCategory("ACCESSORIES");
                item2.setLocation("Parking Lot");
                item2.setContactEmail("finder@example.com");
                item2.setContactPhone("9876543210");
                repo.save(item2);

                System.out.println("Sample items added ✔");
            }
        };
    }
}
