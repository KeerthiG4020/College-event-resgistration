package com.college.event.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.college.event.entity.Winner;

public interface WinnerRepository extends JpaRepository<Winner,Long>{

}