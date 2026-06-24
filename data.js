/**
 * data.js - Datos estructurados del caso Ocensa 2025
 * Asignatura: Aseguramiento de Información de Sostenibilidad
 */
const sostenibilidadData = {
  perfilCaso: {
    organizacion: "Ocensa (Oleoducto Central S.A.)",
    sector: "Hidrocarburos / Transporte de Petróleo",
    informe: "Informe de Gestión y Sostenibilidad 2025",
    año: "2025",
    estandar: "Estándares GRI (Global Reporting Initiative)",
    fuenteSeleccion: "Atlas de Justicia Ambiental (EJAtlas)",
    conflictoAsociado: "Derrame de crudo en el Golfo de Morrosquillo (Coveñas)",
    gruposInteres: ["Comunidades locales", "Pescadores", "Comerciantes", "Empresarios turísticos", "Autoridades ambientales"],
    problemaJustificacion: "Evaluación de la veracidad, trazabilidad y correspondencia financiera/ambiental de los reportes corporativos frente a impactos reales e históricos en zonas de alta vulnerabilidad ecosistémica."
  },
  materialidadGeneral: {
    enfoque: "Doble Materialidad (Impacto y Financiera)",
    descripcion: "La organización identifica y gestiona temas materiales clasificados según su naturaleza de impacto, financieros o de gestión eficiente para equilibrar los requerimientos de sus grupos de interés con la viabilidad del negocio.",
    clasificacion: {
      materialidadImpacto: ["Biodiversidad y servicios ecosistémicos", "Ciberseguridad y seguridad de la información", "Cambio climático", "Salud ocupacional", "Territorios sostenibles"],
      dobleMaterialidad: ["Seguridad industrial y de procesos", "Talento humano", "Sostenibilidad financiera"],
      gestionEficiente: ["Agua", "Materiales y residuos"],
      materialidadFinanciera: ["Ética y transparencia", "Cadena de abastecimiento responsable"]
    }
  },
  temasMateriales: [
    {
      id: "agua",
      nombre: "Agua",
      razonSeleccion: "Eje crítico en el transporte de hidrocarburos debido al riesgo constante de contaminación hídrica y vertimientos operativos.",
      articulacionEstrategia: "Uso eficiente del recurso hídrico, aprovechamiento de aguas lluvias y fortalecimiento de la autosostenibilidad hídrica.",
      gestionReportada: "Monitoreo constante del consumo, optimización de fuentes de captación y manejo técnico de vertimientos.",
      indicadores: [
        { codigo: "GRI 303-3", nombre: "Extracción de agua", cumplimiento: "SI", detalle: "Reporta volumen total desagregado por fuente (superficial, subterránea y terceros)." },
        { codigo: "GRI 303-4", nombre: "Vertido de agua", cumplimiento: "PARCIAL", detalle: "Informa volúmenes y variaciones, pero presenta limitaciones en el detalle completo de los destinos finales de descarga." },
        { codigo: "GRI 303-5", nombre: "Consumo de agua", cumplimiento: "SI", detalle: "Muestra reducción del consumo total asociado a estrategias de eficiencia y reutilización pluvial." }
      ],
      evaluacionCritica: "Existe claridad en las disminuciones de consumos, pero la opacidad parcial en los destinos de los vertimientos debilita la trazabilidad total del impacto en comunidades circundantes.",
      vacios: "Falta de desglose específico de la caracterización físico-química de los vertimientos en el cuerpo receptor final.",
      recomendacion: "Adoptar de forma rigurosa la divulgación del 100% de los destinos de descarga bajo el estándar GRI 303-4."
    },
    {
      id: "materiales_residuos",
      nombre: "Materiales y Residuos",
      razonSeleccion: "Directamente ligado a la economía circular y la minimización de pasivos ambientales en la infraestructura de transporte.",
      articulacionEstrategia: "Aprovechamiento de materiales, reincorporación a la cadena de valor y reducción de la disposición final.",
      gestionReportada: "Segregación en la fuente, valorización, gestión de activos desincorporados y programas de logística inversa.",
      indicadores: [
        { codigo: "GRI 306-3", nombre: "Residuos generados", cumplimiento: "SI", detalle: "Divulga cantidades de residuos generados bajo seguimiento operativo." },
        { codigo: "GRI 306-4", nombre: "Residuos no destinados a eliminación", cumplimiento: "SI", detalle: "Reporta actividades de reciclaje, reutilización y valorización de materiales." },
        { codigo: "GRI 306-5", nombre: "Residuos destinados a eliminación", cumplimiento: "SI", detalle: "Reconoce que una proporción importante aún es enviada a eliminación final." }
      ],
      evaluacionCritica: "El reporte es transparente al admitir que una gran porción de residuos sigue yendo a eliminación final, demostrando coherencia interna pero un reto operativo importante.",
      vacios: "No se detallan con precisión las brechas tecnológicas que impiden la valorización del porcentaje remanente de residuos.",
      recomendacion: "Establecer metas cuantitativas de reducción anual para los residuos enviados a eliminación final (GRI 306-5)."
    },
    {
      id: "cambio_climatico",
      nombre: "Cambio Climático",
      razonSeleccion: "Sector de alta intensidad de emisiones y con compromisos globales firmes de descarbonización industrial.",
      articulacionEstrategia: "Reducción de GEI, transición hacia energías limpias y fortalecimiento de resiliencia ante riesgos climáticos.",
      gestionReportada: "Implementación del Plan de Descarbonización mediante proyectos de eficiencia energética y autogeneración renovable.",
      indicadores: [
        { codigo: "GRI 305-1", nombre: "Emisiones directas (Alcance 1)", cumplimiento: "SI", detalle: "Mide y reporta las emisiones directas bajo control directo corporativo." },
        { codigo: "GRI 305-2", nombre: "Emisiones indirectas (Alcance 2)", cumplimiento: "SI", detalle: "Divulga el consumo energético y las emisiones por electricidad adquirida." },
        { codigo: "GRI 305-4", nombre: "Intensidad de emisiones de GEI", cumplimiento: "PARCIAL", detalle: "Muestra reducciones generales pero falta consolidar la relación específica frente a una unidad de referencia nítida." },
        { codigo: "GRI 305-5", nombre: "Reducción de emisiones de GEI", cumplimiento: "SI", detalle: "Proyecta reducción de 10.772 toneladas de CO2e y generación de 24.054 MWh renovables." }
      ],
      evaluacionCritica: "Avance significativo en métricas de reducción absoluta, aunque la medición de la intensidad de emisiones requiere mayor rigor de referencia.",
      vacios: "Ambigüedad en la unidad de medida económica o productiva utilizada para normalizar el indicador de intensidad.",
      recomendacion: "Definir explícitamente el denominador de intensidad (ej. barriles transportados) para alinearse completamente con el estándar GRI."
    }
  ],
  aseguramiento: {
    firma: "Deloitte",
    norma: "ISAE 3000 (International Standard on Assurance Engagements 3000)",
    tipoSeguridad: "Aseguramiento Limitado",
    alcance: "Limitado a indicadores seleccionados del reporte (GRI 303-3, 303-4, 303-5, 305-1, 306-3). Pag. 9.",
    roles: "Doble rol: Revisor Fiscal de los estados financieros principales y auditor independiente del reporte de sostenibilidad.",
    evaluacionCritica: "El alcance limitado cubre los indicadores clave analizados, generando una confianza moderada. Sin embargo, el doble rol de la firma requiere una supervisión estricta de la independencia de criterios."
  },
  contrastacionRealidad: {
    evidenciaFinanciera: {
      coincidencias: "Los estados financieros reflejan provisiones coherentes bajo la Nota 3.1 ('Abandono de Tubos, Equipos y Otros') para costos de desmantelamiento y mitigación ambiental futura.",
      omisiones: "No existe un rubro individualizado y explícito para 'Inversión Social'. Los programas de comunidades se diluyen en gastos generales de operación ($43.386 millones) o administración ($22.353 millones)."
    },
    evidenciaExterna: {
      fuente: "Noticias RCN (2014) y EJAtlas (2023)",
      impactosNegativos: [
        "Contaminación hídrica y afectación de playas por derrames de crudo históricos.",
        "Reducción de la actividad pesquera artesanal y degradación de la fauna marina.",
        "Pérdidas económicas severas en los sectores de turismo y comercio local en el Golfo de Morrosquillo.",
        "Dependencia y presión sobre fuentes hídricas compartidas con comunidades locales."
      ],
      evaluacionFriction: "Mientras el informe corporativo se enfoca en métricas internas de eficiencia actuales (2025), la memoria del territorio (EJAtlas) y la prensa evidencian riesgos sistémicos históricos no completamente cerrados ante la percepción social."
    }
  },
  hallazgos: [
    { fase: "1", tema: "Agua", tipo: "Indicadores", nivelRiesgo: "Medio", observacion: "El indicador GRI 303-4 de vertidos se cumple de manera parcial por falta de detalle en los destinos finales de descarga.", recomendacion: "Desglosar la totalidad de los efluentes por cuerpo receptor." },
    { fase: "3", tema: "Gestión Social", tipo: "Contrastación Financiera", nivelRiesgo: "Bajo", observacion: "Ausencia de cuenta contable específica para 'Inversión Social', dificultando la trazabilidad exacta de los programas comunitarios.", recomendacion: "Crear un centro de costos o nota aclaratoria contable exclusiva para proyectos sociales territoriales." },
    { fase: "2", tema: "Gobernanza", tipo: "Aseguramiento", nivelRiesgo: "Medio", observacion: "Concentración de funciones de auditoría financiera y verificación GRI en la misma firma externa (Deloitte).", recomendacion: "Establecer políticas claras de rotación o división de firmas para asegurar máxima independencia de criterios." },
    { fase: "1", tema: "Cambio Climático", tipo: "Indicadores", nivelRiesgo: "Bajo", observacion: "Métrica de intensidad de emisiones (GRI 305-4) presenta cumplimiento parcial por ambigüedad conceptual en su denominador.", recomendacion: "Alinear el indicador usando como constante el volumen operativo de barriles transportados." }
  ],
  evaluacionFinal: {
    calidadInformacion: "Alta-Moderada",
    confianzaAseguramiento: "Moderada (Debido al alcance limitado bajo ISAE 3000)",
    correspondenciaRealidad: "Coherente en provisiones ambientales obligatorias, pero asimétrica al reflejar los impactos socioeconómicos de contingencias históricas reportadas por terceros.",
    conclusionSintesis: "El informe demuestra un avance metodológico notable en la adopción de los estándares GRI y el reconocimiento financiero de pasivos por desmantelamiento. No obstante, para alcanzar una transparencia total, la organización debe subsanar las omisiones en el reporte detallado de vertimientos y estructurar una rendición de cuentas financiera más explícita sobre sus inversiones sociales en territorio."
  }
};
