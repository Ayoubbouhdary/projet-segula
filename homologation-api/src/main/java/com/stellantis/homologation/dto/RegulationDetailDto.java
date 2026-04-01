package com.stellantis.homologation.dto;

import java.time.LocalDate;
import java.util.List;

public record RegulationDetailDto(
    Long id,
    String code,
    String fullName,
    String domain,
    String description,
    String applicableMarket,
    LocalDate applicationDate,
    LocalDate lastUpdate,
    String status,
    TestConditionDto testCondition,
    TestProcedureDto testProcedure,
    List<PassCriteriaDto> passCriteria,
    List<DocumentDto> documents
) {}
