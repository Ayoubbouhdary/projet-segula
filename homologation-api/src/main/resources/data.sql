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
