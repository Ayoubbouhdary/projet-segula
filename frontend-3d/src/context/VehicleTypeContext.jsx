import React, { createContext, useContext, useMemo, useState } from 'react';

const VehicleTypeContext = createContext(null);

export function VehicleTypeProvider({ children }) {
  const [vehicleType, setVehicleType] = useState('M1');
  const value = useMemo(() => ({ vehicleType, setVehicleType }), [vehicleType]);
  return (
    <VehicleTypeContext.Provider value={value}>
      {children}
    </VehicleTypeContext.Provider>
  );
}

export function useVehicleType() {
  const ctx = useContext(VehicleTypeContext);
  if (!ctx) throw new Error('useVehicleType doit être utilisé dans VehicleTypeProvider');
  return ctx;
}
