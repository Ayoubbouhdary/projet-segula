package com.stellantis.homologation.dto;

public record PassCriteriaDto(
    Long id,
    String parameter,
    String threshold,
    String unit,
    String description
) {}
