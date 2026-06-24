document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("sintesis-texto").innerText = sostenibilidadData.perfilCaso.sintesis;
  document.getElementById("txt-informe").innerText = sostenibilidadData.perfilCaso.informe;
  document.getElementById("txt-estandar").innerText = sostenibilidadData.perfilCaso.estandar;
  document.getElementById("txt-anio").innerText = sostenibilidadData.perfilCaso.anio;

  document.getElementById("perf-name").innerText = sostenibilidadData.perfilCaso.organizacion;
  document.getElementById("perf-act").innerText = sostenibilidadData.perfilCaso.actividadEconomica;
  document.getElementById("perf-terr").innerText = sostenibilidadData.perfilCaso.territorios;
  document.getElementById("perf-conf").innerText = sostenibilidadData.perfilCaso.conflictoAsociado;
  document.getElementById("perf-fuente").innerText = sostenibilidadData.perfilCaso.fuenteSeleccion;
  document.getElementById("perf-grupos").innerText = sostenibilidadData.perfilCaso.gruposInteres;

  document.getElementById("mat-enfoque").innerText = `Enfoque declarado: ${sostenibilidadData.materialidadGeneral.enfoque}`;
  document.getElementById("mat-desc").innerText = sostenibilidadData.materialidadGeneral.descripcion;

  const containerTemas = document.getElementById("cards-temas");
  const tbodyComparativo = document.getElementById("tbody-comparativo");

  sostenibilidadData.temasMateriales.forEach(tema => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.borderTop = "3px solid var(--secondary-color)";
    
    let indicatorsHtml = "<ul>" + tema.indicadores.map(i => `<li><strong>${i.codigo}:</strong> ${i.detalle}</li>`).join("") + "</ul>";

    card.innerHTML = `
      <h3>${tema.nombre}</h3>
      <p style="font-size:0.85rem; color:#718096; margin-bottom:0.5rem;"><strong>Razón de selección:</strong> ${tema.razonSeleccion}</p>
      <p><strong>Gestión:</strong> ${tema.gestionReportada}</p>
      <h4 style="margin-top:0.75rem; font-size:0.9rem;">Indicadores Asegurados:</h4>
      ${indicatorsHtml}
      <p style="margin-top:0.5rem; font-size:0.85rem; background:#edf2f7; padding:0.5rem; border-radius:4px;">
        <strong>Evaluación Crítica:</strong> ${tema.evaluacionCritica}
      </p>
    `;
    containerTemas.appendChild(card);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${tema.nombre}</strong></td>
      <td>${tema.articulacionEstrategica}</td>
      <td>${tema.politicasProgramas}</td>
      <td>${tema.resultados}</td>
      <td>${tema.vaciosOmisiones}</td>
    `;
    tbodyComparativo.appendChild(row);
  });

  document.getElementById("aseg-firma").innerText = sostenibilidadData.aseguramiento.firma;
  document.getElementById("aseg-criterios").innerText = sostenibilidadData.aseguramiento.criterios;
  document.getElementById("aseg-tipo").innerText = sostenibilidadData.aseguramiento.tipoSeguridad;
  document.getElementById("aseg-alcance").innerText = sostenibilidadData.aseguramiento.alcance;
  document.getElementById("aseg-opinion").innerText = sostenibilidadData.aseguramiento.opinion;
  document.getElementById("aseg-critica").innerText = `Evaluación Crítica del Encargo: ${sostenibilidadData.aseguramiento.evaluacionCritica}`;

  const tbodyContrastacion = document.getElementById("tbody-contrastacion");
  sostenibilidadData.contrastacionRealidad.evidenciasExternas.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.tema}</strong></td>
      <td>${item.organizacionDice}</td>
      <td>${item.evidenciaExterna}</td>
      <td>${item.evaluacion}</td>
    `;
    tbodyContrastacion.appendChild(tr);
  });

  const tbodyHallazgos = document.getElementById("tbody-hallazgos");
  sostenibilidadData.hallazgos.forEach(h => {
    const tr = document.createElement("tr");
    let badgeColor = h.nivelRiesgo === "Alto" ? "badge-high" : (h.nivelRiesgo === "Medio" ? "badge-medium" : "badge-low");
    tr.innerHTML = `
      <td>${h.id}</td>
      <td>${h.fase}</td>
      <td>${h.tema}</td>
      <td>${h.evidenciaCorporativa}</td>
      <td><span class="badge ${badgeColor}">${h.nivelRiesgo}</span></td>
      <td>${h.observacionTecnica}</td>
      <td>${h.recomendacion}</td>
    `;
    tbodyHallazgos.appendChild(tr);
  });

  document.getElementById("eval-calidad").innerText = "Suficiencia de datos bajo lineamientos GRI.";
  document.getElementById("eval-confianza").innerText = "Proporcionado bajo estándares internacionales ISAE 3000 por Deloitte.";
  document.getElementById("eval-correspondencia").innerText = "Coherencia en provisiones contables verificadas en notas.";
  document.getElementById("eval-conclusion").innerText = sostenibilidadData.evaluacionFinal.conclusion;
});