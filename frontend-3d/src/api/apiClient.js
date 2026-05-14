const API_BASE_URL = 'http://localhost:8080/api';

export async function fetchVehicles(type = null, brand = null) {
  try {
    let url = `${API_BASE_URL}/vehicles`;
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    if (brand) params.append('brand', brand);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error('Erreur lors de la récupération des véhicules');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
}

export async function fetchVehicleByCode(code) {
  try {
    const response = await fetch(`${API_BASE_URL}/vehicles/${code}`);
    if (!response.ok) throw new Error('Véhicule introuvable');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return null;
  }
}

export async function fetchRegulations() {
  try {
    const response = await fetch(`${API_BASE_URL}/regulations`);
    if (!response.ok) throw new Error('Erreur lors de la récupération des règlements');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
}
