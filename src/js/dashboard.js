import Chart from 'chart.js/auto';

let grafico;

export function actualizarMetricas({ visitantes, mejoras, pruebas }) {
  document.getElementById('totalVisitantes').textContent = visitantes.length;
  document.getElementById('totalMejoras').textContent = mejoras.length;
  document.getElementById('totalPruebas').textContent = pruebas.length;
}

export function renderGraficoIntereses(visitantes) {
  const canvas = document.getElementById('graficoIntereses');
  const conteo = visitantes.reduce((acc, visitante) => {
    acc[visitante.interes] = (acc[visitante.interes] || 0) + 1;
    return acc;
  }, {});

  const labels = Object.keys(conteo);
  const data = Object.values(conteo);
  const mostrarVacio = labels.length === 0;
  const datasetData = mostrarVacio ? [0] : data;
  const datasetLabels = mostrarVacio ? ['Sin registros'] : labels;
  const palette = ['#135d32', '#198754', '#2ca66b', '#4cc38a', '#f7c948', '#0f6f41'];
  const backgroundColor = datasetData.map((_, indice) => palette[indice % palette.length]);

  if (grafico) grafico.destroy();

  grafico = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: datasetLabels,
      datasets: [{
        label: 'Visitantes por interes',
        data: datasetData,
        backgroundColor,
        borderRadius: 14,
        borderSkipped: false,
        barPercentage: 0.72,
        categoryPercentage: 0.72,
        maxBarThickness: 54
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(9, 40, 24, 0.96)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          padding: 12,
          cornerRadius: 12
        }
      },
      layout: {
        padding: {
          top: 8
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: '#42524a',
            font: {
              weight: '600'
            }
          }
        },
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0,
            color: '#42524a',
            font: {
              weight: '600'
            }
          },
          grid: {
            color: 'rgba(19, 93, 50, 0.08)'
          }
        }
      }
    }
  });
}
