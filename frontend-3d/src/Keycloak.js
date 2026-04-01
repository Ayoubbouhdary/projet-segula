import Keycloak from 'keycloak-js';

const keycloakConfig = {
  url: 'http://localhost:8081',
  realm: 'stellantis',
  clientId: 'homologation-frontend'
};

const keycloak = new Keycloak(keycloakConfig);

export default keycloak;
