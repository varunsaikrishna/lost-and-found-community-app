package com.varun.lostandfound.controller;

import com.varun.lostandfound.model.Item;
import com.varun.lostandfound.model.ItemType;
import com.varun.lostandfound.model.Community;
import com.varun.lostandfound.model.ItemStatus;
import com.varun.lostandfound.service.ItemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "http://localhost:3000") // frontend dev server
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    // CREATE
    @PostMapping
    public Item createItem(@RequestBody Item item) {
        return itemService.createItem(item);
    }

    // LIST with optional filters + search
    @GetMapping
    public List<Item> getItems(
            @RequestParam(required = false) ItemType type,
            @RequestParam(required = false) Community community,
            @RequestParam(required = false) ItemStatus status,
            @RequestParam(required = false, name = "q") String q
    ) {
        // If text search query is present, use it
        if (q != null && !q.isBlank()) {
            return itemService.searchByText(q);
        }

        // If all filters present, use combined filter
        if (type != null && community != null && status != null) {
            return itemService.getByTypeCommunityAndStatus(type, community, status);
        }

        // Otherwise return all
        return itemService.getAllItems();
    }

    // GET by id
    @GetMapping("/{id}")
    public Item getItem(@PathVariable Long id) {
        return itemService.getItemById(id);
    }

    // UPDATE status
    @PatchMapping("/{id}/status")
    public Item updateStatus(
            @PathVariable Long id,
            @RequestParam ItemStatus status
    ) {
        return itemService.updateStatus(id, status);
    }
}
