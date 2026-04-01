package com.stellantis.homologation.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "vehicle_systems")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class VehicleSystem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String code;

    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;

    @Column(name = "zone_3d")
    private String zone3D;

    @Column(name = "icon_url")
    private String iconUrl;

    @ManyToMany
    @JoinTable(
        name = "system_regulations",
        joinColumns = @JoinColumn(name = "system_id"),
        inverseJoinColumns = @JoinColumn(name = "regulation_id")
    )
    private List<Regulation> regulations = new ArrayList<>();
}
