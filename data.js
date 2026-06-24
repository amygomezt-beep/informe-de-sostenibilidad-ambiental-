const sostenibilidadData = {
  perfilCaso: {
    organizacion: "Ocensa (Oleoducto Central S.A.)",
    sector: "Hidrocarburos / Transporte de Petróleo",
    informe: "Informe de Gestión y Sostenibilidad 2025",
    anio: "2025",
    estandar: "Estándares GRI (Global Reporting Initiative)",
    sintesis: "Auditoría socioambiental y de aseguramiento sobre el transporte de crudo en Colombia, vinculando la operación con los incidentes registrados en el Atlas Global de Justicia Ambiental.",
    problema: "Evaluación de la veracidad, trazabilidad y correspondencia financiera de las declaraciones de sostenibilidad frente a impactos históricos de derrames en el Golfo de Morrosquillo.",
    actividadEconomica: "Transporte de petróleo crudo por tuberías de alta presión.",
    territorios: "Colombia (Con infraestructura crítica en la zona de Coveñas y el Golfo de Morrosquillo). Presencia en 49 municipios.",
    gruposInteres: "Comunidades locales, autoridades ambientales, trabajadores, accionistas y proveedores.",
    conflictoAsociado: "Derrame de crudo en el Golfo de Morrosquillo registrado en el EJAtlas.",
    fuenteSeleccion: "Atlas Global de Justicia Ambiental (EJAtlas, 2023)"
  },
  materialidadGeneral: {
    enfoque: "Doble Materialidad",
    descripcion: "Considera tanto los impactos que sus operaciones generan sobre el medio ambiente y la sociedad (materialidad de impacto), como los riesgos y oportunidades financieras que estos asuntos representan para el negocio (materialidad financiera).",
    proceso: "Identificación y priorización de impactos a lo largo de la cadena de valor del oleoducto, validados bajo lineamientos de los Estándares GRI."
  },
  temasMateriales: [
    {
      id: "agua",
      nombre: "Agua y Efluentes",
      razonSeleccion: "Recurso crítico por el alto riesgo de afectación de cuerpos hídricos por la actividad de transporte de hidrocarburos.",
      articulacionEstrategica: "Orientada al uso eficiente del recurso, el aprovechamiento de aguas lluvias y el avance hacia la autosostenibilidad hídrica.",
      gestionReportada: "Implementación de sistemas de captación de aguas lluvias y optimización de plantas de tratamiento.",
      politicasProgramas: "Instructivo de cuantificación de Huella del Agua según ISO 14046 y verificación de Huella Hídrica Total Directa e Indirecta.",
      indicadores: [
        { codigo: "GRI 303-3", nombre: "Extracción de agua", cumplido: true, detalle: "Disminución de 32.69 ML en 2023 a 28.08 ML en 2025 (reducción del 14%)." },
        { codigo: "GRI 303-4", nombre: "Vertido de agua", cumplido: true, detalle: "Disminución de 302.86 ML (2024) a 74.10 ML (2025). Nota: Variación por cambios metodológicos." },
        { codigo: "GRI 303-5", nombre: "Consumo de agua", cumplido: true, detalle: "Medido mediante Huella Hídrica Total Directa e Indirecta verificada." }
      ],
      resultados: "80% de las estaciones y facilidades operativas alcanzaron la condición de autosostenibles en agua en 2025.",
      evidenciaPaginas: "Reportado y verificado en el cuerpo principal del informe hídrico.",
      evaluacionCritica: "Suficiente en datos de captación, pero requiere rigurosidad en la aclaración de las métricas de vertimientos para evitar falsas conclusions de eco-eficiencia.",
      vaciosOmisiones: "La reducción drástica de vertimientos obedece a un cambio metodológico de medición y no a una mitigación real en sitio.",
      recomendaciones: "Mantener series históricas paralelas cuando ocurran cambios metodológicos para garantizar la comparabilidad real de los datos."
    },
    {
      id: "residuos",
      nombre: "Materiales y Residuos",
      razonSeleccion: "Relevancia de la gestión de activos desincorporados y materiales industriales en la infraestructura de transporte.",
      articulacionEstrategica: "Orientada hacia la economía circular, el aprovechamiento de materiales y la reincorporación de recursos a la cadena de valor.",
      gestionReportada: "Segregación en la fuente, gestión de activos obsoletos y aplicación de esquemas de logística inversa.",
      politicasProgramas: "Estrategia corporativa de Economía Circular y Valorización de Residuos.",
      indicadores: [
        { codigo: "GRI 306-3 (2016)", nombre: "Residuos generados", cumplido: true, detalle: "Trazabilidad completa del volumen total generado." },
        { codigo: "GRI 306-3 (2020)", nombre: "Gestión de residuos", cumplido: true, detalle: "Reporte de destino final de los materiales." }
      ],
      resultados: "Mantenimiento de trazabilidad, pero con un alto porcentaje de disposición en procesos de eliminación final.",
      evidenciaPaginas: "Sección de Economía Circular y Gestión de Residuos.",
      evaluacionCritica: "Existe coherencia en la recolección de datos, pero el desempeño operativo contradice la ambición del discurso circular.",
      vaciosOmisiones: "Los niveles de reutilización y reciclaje reales reportados siguen siendo bajos en proporción al volumen total enviado a eliminación.",
      recomendaciones: "Establecer metas cuantitativas obligatorias de incremento anual para la tasa de reciclaje industrial real."
    },
    {
      id: "clima",
      nombre: "Cambio Climático y Emisiones",
      razonSeleccion: "Sector expuesto a riesgos de transición regulatoria, descarbonización global y eventos climáticos físicos sobre los tubos.",
      articulacionEstrategica: "Implementación del Plan de Descarbonización corporativo fundamentado en eficiencia energética y fuentes limpias.",
      gestionReportada: "Inversión en infraestructura fotovoltaica y optimización operativa de los sistemas de bombeo.",
      politicasProgramas: "Plan de Descarbonización y Estrategia de Transición Energética.",
      indicadores: [
        { codigo: "GRI 305-1", nombre: "Emisiones directas (Alcance 1)", cumplido: true, detalle: "Monitoreo e inclusión en el inventario verificado." },
        { codigo: "GRI 305-7", nombre: "Óxidos de nitrógeno y azufre", cumplido: true, detalle: "Medición de emisiones atmosféricas adicionales." }
      ],
      resultados: "Condición de Carbono Neutro alcanzada por cuarto año consecutivo. Incorporación de 12.4 MW de energía solar mediante 3 parques.",
      evidenciaPaginas: "Capítulo de Acción por el Clima y Descarbonización.",
      evaluacionCritica: "Alta claridad en el reporte de compensaciones, pero se debe vigilar que la neutralidad no opaque los esfuerzos de reducción real.",
      vaciosOmisiones: "Falta mayor desglose en los planes específicos de mitigación directa para emisiones de alcance 3.",
      recomendaciones: "Acelerar la reducción absoluta en la fuente de Alcance 1 antes de depender de la compra de bonos de carbono."
    }
  ],
  aseguramiento: {
    firma: "Deloitte",
    criterios: "Norma Internacional ISAE 3000 y Estándares GRI específicos.",
    alcance: "Limitado a un conjunto selecto de 15 indicadores socioambientales y operativos claves.",
    tipoSeguridad: "Aseguramiento Limitado",
    opinion: "Conclusión de aseguramiento limitado, confirmando la ausencia de desviaciones materiales en los indicadores cubiertos bajo el alcance del encargo.",
    evaluacionCritica: "El aseguramiento brinda confianza técnica en los indicadores del alcance, pero excluye las narrativas contextuales de los impactos en territorio."
  },
  contrastacionRealidad: {
    evidenciasExternas: [
      {
        tema: "Gestión Ambiental e Impactos",
        organizacionDice: "Operación limpia, reducción de captaciones hídricas y reporte de neutralidad de carbono.",
        evidenciaExterna: "Registro en el EJAtlas del conflicto socioambiental histórico por el Derrame de Crudo en el Golfo de Morrosquillo.",
        evaluacion: "Existe una brecha entre las métricas de eco-eficiencia interna diaria del informe y el riesgo latente acumulado en la memoria ambiental del territorio."
      },
      {
        tema: "Contabilidad y Provisiones",
        organizacionDice: "Compromiso ambiental expresado de manera declarativa en el reporte voluntario.",
        evidenciaExterna: "Nota 3.1 de los Estados Financieros: 'Abandono de Tubos, Equipos y Otros'. Provisión contable para desmantelamiento y recuperación ambiental.",
        evaluacion: "Coincidencia técnica positiva: Los compromisos de mitigación ambiental extrema se encuentran debidamente respaldados por pasivos estimados a valor presente en los libros financieros oficiales."
      }
    ]
  },
  hallazgos: [
    {
      id: 1,
      fase: "Fase 1: Información Ambiental",
      tema: "Agua (Vertimientos)",
      evidenciaCorporativa: "Caída de 302.86 ML a 74.10 ML en vertimientos declarados.",
      evidenciaExterna: "N/A (Declaración interna metodológica)",
      nivelRiesgo: "Medio",
      observacionTecnica: "La reducción reportada se debe a un ajuste en la metodología y tecnología de medición, no a un cambio real en el volumen físico neto vertido.",
      recomendacion: "Evitar el uso de lenguajes de éxito ambiental corporativo en variables alteradas por un cambio de base contable o matemática."
    },
    {
      id: 2,
      fase: "Fase 3: Contrastación Financiera",
      tema: "Inversión Social",
      evidenciaCorporativa: "Declaración de inversiones de 9.5 millones de dólares en desarrollo territorial.",
      evidenciaExterna: "Estados Financieros: Ausencia de una cuenta de gasto social explícita. Los montos se diluyen en costos operativos generales.",
      nivelRiesgo: "Bajo",
      observacionTecnica: "Dificultad de reconciliación directa entre las cifras del informe de sostenibilidad y el Estado de Resultados Integral sin notas auxiliares.",
      recomendacion: "Crear una nota especial o anexo de contabilidad social para transparentar el flujo exacto de caja destinado a inversión comunitaria."
    }
  ],
  evaluacionFinal: {
    calidadGlobal: "Alta-Media",
    confianzaAseguramiento: "Alta (Sustentada por Deloitte bajo ISAE 3000 para los indicadores del alcance limitado).",
    correspondenciaRealidad: "Media-Alta",
    conclusion: "El informe de Ocensa demuestra robustez en la medición de indicadores estandarizados GRI y consistencia legal-financiera al incorporar provisiones por desmantelamiento. Sin embargo, persisten desafíos en la transparencia contextual de los cambios de método y en la conciliación directa de los montos de inversión social declarados frente al Balance General."
  }
};