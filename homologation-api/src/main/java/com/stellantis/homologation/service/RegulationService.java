package com.stellantis.homologation.service;

import com.stellantis.homologation.dto.*;
import com.stellantis.homologation.entity.Regulation;
import com.stellantis.homologation.repository.RegulationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RegulationService {

    private final RegulationRepository repository;

    public List<RegulationDto> getAllRegulations() {
        return repository.findAll().stream()
                .map(this::mapToSimpleDto)
                .collect(Collectors.toList());
    }

    public RegulationDetailDto getRegulationById(Long id) {
        Regulation regulation = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Règlement non trouvé avec l'id : " + id));
        return mapToDetailDto(regulation);
    }
    
    public RegulationDetailDto getRegulationByCode(String code) {
        Regulation regulation = repository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Règlement non trouvé avec le code : " + code));
        return mapToDetailDto(regulation);
    }

    private RegulationDto mapToSimpleDto(Regulation entity) {
        return new RegulationDto(
                entity.getId(),
                entity.getCode(),
                entity.getFullName(),
                entity.getDomain(),
                entity.getApplicableMarket(),
                entity.getApplicationDate(),
                entity.getStatus()
        );
    }

    private RegulationDetailDto mapToDetailDto(Regulation entity) {
        TestConditionDto conditionDto = null;
        if (entity.getTestCondition() != null) {
            conditionDto = new TestConditionDto(
                    entity.getTestCondition().getId(),
                    entity.getTestCondition().getTemperatureRange(),
                    entity.getTestCondition().getHumidity(),
                    entity.getTestCondition().getVehicleState(),
                    entity.getTestCondition().getTestLocation(),
                    entity.getTestCondition().getInstrumentation(),
                    entity.getTestCondition().getVehiclePreparation(),
                    entity.getTestCondition().getAdditionalNotes()
            );
        }

        TestProcedureDto procedureDto = null;
        if (entity.getTestProcedure() != null) {
            List<TestStepDto> stepsDto = entity.getTestProcedure().getSteps().stream()
                    .map(step -> new TestStepDto(
                            step.getId(), step.getStepOrder(), step.getTitle(),
                            step.getDescription(), step.getDuration(),
                            step.getCriteria(), step.getExpectedResult()
                    )).collect(Collectors.toList());

            procedureDto = new TestProcedureDto(
                    entity.getTestProcedure().getId(),
                    entity.getTestProcedure().getTitle(),
                    entity.getTestProcedure().getDescription(),
                    entity.getTestProcedure().getTotalSteps(),
                    entity.getTestProcedure().getEstimatedDuration(),
                    stepsDto
            );
        }

        List<PassCriteriaDto> criteriaDto = entity.getPassCriteria().stream()
                .map(crit -> new PassCriteriaDto(
                        crit.getId(), crit.getParameter(), crit.getThreshold(),
                        crit.getUnit(), crit.getDescription()
                )).collect(Collectors.toList());

        List<DocumentDto> docsDto = entity.getDocuments().stream()
                .map(doc -> new DocumentDto(
                        doc.getId(), doc.getName(), doc.getType(),
                        doc.getUrl(), doc.getUploadDate()
                )).collect(Collectors.toList());

        return new RegulationDetailDto(
                entity.getId(),
                entity.getCode(),
                entity.getFullName(),
                entity.getDomain(),
                entity.getDescription(),
                entity.getApplicableMarket(),
                entity.getApplicationDate(),
                entity.getLastUpdate(),
                entity.getStatus(),
                conditionDto,
                procedureDto,
                criteriaDto,
                docsDto
        );
    }
}
