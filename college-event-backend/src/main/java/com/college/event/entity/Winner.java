package com.college.event.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
public class Winner {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;

private String eventName;

private String firstPlace;

private String secondPlace;

private String thirdPlace;

}