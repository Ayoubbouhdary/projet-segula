package com.stellantis.homologation.controller;

import com.stellantis.homologation.entity.Vehicle;
import com.stellantis.homologation.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    @Autowired
    private VehicleRepository vehicleRepository;

    @GetMapping
    public List<Vehicle> getAllVehicles(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String brand) {
        
        if (type != null && brand != null) {
            return vehicleRepository.findByTypeAndBrand(type, brand);
        } else if (type != null) {
            return vehicleRepository.findByType(type);
        } else if (brand != null) {
            return vehicleRepository.findByBrand(brand);
        }
        
        return vehicleRepository.findAll();
    }

    @GetMapping("/{code}")
    public ResponseEntity<Vehicle> getVehicleByCode(@PathVariable String code) {
        return vehicleRepository.findByCode(code)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
