package com.stellantis.homologation.dto;

public record TestStepDto(
    Long id,
    Integer stepOrder,
    String title,
    String description,
    String duration,
    String criteria,
    String expectedResult
) {}
