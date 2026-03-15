package com.college.event.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.college.event.entity.EventRegistration;
import com.college.event.repository.EventRepository;

@Service
public class EventService {

@Autowired
EventRepository repo;

public EventRegistration register(EventRegistration event){

return repo.save(event);

}

}