package com.stellantis.homologation.dto;

import java.time.LocalDate;

public record DocumentDto(
    Long id,
    String name,
    String type,
    String url,
    LocalDate uploadDate
) {}
