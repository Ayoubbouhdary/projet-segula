package com.stellantis.homologation.controller;

import com.stellantis.homologation.dto.RegulationDetailDto;
import com.stellantis.homologation.dto.RegulationDto;
import com.stellantis.homologation.service.RegulationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/regulations")
@RequiredArgsConstructor
public class RegulationController {

    private final RegulationService service;

    @GetMapping
    public ResponseEntity<List<RegulationDto>> getAllRegulations() {
        return ResponseEntity.ok(service.getAllRegulations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RegulationDetailDto> getRegulationById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getRegulationById(id));
    }
    
    @GetMapping("/code/{code}")
    public ResponseEntity<RegulationDetailDto> getRegulationByCode(@PathVariable String code) {
        return ResponseEntity.ok(service.getRegulationByCode(code));
    }
}
