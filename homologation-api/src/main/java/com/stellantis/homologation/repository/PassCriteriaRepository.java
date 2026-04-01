package com.stellantis.homologation.repository;

import com.stellantis.homologation.entity.PassCriteria;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PassCriteriaRepository extends JpaRepository<PassCriteria, Long> {
}
