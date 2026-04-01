package com.stellantis.homologation.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "test_steps")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TestStep {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "step_order", nullable = false)
    private Integer stepOrder;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String description;

    private String duration;

    private String criteria;

    @Column(name = "expected_result")
    private String expectedResult;

    @ManyToOne
    @JoinColumn(name = "procedure_id")
    @JsonIgnore
    private TestProcedure testProcedure;
}
