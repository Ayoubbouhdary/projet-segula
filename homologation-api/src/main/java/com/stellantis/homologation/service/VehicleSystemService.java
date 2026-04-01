package com.stellantis.homologation.service;

import com.stellantis.homologation.dto.VehicleSystemDto;
import com.stellantis.homologation.entity.VehicleSystem;
import com.stellantis.homologation.repository.VehicleSystemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class VehicleSystemService {

    private final VehicleSystemRepository repository;

    public List<VehicleSystemDto> getAllSystems() {
        return repository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public VehicleSystemDto getSystemById(Long id) {
        VehicleSystem system = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Système non trouvé avec l'id : " + id));
        return mapToDto(system);
    }

    private VehicleSystemDto mapToDto(VehicleSystem entity) {
        return new VehicleSystemDto(
                entity.getId(),
                entity.getCode(),
                entity.getName(),
                entity.getDescription(),
                entity.getZone3D(),
                entity.getIconUrl()
        );
    }
}
