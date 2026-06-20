## 2. Ajustes realizados

| Ajuste realizado | Archivo o sección modificada | Por qué fue necesario |
| :--- | :--- | :--- |
| **Limpieza y auditoría de vulnerabilidades npm** | Terminal del proyecto (`package.json` / `node_modules`) | Al ejecutar `npm install`, el sistema detectó 3 vulnerabilidades (1 moderada y 2 altas). Se corrigió usando `npm audit fix --force` para asegurar la estabilidad del entorno local. |
| **Implementación de Efecto Espejo IA en botones** | Archivos de estilos CSS (`css/estilos.css` o sección de estilos) | Se diseñó un efecto visual interactivo de reflejo tipo espejo animado para los botones principales, elevando la estética de la interfaz hacia una línea moderna y tecnológica asociada a la IA. |
| **Modularización y orden de scripts** | Carpeta `src/` o `js/` | Se estructuró el código separando la lógica del formulario, la configuración de los gráficos y las peticiones a la API para evitar un archivo colapsado y facilitar el mantenimiento del software. |

---

## 3. Pruebas realizadas después de los ajustes

| Prueba | Resultado esperado | Resultado obtenido | Evidencia |
| :--- | :--- | :--- | :--- |
| **Instalación inicial de dependencias** | Descarga e integración de los paquetes requeridos sin alertas críticas de seguridad. | Éxito. Entorno auditado y dependencias privadas actualizadas correctamente. | Archivo `image_86b727.png` en la carpeta de evidencias. |
| **Interactividad y Hover de Botones** | Que al pasar el cursor sobre los botones se active el reflejo dinámico y el brillo tipo espejo sin deformar el texto. | Éxito. El efecto visual responde fluidamente en el navegador, mejorando la experiencia visual del usuario (UX). | Vista de la interfaz corriendo en `http://localhost:5173`. |
| **Flujo Completo REST (POST/GET)** | El formulario envía el dato, JSON Server lo procesa, la tabla se actualiza y las gráficas se redibujan. | Éxito. Sincronización exacta en tiempo real entre el formulario, la base de datos local y el dashboard. | Datos guardados en `db.json` y reflejados en la aplicación. |