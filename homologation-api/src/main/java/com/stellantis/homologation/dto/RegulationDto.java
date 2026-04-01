package com.stellantis.homologation.dto;

import java.time.LocalDate;

public record RegulationDto(
    Long id,
    String code,
    String fullName,
    String domain,
    String applicableMarket,
    LocalDate applicationDate,
    String status
) {}
