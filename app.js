const app = {
    init() {
        this.renderPerfil();
        this.renderMaterialidad();
        this.renderTabsNav();
        this.switchTab(sostenibilidadData.temasMateriales[0].id);
        this.renderTablaComparativa();
        this.renderAseguramiento();
        this.renderContrastacion();
        this.renderHallazgos("ALL");
        this.renderEvaluacionFinal();
    },
    renderPerfil() {
        const p = sostenibilidadData.perfilCaso;
        document.getElementById("meta-cards").innerHTML = `
            <div class="mini-card"><strong>Organización:</strong> ${p.organizacion}</div>
            <div class="mini-card"><strong>Sector:</strong> ${p.sector}</div>
            <div class="mini-card"><strong>Año:</strong> ${p.año}</div>
            <div class="mini-card"><strong>Estándar:</strong> ${p.estandar}</div>
            <div class="mini-card"><strong>Fuente Selección:</strong> ${p.fuenteSeleccion}</div>
            <div class="mini-card"><strong>Conflicto Asociado:</strong> ${p.conflictoAsociado}</div>
        `;
        document.getElementById("contexto-sintesis").innerHTML = `
            <h3>Síntesis del Caso y Justificación</h3>
            <p>${p.problemaJustificacion}</p>
            <p style="margin-top:8px;"><strong>Grupos de Interés:</strong> ${p.gruposInteres.join(", ")}</p>
        `;
    },
    renderMaterialidad() {
        const m = sostenibilidadData.materialidadGeneral;
        document.getElementById("materialidad-desc").innerText = m.descripcion + ` Enfoque: ${m.enfoque}`;
        document.getElementById("materialidad-buckets").innerHTML = `
            <div class="bucket"><h4>Materialidad de Impacto</h4><ul>${m.clasificacion.materialidadImpacto.map(i=>`<li>${i}</li>`).join('')}</ul></div>
            <div class="bucket"><h4>Doble Materialidad</h4><ul>${m.clasificacion.dobleMaterialidad.map(i=>`<li>${i}</li>`).join('')}</ul></div>
            <div class="bucket"><h4>Gestión Eficiente</h4><ul>${m.clasificacion.gestionEficiente.map(i=>`<li>${i}</li>`).join('')}</ul></div>
            <div class="bucket"><h4>Materialidad Financiera</h4><ul>${m.clasificacion.materialidadFinanciera.map(i=>`<li>${i}</li>`).join('')}</ul></div>
        `;
    },
    renderTabsNav() {
        document.getElementById("tabs-nav").innerHTML = sostenibilidadData.temasMateriales.map(t => `
            <button class="tab-btn" id="btn-${t.id}" onclick="app.switchTab('${t.id}')">${t.nombre}</button>
        `).join('');
    },
    switchTab(id) {
        document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
        document.getElementById(`btn-${id}`).classList.add("active");
        const t = sostenibilidadData.temasMateriales.find(tema => tema.id === id);
        
        document.getElementById("tab-active-content").innerHTML = `
            <h3 style="margin-top:10px;">${t.nombre}</h3>
            <p><strong>Razón de Selección:</strong> ${t.razonSeleccion}</p>
            <p><strong>Articulación con Estrategia:</strong> ${t.articulacionEstrategia}</p>
            <p><strong>Gestión Reportada:</strong> ${t.gestionReportada}</p>
            <div class="narrative-box">
                <h4>Indicadores y Desempeño</h4>
                <ul>
                    ${t.indicadores.map(i => `<li><strong>${i.codigo} - ${i.nombre}:</strong> ${i.detalle} <span class="badge ${i.cumplimiento.toLowerCase()}">${i.cumplimiento}</span></li>`).join('')}
                </ul>
            </div>
            <div class="grid-2" style="margin-top:15px;">
                <div class="alert-box" style="background:#fef2f2; border-left-color:var(--risk-high);">
                    <h4>Evaluación Crítica y Vacíos</h4>
                    <p>${t.evaluacionCritica}</p>
                    <p style="margin-top:5px; color:var(--risk-high);"><strong>Vacíos/Omisiones:</strong> ${t.vacios}</p>
                </div>
                <div class="alert-box" style="background:#f0fdf4; border-left-color:var(--risk-low);">
                    <h4>Recomendaciones</h4>
                    <p>${t.recomendacion}</p>
                </div>
            </div>
        `;
    },
    renderTablaComparativa() {
        document.getElementById("tabla-comparativa-body").innerHTML = sostenibilidadData.temasMateriales.map(t => `
            <tr>
                <td><strong>${t.nombre}</strong></td>
                <td>${t.articulacionEstrategia}</td>
                <td>${t.gestionReportada}</td>
                <td>${t.indicadores[0].codigo}</td>
                <td><span class="badge ${t.indicadores[0].cumplimiento.toLowerCase()}">${t.indicadores[0].cumplimiento}</span></td>
            </tr>
        `).join('');
    },
    renderAseguramiento() {
        const a = sostenibilidadData.aseguramiento;
        document.getElementById("aseguramiento-datos").innerHTML = `
            <h3>Auditor Externo: ${a.firma}</h3>
            <p><strong>Norma Aplicada:</strong> ${a.norma}</p>
            <p><strong>Tipo de Seguridad:</strong> ${a.tipoSeguridad}</p>
            <p><strong>Alcance declarado:</strong> ${a.alcance}</p>
        `;
        document.getElementById("aseguramiento-critica").innerHTML = `
            <h3>Evaluación Crítica de Aseguramiento</h3>
            <p>${a.evaluacionCritica}</p>
            <p><strong>Estructura Organizativa:</strong> ${a.roles}</p>
        `;
    },
    renderContrastacion() {
        const c = sostenibilidadData.contrastacionRealidad;
        document.getElementById("realidad-financiera").innerHTML = `
            <p><strong>Coincidencias:</strong> ${c.evidenciaFinanciera.coincidencias}</p>
            <p style="margin-top:8px;"><strong>Omisiones/Alertas:</strong> ${c.evidenciaFinanciera.omisiones}</p>
        `;
        document.getElementById("realidad-externa").innerHTML = `
            <p><strong>Fuentes Consultadas:</strong> ${c.evidenciaExterna.fuente}</p>
            <p><strong>Impactos Negativos Críticos:</strong></p>
            <ul>${c.evidenciaExterna.impactosNegativos.map(i => `<li>${i}</li>`).join('')}</ul>
            <p style="margin-top:8px;"><strong>Análisis de Fricción:</strong> ${c.evidenciaExterna.evaluacionFriction}</p>
        `;
    },
    renderHallazgos(filter) {
        const hList = filter === "ALL" ? sostenibilidadData.hallazgos : sostenibilidadData.hallazgos.filter(h => h.nivelRiesgo === filter);
        document.getElementById("tabla-hallazgos-body").innerHTML = hList.map(h => `
            <tr>
                <td>Fase ${h.fase}</td>
                <td><strong>${h.tema}</strong></td>
                <td>${h.tipo}</td>
                <td><span class="badge ${h.nivelRiesgo.toLowerCase()}">${h.nivelRiesgo}</span></td>
                <td>${h.observacion}</td>
                <td>${h.recomendacion}</td>
            </tr>
        `).join('');
    },
    renderEvaluacionFinal() {
        const e = sostenibilidadData.evaluacionFinal;
        document.getElementById("evaluacion-final-content").innerHTML = `
            <div class="grid-3" style="margin-bottom:15px;">
                <div class="mini-card" style="background:#ffffff;"><strong>Calidad Global:</strong> ${e.calidadInformacion}</div>
                <div class="mini-card" style="background:#ffffff;"><strong>Confianza del Tercero:</strong> ${e.confianzaAseguramiento}</div>
                <div class="mini-card" style="background:#ffffff;"><strong>Correspondencia con Entorno:</strong> ${e.correspondenciaRealidad}</div>
            </div>
            <p>${e.conclusionSintesis}</p>
        `;
    }
};
document.addEventListener("DOMContentLoaded", () => app.init());
