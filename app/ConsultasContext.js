import React, { createContext, useContext, useState } from 'react';

const ConsultasContext = createContext();

export function ConsultasProvider({ children }) {
  const [consultas, setConsultas] = useState([]);

  const adicionarConsulta = (novaConsulta) => {
    const consultaComId = {
      ...novaConsulta,
      id: Date.now(),
      status: 'Confirmada',
      horario: '14:00'
    };
    setConsultas([...consultas, consultaComId]);
  };

  const removerConsulta = (id) => {
    setConsultas(consultas.filter(c => c.id !== id));
  };

  return (
    <ConsultasContext.Provider value={{ consultas, adicionarConsulta, removerConsulta }}>
      {children}
    </ConsultasContext.Provider>
  );
}

export function useConsultas() {
  return useContext(ConsultasContext);
}