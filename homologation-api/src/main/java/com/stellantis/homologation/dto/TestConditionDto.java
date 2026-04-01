package com.stellantis.homologation.dto;

public record TestConditionDto(
    Long id,
    String temperatureRange,
    String humidity,
    String vehicleState,
    String testLocation,
    String instrumentation,
    String vehiclePreparation,
    String additionalNotes
) {}
