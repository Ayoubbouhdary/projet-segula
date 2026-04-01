package com.stellantis.homologation.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "pass_criteria")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PassCriteria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String parameter;

    @Column(nullable = false)
    private String threshold;

    private String unit;

    @Column(length = 1000)
    private String description;

    @ManyToOne
    @JoinColumn(name = "regulation_id")
    @JsonIgnore
    private Regulation regulation;
}
