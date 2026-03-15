package com.college.event.repository;

import com.college.event.entity.EventRegistration;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<EventRegistration, Long> {

}