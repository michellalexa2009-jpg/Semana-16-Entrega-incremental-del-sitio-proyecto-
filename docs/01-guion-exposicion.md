# 01 - Guion de exposición del proyecto final

Usa esta guía para preparar tu exposición. No tienes que leerla palabra por palabra, pero sí debes comprender cada punto.

## 1. Saludo e introducción

- **Nombre del estudiante o equipo:** Everaldy Ayala Usuga (junto a mis compañeros de equipo Alejandra Valencia y Alejandro Velázquez).
- **Nombre del proyecto:** Semana 16 - Proyecto Final: Exposición Técnica de Mejora Continua.
- **Duración estimada de la exposición:** 7 a 10 minutos.

Frase de inicio sugerida:

> Buenos días. Hoy vamos a presentar nuestro proyecto web final, explicar su objetivo, demostrar su funcionamiento, justificar las decisiones técnicas tomadas y proponer mejoras para una siguiente versión.

---

## 2. Problema o necesidad

Responde:

- **¿Qué problema o necesidad atiende el proyecto?**  
  En la gestión de procesos, el registro de datos suele hacerse de forma desordenada y sin validación estricta, lo que genera información corrupta o incompleta. Este proyecto centraliza y valida los datos para asegurar la optimización de los procesos.
- **¿Quiénes podrían beneficiarse de esta solución?**  
  Administradores de sistemas, equipos que auditan la calidad de la información y cualquier organización que necesite registrar visitas asegurando la integridad de los datos.
- **¿Por qué es importante resolver esa necesidad?**  
  Porque los datos mal ingresados quitan tiempo y provocan análisis erróneos. Asegurar la calidad del dato desde el formulario garantiza que las métricas finales sean reales y útiles.

---

## 3. Objetivo del proyecto

Escribe el objetivo principal.

> El objetivo de este proyecto es construir una plataforma web interactiva que automatice el registro y la validación de visitantes, garantizando la integridad de los datos mediante almacenamiento local y APIs simuladas, transformando esa información en métricas visuales para la toma de decisiones dentro de un marco de mejora continua.

---

## 4. Tecnologías utilizadas

Explica qué herramientas usaste y para qué.

| Tecnología | Explicación breve para la exposición |
| :--- | :--- |
| **HTML** | Estructura base semántica del proyecto y organización de las vistas. |
| **CSS** | Diseño moderno, limpio y completamente adaptable a pantallas móviles y de escritorio. |
| **JavaScript** | Manejo de la lógica de validación de datos, eventos de usuario y renderizado dinámico. |
| **Vite** | Entorno de desarrollo rápido para compilar el proyecto en tiempo real en el puerto 5173. |
| **JSON Server** | Base de datos simulada a través de una API REST local (`localhost:3001`) para la persistencia. |
| **Bootstrap** | Framework de estilos para maquetar la interfaz de forma rápida y responsive. |
| **SweetAlert2** | Ventanas emergentes y alertas interactivas para una mejor experiencia de usuario. |
| **Chart.js** | Librería gráfica para transformar los datos en un dashboard dinámico en tiempo real. |

---

## 5. Demostración funcional

Durante la demostración muestra:

1. **La página principal:** Interfaz de bienvenida estructurada con Bootstrap y menú de navegación de la aplicación.
2. **El formulario de visitantes:** Vista donde capturamos los datos requeridos.
3. **La validación de un dato incorrecto:** Intento de envío vacío o con formato erróneo para mostrar cómo JavaScript y SweetAlert2 bloquean la acción.
4. **El registro de un visitante correcto:** Llenado exitoso y visualización de la alerta de confirmación.
5. **La tabla con datos guardados:** Visualización de la actualización de la lista dinámicamente en pantalla sin recargar.
6. **La API de JSON Server en `localhost:3001/visitantes`:** Demostración en vivo de que el backend simulado mantiene almacenados los datos enviados.
7. **El dashboard con métricas y gráfico:** Renderizado en tiempo real de los datos mediante las gráficas de Chart.js.
8. **La sección de mejora continua:** Panel dedicado a la documentación, optimización técnica y filosofía del proyecto.

---

## 6. Pruebas realizadas

Explica al menos tres pruebas.

| Prueba | Qué querías comprobar | Resultado |
| :--- | :--- | :--- |
| **Validación de Formularios** | Que el sistema rechace correos sin formato válido (`@`) o campos obligatorios vacíos. | **Exitosa.** SweetAlert2 frena el flujo y alerta al usuario. No viajan datos sucios. |
| **Persistencia de Datos** | Que al registrar un visitante y refrescar el navegador, la información no se pierda. | **Exitosa.** El servidor local responde a métodos POST y GET manteniendo los datos intactos. |
| **Reactividad del Dashboard** | Que al insertar un nuevo registro, los gráficos de Chart.js cambien automáticamente. | **Exitosa.** El script vuelve a leer el JSON actualizado y redibuja las gráficas al instante. |

---

## 7. Errores corregidos

Menciona errores o ajustes realizados.

| Error o ajuste | Cómo lo corregiste | Evidencia |
| :--- | :--- | :--- |
| **Advertencias de seguridad en dependencias npm** | Se ejecutó el comando `npm audit fix --force` para limpiar las vulnerabilidades críticas del entorno local. | Captura de consola en limpio tras la instalación de paquetes en **image_86b727.png**. |
| **Error HTTP 404 de favicon en la consola** | El navegador arrojaba un aviso al no encontrar el icono por defecto. Se agregó `<link rel="icon" href="data:,">` en el `<head>`. | Consola de desarrollo sin errores en **image_54d902.png**. |

---

## 8. Decisiones técnicas

Explica por qué tomaste decisiones como usar Bootstrap, JSON Server o Chart.js.

- **Bootstrap:** Nos permitió ahorrar tiempo de maquetación y garantizar un diseño responsive y homogéneo en todas las vistas sin necesidad de escribir cientos de líneas de CSS personalizado.
- **JSON Server:** Brinda un entorno de API REST idéntico a un backend real en producción sin añadir la complejidad técnica de desplegar bases de datos robustas en fases tempranas.
- **Chart.js:** Es la herramienta más ligera y eficiente para inyectar analíticas y paneles de control directamente desde el frontend sin saturar la carga de la página.

---

## 9. Plan de mejora continua

Presenta tres mejoras futuras con prioridad.

1. **Prioridad Alta:** Implementación de un sistema de login y autenticación para restringir el acceso al panel administrativo y las métricas.
2. **Prioridad Media:** Incorporación de descargas automatizadas de reportes en PDF integrando herramientas como `jsPDF` en el historial de visitantes.
3. **Prioridad Baja:** Migrar la API REST local a un servicio real en la nube como Firebase para permitir el despliegue funcional en producción web.

---

## 10. Cierre

Frase sugerida:

> Este proyecto me permitió comprender que una entrega final no depende solo de que el código funcione, sino también de probar, documentar, explicar y proponer mejoras. Muchas gracias por su atención.