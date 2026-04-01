package com.stellantis.homologation.repository;

import com.stellantis.homologation.entity.TestCondition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TestConditionRepository extends JpaRepository<TestCondition, Long> {
}
