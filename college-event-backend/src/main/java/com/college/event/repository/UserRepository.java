package com.college.event.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.college.event.entity.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}