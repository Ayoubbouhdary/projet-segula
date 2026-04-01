package com.stellantis.homologation.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "test_procedures")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TestProcedure {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(name = "total_steps")
    private Integer totalSteps;

    @Column(name = "estimated_duration")
    private String estimatedDuration;

    @OneToOne
    @JoinColumn(name = "regulation_id", referencedColumnName = "id")
    @JsonIgnore
    private Regulation regulation;

    @OneToMany(mappedBy = "testProcedure", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TestStep> steps = new ArrayList<>();
}
