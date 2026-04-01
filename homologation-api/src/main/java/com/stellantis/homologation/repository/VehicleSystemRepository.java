package com.stellantis.homologation.repository;

import com.stellantis.homologation.entity.VehicleSystem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface VehicleSystemRepository extends JpaRepository<VehicleSystem, Long> {
    Optional<VehicleSystem> findByCode(String code);
}
