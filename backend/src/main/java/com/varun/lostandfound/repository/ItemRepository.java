package com.varun.lostandfound.repository;

import com.varun.lostandfound.model.Item;
import com.varun.lostandfound.model.ItemType;
import com.varun.lostandfound.model.Community;
import com.varun.lostandfound.model.ItemStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {

    // Existing filter query
    List<Item> findByTypeAndCommunityAndStatus(ItemType type, Community community, ItemStatus status);

    // Text search on multiple fields
    List<Item> findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrLocationContainingIgnoreCase(
            String title,
            String description,
            String category,
            String location
    );
}
