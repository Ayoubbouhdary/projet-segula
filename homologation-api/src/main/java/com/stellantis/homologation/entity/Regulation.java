package com.stellantis.homologation.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "regulations")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Regulation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String code;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    private String domain;

    @Column(length = 2000)
    private String description;

    @Column(name = "applicable_market")
    private String applicableMarket;

    @Column(name = "application_date")
    private LocalDate applicationDate;

    @Column(name = "last_update")
    private LocalDate lastUpdate;

    private String status;

    @OneToOne(mappedBy = "regulation", cascade = CascadeType.ALL)
    private TestCondition testCondition;

    @OneToOne(mappedBy = "regulation", cascade = CascadeType.ALL)
    private TestProcedure testProcedure;

    @OneToMany(mappedBy = "regulation", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PassCriteria> passCriteria = new ArrayList<>();

    @OneToMany(mappedBy = "regulation", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Document> documents = new ArrayList<>();

    @ManyToMany(mappedBy = "regulations")
    private List<VehicleSystem> vehicleSystems = new ArrayList<>();
}
