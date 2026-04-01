package com.stellantis.homologation.repository;

import com.stellantis.homologation.entity.TestProcedure;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TestProcedureRepository extends JpaRepository<TestProcedure, Long> {
}
