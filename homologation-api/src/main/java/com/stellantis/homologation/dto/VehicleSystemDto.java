package com.stellantis.homologation.dto;

public record VehicleSystemDto(
    Long id,
    String code,
    String name,
    String description,
    String zone3D,
    String iconUrl
) {}
