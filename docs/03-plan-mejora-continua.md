# 03 - Plan de mejora continua

La mejora continua significa reconocer que un proyecto puede funcionar, pero aún puede evolucionar. En esta tabla debes proponer mejoras futuras de forma clara y justificada.

## Tabla de mejoras

| Mejora propuesta | Problema que resuelve | Prioridad | Cómo se podría implementar | Beneficio esperado |
| :--- | :--- | :--- | :--- | :--- |
| **Implementar sistema de inicio de sesión (Autenticación)** | Cualquiera que entre a la URL puede ver y alterar los datos de los visitantes en el dashboard. | **Alta** | Integrando un servicio de autenticación como **Firebase Authentication** para validar credenciales antes de dar acceso a las vistas protegidas. | Garantizar la privacidad y seguridad de la información recolectada de los visitantes. |
| **Exportar reportes y registros a PDF o CSV** | Los administradores no pueden descargar la información para auditorías externas o análisis fuera de la plataforma. | **Media** | Utilizando librerías de JavaScript del lado del cliente como **jsPDF** para reportes visuales o **PapaParse** para la conversión rápida de JSON a archivos descargables de Excel/CSV. | Permitir la portabilidad de los datos y facilitar la toma de decisiones fuera del navegador. |
| **Migrar la base de datos a un entorno en la nube** | Al usar `JSON Server`, los datos se guardan de forma local en la máquina del desarrollador y no permiten un despliegue real en la web (Hosting). | **Media** | Transicionando el archivo `db.json` actual hacia una base de datos real como servicio (BaaS) utilizando **Firebase Firestore** o **Supabase**. | Permitir que la aplicación sea publicada en internet y que múltiples usuarios registren datos simultáneamente en tiempo real. |
| **Agregar filtros de búsqueda avanzados en la tabla** | Cuando la lista de visitantes crece demasiado, se vuelve lento y tedioso encontrar a una persona específica de forma manual. | **Baja** | Creando un campo de texto (input de búsqueda) en JavaScript con un evento `input` que filtre dinámicamente el arreglo de objetos JSON por nombre, cédula o correo. | Mejorar radicalmente la experiencia de usuario (UX) y la eficiencia del administrador al auditar grandes volúmenes de datos. |

---

## Reflexión

La mejora continua es el pilar fundamental del desarrollo de software porque la tecnología, las necesidades de los usuarios y las amenazas de seguridad nunca se quedan estáticas. Un proyecto de software jamás debe considerarse "completamente terminado"; siempre es un producto evolutivo. Diseñar una aplicación pensando en la mejora continua nos permite construir código limpio, modular y escalable, garantizando que el sistema pueda adaptarse a nuevos requerimientos, corregir vulnerabilidades a tiempo y seguir siendo útil, eficiente y seguro con el paso de los años.