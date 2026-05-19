-- Insertion des Systèmes du Véhicule
INSERT INTO vehicle_systems (code, name, description, zone_3d, icon_url) VALUES 
('SYS-BRAKE', 'Freinage', 'Système de freinage complet (disques, plaquettes, ABS, ESP)', 'wheels', '/icons/brake.png'),
('SYS-ENGINE', 'Motorisation & Émissions', 'Moteur, pot catalytique, réservoir', 'engine', '/icons/engine.png'),
('SYS-LIGHT', 'Éclairage', 'Phares, feux arrière, clignotants', 'lights', '/icons/light.png');

-- Insertion des Règlements
INSERT INTO regulations (code, full_name, domain, description, applicable_market, application_date, status) VALUES 
('R51', 'Bruit extérieur des véhicules', 'Environnement', 'Limiter le bruit émis par les véhicules en circulation', 'ECE', '2024-07-01', 'ACTIVE'),
('WLTP', 'Worldwide Harmonized Light Vehicles Test Procedure', 'Environnement', 'Procédure mondiale harmonisée pour les essais de véhicules légers (conso, émissions)', 'EU', '2017-09-01', 'ACTIVE'),
('R13', 'Freinage des véhicules lourds', 'Sécurité', 'Prescriptions uniformes relatives à l''homologation des véhicules en ce qui concerne le freinage', 'ECE', '2020-01-01', 'ACTIVE');

-- Mapping Système ↔ Règlement
INSERT INTO system_regulations (system_id, regulation_id) VALUES 
(1, 3), -- Freinage -> R13
(2, 1), -- Moteur -> R51
(2, 2); -- Moteur -> WLTP

-- Insertion des Conditions de test pour R51 (id=1)
INSERT INTO test_conditions (temperature_range, humidity, vehicle_state, test_location, instrumentation, vehicle_preparation, additional_notes, regulation_id) VALUES 
('5°C à 40°C', '< 95%', 'En ordre de marche, pilote seul', 'Piste certifiée ISO 10844', 'Microphones de classe 1', 'Pneus rodés, moteur à température', 'Pas de pluie', 1);

-- Insertion de la Procédure pour R51 (id=1)
INSERT INTO test_procedures (title, description, total_steps, estimated_duration, regulation_id) VALUES 
('Procédure d''essai Accélération Maximale', 'Passage du véhicule devant les microphones en pleine accélération', 3, '2 heures', 1);

-- Insertion des Étapes pour la procédure du R51 (procedure_id=1)
INSERT INTO test_steps (step_order, title, description, duration, criteria, expected_result, procedure_id) VALUES 
(1, 'Approche', 'Le véhicule approche la ligne AA'' à vitesse stabilisée de 50 km/h', '1 min', 'Vitesse stable à +/- 1 km/h', 'Le véhicule franchit la ligne à 50 km/h', 1),
(2, 'Accélération', 'Accélérateur à fond entre AA'' et BB''', '10 sec', 'Pleine charge', 'Régime moteur maximum atteint', 1),
(3, 'Mesure', 'Relever le niveau sonore maximum au passage des microphones (7.5m)', 'N/A', 'Seuil légal', 'Niveau < 72 dB(A)', 1);

-- Insertion des Critères de Réussite pour R51 (regulation_id=1)
INSERT INTO pass_criteria (parameter, threshold, unit, description, regulation_id) VALUES 
('Niveau Sonore Global (Catégorie M1)', '<= 72', 'dB(A)', 'Bruit maximum enregistré au passage', 1);

-- Insertion des Véhicules
INSERT INTO vehicles (code, vehicle_type, brand, name, model_year, product_line_code, body_shape, engine_code, engine_label, propulsion, model_file, thumb, spec_displacement, spec_power, spec_emission_norm, spec_transmission) VALUES
('p208', 'M1', 'peugeot', 'Peugeot 208', 2026, 'P24', 'Berline 5 portes', 'EB2ADTS', '1.2 PureTech 100 — ICE', 'ICE', 'peugeot_208.glb', '/photos/vehicles/p208.jpg', '1,2 L', '74 kW', 'Euro 6d', 'BVM6'),
('p208ev', 'M1', 'peugeot', 'Peugeot e-208', 2026, 'P24', 'Berline 5 portes', 'EM57', 'Moteur électrique — BEV', 'BEV', 'peugeot_208.glb', '/photos/vehicles/p208ev.jpg', '—', '115 kW', 'ZEV', 'Réducteur 1 rapport'),
('p308', 'M1', 'peugeot', 'Peugeot 308', 2026, 'P2Q', 'Berline 5 portes', 'EB2DTS', '1.2 PureTech 130 — MHEV', 'MHEV', 'peugeot_308.glb', '/photos/vehicles/p308.jpg', '1,2 L', '96 kW', 'Euro 6d', 'EAT8'),
('p508', 'M1', 'peugeot', 'Peugeot 508', 2026, 'P2I', 'Berline 4 portes', 'EP6FADT', '1.6 PureTech 225 — PHEV', 'PHEV', 'p508_final.glb', '/photos/vehicles/p508.jpg', '1,6 L', '165 kW', 'Euro 6d', 'EAT8'),
('p508sw', 'M1', 'peugeot', 'Peugeot 508 SW', 2026, 'P2I', 'Break 5 portes', 'EP6FADTX', '1.6 Hybrid 225 — PHEV', 'PHEV', 'p508_final.glb', '/photos/vehicles/p508sw.jpg', '1,6 L', '165 kW', 'Euro 6d', 'EAT8'),
('oastra', 'M1', 'opel', 'Opel Astra', 2026, 'K1', 'Berline 5 portes', 'B12XHL', '1.2 Turbo 130 — ICE', 'ICE', 'opel_astra.glb', '/photos/vehicles/oastra.jpg', '1,2 L', '96 kW', 'Euro 6d', 'BVM6 / AT8'),
('cc3', 'M1', 'citroen', 'Citroën C3', 2026, 'SC3', 'Citadine 5 portes', 'EB2FA', '1.2 PureTech 83 — ICE', 'ICE', 'citroen_c3.glb', '/photos/vehicles/cc3.jpg', '1,2 L', '61 kW', 'Euro 6d', 'BVM5'),
('cc5x', 'M1', 'citroen', 'Citroën C5 X', 2026, 'E43', 'Fastback', 'EP6', '1.6 Hybrid 225 — PHEV', 'PHEV', 'p508_final.glb', '/photos/vehicles/cc5x.jpg', '1,6 L', '133 kW', 'Euro 6d', 'EAT8'),
('ds3', 'M1', 'ds', 'DS 3', 2026, 'D3', 'Crossover compact', 'EP6FDT', '1.6 THP 155 — ICE', 'ICE', 'citroen_c3.glb', '/photos/vehicles/ds3.jpg', '1,6 L', '114 kW', 'Euro 6d', 'EAT6'),
('ds7', 'M1', 'ds', 'DS 7', 2026, 'D7', 'SUV', 'EP6FADTX', '1.6 E-Tense 300 — PHEV', 'PHEV', 'p508_final.glb', '/photos/vehicles/ds7.jpg', '1,6 L', '221 kW', 'Euro 6d', 'EAT8'),
('ppartner', 'N1', 'peugeot', 'Peugeot Partner', 2026, 'K9', 'Fourgon compact', 'DV5RC', '1.5 BlueHDi 130 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/ppartner.jpg', '1,5 L', '96 kW', 'Euro 6d', 'BVM6'),
('pexpert', 'N1', 'peugeot', 'Peugeot Expert', 2026, 'K0', 'Fourgon moyen', 'DW10FC', '2.0 BlueHDi 180 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/pexpert.jpg', '2,0 L', '132 kW', 'Euro 6d', 'EAT8'),
('pboxer', 'N1', 'peugeot', 'Peugeot Boxer', 2026, 'X2', 'Grand fourgon', 'F1CFL4G', '2.2 HDi 165 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/pboxer.jpg', '2,2 L', '121 kW', 'Euro 6d', 'BVM6'),
('cberlingo', 'N1', 'citroen', 'Citroën Berlingo', 2026, 'K9', 'Ludospace utilitaire', 'EB2ADTS', '1.2 PureTech 110 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/cberlingo.jpg', '1,2 L', '81 kW', 'Euro 6d', 'BVM6'),
('cjumpy', 'N1', 'citroen', 'Citroën Jumpy', 2026, 'K0', 'Fourgon moyen', 'DW10FC', '2.0 BlueHDi 145 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/cjumpy.jpg', '2,0 L', '107 kW', 'Euro 6d', 'EAT8'),
('cjumper', 'N1', 'citroen', 'Citroën Jumper', 2026, 'X2', 'Grand fourgon', 'F1CFL4G', '2.2 HDi 140 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/cjumper.jpg', '2,2 L', '103 kW', 'Euro 6d', 'BVM6'),
('ocombo', 'N1', 'opel', 'Opel Combo', 2026, 'K9', 'Fourgon compact', 'DV5RC', '1.5 Diesel 130 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/ocombo.jpg', '1,5 L', '96 kW', 'Euro 6d', 'BVM6'),
('ovivaro', 'N1', 'opel', 'Opel Vivaro', 2026, 'K0', 'Fourgon moyen', 'DW10FC', '2.0 Diesel 145 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/ovivaro.jpg', '2,0 L', '107 kW', 'Euro 6d', 'EAT8'),
('omovano', 'N1', 'opel', 'Opel Movano', 2026, 'X2', 'Grand fourgon', 'F1CFL4G', '2.2 CDTi 165 — ICE', 'ICE', 'peugeot_expert.glb', '/photos/vehicles/omovano.jpg', '2,2 L', '121 kW', 'Euro 6d', 'BVM6')
ON CONFLICT (code) DO NOTHING;
