package com.stellantis.homologation.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "test_conditions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TestCondition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "temperature_range")
    private String temperatureRange;

    private String humidity;

    @Column(name = "vehicle_state")
    private String vehicleState;

    @Column(name = "test_location")
    private String testLocation;

    @Column(length = 1000)
    private String instrumentation;

    @Column(name = "vehicle_preparation", length = 1000)
    private String vehiclePreparation;

    @Column(name = "additional_notes", length = 1000)
    private String additionalNotes;

    @OneToOne
    @JoinColumn(name = "regulation_id", referencedColumnName = "id")
    @JsonIgnore
    private Regulation regulation;
}
