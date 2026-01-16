package com.varun.lostandfound.service;

import com.varun.lostandfound.model.Item;
import com.varun.lostandfound.model.ItemStatus;
import com.varun.lostandfound.model.ItemType;
import com.varun.lostandfound.model.Community;
import com.varun.lostandfound.repository.ItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    // CREATE item
    public Item createItem(Item item) {
        if (item.getStatus() == null) {
            item.setStatus(ItemStatus.OPEN);
        }
        return itemRepository.save(item);
    }

    // GET all items
    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    // GET by filters (type + community + status)
    public List<Item> getByTypeCommunityAndStatus(ItemType type, Community community, ItemStatus status) {
        return itemRepository.findByTypeAndCommunityAndStatus(type, community, status);
    }

    // GET single item by id
    public Item getItemById(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found with id " + id));
    }

    // UPDATE status
    public Item updateStatus(Long id, ItemStatus status) {
        Item item = getItemById(id);
        item.setStatus(status);
        return itemRepository.save(item);
    }

    // TEXT SEARCH (q on title/description/category/location)
    public List<Item> searchByText(String q) {
        if (q == null || q.isBlank()) {
            return getAllItems();
        }
        return itemRepository
                .findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrLocationContainingIgnoreCase(
                        q, q, q, q
                );
    }

    // --- Optional aliases (if something still calls these names) ---

    public Item create(Item item) {
        return createItem(item);
    }

    public List<Item> getAll() {
        return getAllItems();
    }

    public Item getById(Long id) {
        return getItemById(id);
    }
}
