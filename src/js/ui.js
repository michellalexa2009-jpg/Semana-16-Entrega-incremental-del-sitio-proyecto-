export function renderVisitantes(visitantes, onDelete) {
  const tabla = document.getElementById('tablaVisitantes');
  const formateador = new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  if (!visitantes.length) {
    tabla.innerHTML = '<tr><td colspan="4" class="text-center py-4 text-muted">Aun no hay registros.</td></tr>';
    return;
  }

  tabla.innerHTML = visitantes.map((visitante) => `
    <tr>
      <td>
        <strong class="d-block">${visitante.nombre}</strong>
        <small class="text-muted d-block">${formateador.format(new Date(visitante.fecha))}</small>
      </td>
      <td><span class="badge rounded-pill bg-success-subtle text-success-emphasis">${visitante.interes}</span></td>
      <td class="text-break">${visitante.correo}</td>
      <td>
        <button class="btn btn-sm btn-outline-danger btn-mirror-ai" data-delete="${visitante.id}" aria-label="Eliminar registro de ${visitante.nombre}" title="Eliminar registro">
          <i class="bi bi-trash" aria-hidden="true"></i>
        </button>
      </td>
    </tr>
  `).join('');

  tabla.querySelectorAll('[data-delete]').forEach((boton) => {
    boton.addEventListener('click', () => onDelete(boton.dataset.delete));
  });
}

export function renderMejoras(mejoras) {
  const contenedor = document.getElementById('listaMejoras');

  if (!mejoras.length) {
    contenedor.innerHTML = '<div class="col-12"><div class="p-4 rounded-4 border bg-white text-muted text-center shadow-sm">Todavia no hay mejoras registradas.</div></div>';
    return;
  }

  contenedor.innerHTML = mejoras.map((mejora) => `
    <div class="col-md-6">
      <article class="card card-mejora h-100 shadow-sm border-0">
        <div class="card-body">
          <div class="d-flex flex-wrap gap-2 mb-3">
            <span class="badge rounded-pill text-bg-success">${mejora.prioridad}</span>
            <span class="badge rounded-pill bg-dark-subtle text-dark">${mejora.area}</span>
            <span class="badge rounded-pill text-bg-light text-secondary border">${mejora.estado}</span>
          </div>
          <h4 class="h6 fw-bold">${mejora.titulo}</h4>
          <p class="small text-muted mb-1">Area: ${mejora.area}</p>
          <p class="mb-0">${mejora.descripcion}</p>
        </div>
      </article>
    </div>
  `).join('');
}
