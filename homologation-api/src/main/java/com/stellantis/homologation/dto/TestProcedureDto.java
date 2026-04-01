package com.stellantis.homologation.dto;

import java.util.List;

public record TestProcedureDto(
    Long id,
    String title,
    String description,
    Integer totalSteps,
    String estimatedDuration,
    List<TestStepDto> steps
) {}
