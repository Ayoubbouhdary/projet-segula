package com.stellantis.homologation.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "vehicles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String code; // e.g., "p208"

    @Column(name = "vehicle_type", nullable = false)
    private String type; // M1 or N1

    @Column(nullable = false)
    private String brand;

    @Column(nullable = false)
    private String name;

    @Column(name = "model_year")
    private Integer year;

    @Column(name = "product_line_code")
    private String productLineCode;

    @Column(name = "body_shape")
    private String bodyShape;

    @Column(name = "engine_code")
    private String engineCode;

    @Column(name = "engine_label")
    private String engineLabel;

    private String propulsion; // ICE, BEV, PHEV, MHEV

    @Column(name = "model_file")
    private String modelFile;

    private String thumb; // URL for photo

    // Specs
    @Column(name = "spec_displacement")
    private String displacement;

    @Column(name = "spec_power")
    private String power;

    @Column(name = "spec_emission_norm")
    private String emissionNorm;

    @Column(name = "spec_transmission")
    private String transmission;
}
