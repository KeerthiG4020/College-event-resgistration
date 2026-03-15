package com.college.event.controller;

import com.college.event.entity.EventRegistration;
import com.college.event.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:5173")
public class EventController {

    @Autowired
    private EventRepository eventRepository;

    // Register Event
    @PostMapping("/register")
    public EventRegistration registerEvent(@RequestBody EventRegistration registration) {
        return eventRepository.save(registration);
    }

    // Get All Events
    @GetMapping("/all")
    public List<EventRegistration> getAllEvents() {
        return eventRepository.findAll();
    }

}