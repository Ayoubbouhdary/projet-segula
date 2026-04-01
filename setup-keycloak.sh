#!/bin/sh
echo "Authentification auprès de Keycloak (admin/admin)..."
/opt/keycloak/bin/kcadm.sh config credentials --server http://localhost:8080 --realm master --user admin --password admin

echo "Création du Realm 'stellantis'..."
/opt/keycloak/bin/kcadm.sh create realms -s realm=stellantis -s enabled=true || echo "Realm existe peut-être déjà"

echo "Création du Client 'homologation-frontend'..."
/opt/keycloak/bin/kcadm.sh create clients -r stellantis -s clientId=homologation-frontend -s enabled=true -s publicClient=true -s directAccessGrantsEnabled=true -s 'redirectUris=["http://localhost:3000/*", "http://localhost:5173/*"]' -s 'webOrigins=["+"]' || echo "Client existe peut-être déjà"

echo "Création d'un premier utilisateur Ingénieur 'ing-test'..."
/opt/keycloak/bin/kcadm.sh create users -r stellantis -s username=ing-test -s enabled=true -s firstName=Ingénieur -s lastName=Test || echo "User existe peut-être déjà"

echo "Configuration du mot de passe 'pfe2026' pour 'ing-test'..."
/opt/keycloak/bin/kcadm.sh set-password -r stellantis --username ing-test --new-password pfe2026

echo "Configuration terminée !"
