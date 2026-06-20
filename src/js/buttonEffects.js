function actualizarCoordenadas(boton, evento) {
  const rect = boton.getBoundingClientRect();

  if (!rect.width || !rect.height) {
    return;
  }

  const x = ((evento.clientX - rect.left) / rect.width) * 100;
  const y = ((evento.clientY - rect.top) / rect.height) * 100;

  boton.style.setProperty('--mirror-x', `${Math.min(100, Math.max(0, x))}%`);
  boton.style.setProperty('--mirror-y', `${Math.min(100, Math.max(0, y))}%`);
}

function activarBoton(boton) {
  boton.dataset.mirrorBound = 'true';
  boton.style.setProperty('--mirror-x', '50%');
  boton.style.setProperty('--mirror-y', '50%');

  boton.addEventListener('pointerenter', (evento) => {
    boton.dataset.mirrorActive = 'true';
    actualizarCoordenadas(boton, evento);
  });

  boton.addEventListener('pointermove', (evento) => {
    if (boton.dataset.mirrorActive === 'true') {
      actualizarCoordenadas(boton, evento);
    }
  });

  boton.addEventListener('pointerleave', () => {
    boton.dataset.mirrorActive = 'false';
    boton.style.setProperty('--mirror-x', '50%');
    boton.style.setProperty('--mirror-y', '50%');
  });

  boton.addEventListener('focus', () => {
    boton.dataset.mirrorActive = 'true';
    boton.style.setProperty('--mirror-x', '50%');
    boton.style.setProperty('--mirror-y', '50%');
  });

  boton.addEventListener('blur', () => {
    boton.dataset.mirrorActive = 'false';
  });
}

export function activarEfectoEspejoBotones(selector = '.btn-mirror-ai') {
  document.querySelectorAll(selector).forEach((boton) => {
    if (boton.dataset.mirrorBound === 'true') {
      return;
    }

    activarBoton(boton);
  });
}
