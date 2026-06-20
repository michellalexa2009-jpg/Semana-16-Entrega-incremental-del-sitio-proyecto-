# 02 - Decisiones técnicas del proyecto

Argumentar una decisión técnica significa explicar por qué elegiste una herramienta, estructura o solución. No escribas solo que usaste algo; explica por qué fue útil.

## Tabla de decisiones

| Decision técnica | Por qué la tomé | Beneficio para el proyecto | Evidencia o archivo relacionado |
| :--- | :--- | :--- | :--- |
| **Usar Vite** | Para contar con un entorno de desarrollo moderno que compila código en tiempo real (HMR) de forma ultra rápida. | Ahorró tiempo al recargar los cambios instantáneamente en el puerto `5173` y optimizó el empaquetado final del frontend. | `package.json` y archivo de configuración `vite.config.js`. |
| **Usar JSON Server** | Para simular un backend real con una API REST funcional sin invertir tiempo extra en configurar bases de datos complejas en esta fase. | Permitió realizar peticiones HTTP reales (`GET`, `POST`) y garantizar la persistencia de los visitantes en un archivo local. | `db.json` corriendo localmente en el puerto `3001`. |
| **Usar Bootstrap** | Para agilizar la maquetación visual de la interfaz utilizando un sistema de rejilla (grid) y componentes listos. | Garantizó que la aplicación sea completamente responsive (adaptable a móviles y pantallas grandes) con un diseño homogéneo. | Enlaces CDN o imports en `index.html` / `main.js`. |
| **Usar Bootstrap Icons** | Para complementar la interfaz gráfica con iconografía limpia, estandarizada y ligera sin cargar imágenes pesadas. | Mejoró la experiencia de usuario (UX) al identificar visualmente campos del formulario, secciones del menú y acciones. | Clases `<i class="bi bi-...">` en los archivos HTML. |
| **Usar SweetAlert2** | Para reemplazar las alertas nativas del navegador (`alert()`), que interrumpen el flujo y tienen un diseño obsoleto. | Elevó la estética de la app ofreciendo ventanas emergentes elegantes, animadas y claras al confirmar registros o advertir errores. | Funciones de validación en los scripts de JavaScript. |
| **Usar Chart.js** | Para transformar los datos planos del servidor JSON en información estadística visualmente digerible. | Permitió crear un dashboard analítico interactivo que refleja las métricas del proyecto en tiempo real mediante gráficos de barras o pasteles. | Panel de reportes / Sección del Dashboard en el script encargado de analítica. |
| **Separar archivos JavaScript** | Para evitar tener un único archivo gigante (código espagueti) que fuera difícil de leer, mantener o depurar. | Facilitó la organización del código aplicando modularidad: la lógica del formulario, de las gráficas y de la API están aisladas. | Estructura de carpetas dentro de `src/` o `js/` (ej. `api.js`, `charts.js`, `main.js`). |
| **Crear validaciones en formulario** | Para asegurar la integridad y la calidad de la información antes de que sea procesada o enviada al backend. | Evitó que se guarden registros vacíos, nombres falsos o correos sin formato (`@`), bloqueando los datos "sucios" desde el frontend. | Bloques condicionales (`if/else`) y expresiones regulares en la lógica de envío del formulario. |
| **Crear carpeta de evidencias** | Para documentar visualmente el proceso de control de calidad, aseguramiento del entorno y solución de errores técnicos. | Facilitó la presentación del proyecto ante los evaluadores, demostrando que la consola de desarrollo se mantiene limpia y auditada. | Imágenes de soporte técnico adjuntas en la documentación (ej. `image_86b727.png`, `image_54d902.png`). |
| **Crear plan de mejora continua** | Para dejar claro que el software es un producto evolutivo y que el equipo entiende el ciclo de vida del desarrollo. | Demostró madurez técnica al priorizar los siguientes pasos lógicos (como meter un Login real o exportar reportes en PDF). | Sección final del guion y conclusiones del proyecto en el repositorio. |

---

## Preguntas de apoyo (Resumen de defensa para la exposición)

* **¿Qué pasaría si no hubieras tomado estas decisiones?** El proyecto habría tardado el doble en maquetarse, la consola estaría llena de alertas amarillas y rojas, y si el usuario ingresaba un correo inválido, la base de datos se habría llenado de registros basura. Además, sin la separación de archivos, encontrar un error para corregirlo en vivo habría sido sumamente caótico.

