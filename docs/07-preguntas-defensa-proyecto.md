# 07 - Preguntas para defensa del proyecto

Prepara respuestas claras para estas preguntas. Te ayudarán a defender tu proyecto durante la exposición.

### 1. ¿Qué problema resuelve tu proyecto?
Centraliza y automatiza el registro de visitantes en una plataforma organizada. Resuelve el problema común de la captura desordenada o corrupta de datos mediante un sistema de validación estricta en el frontend, garantizando que la información almacenada sea limpia, útil y fácil de auditar en tiempo real a través de un dashboard.

### 2. ¿Para qué tipo de usuarios fue pensado?
Está pensado para dos tipos de perfiles: los **visitantes**, quienes se encuentran con un formulario web intuitivo, rápido y con un diseño estético moderno; y los **administradores o analistas de procesos**, quienes acceden a las métricas del dashboard para evaluar el comportamiento de los registros sin tener que leer archivos de texto planos.

### 3. ¿Cuál es la funcionalidad más importante?
La sincronización reactiva en tiempo real. En el momento en que se registra un visitante de forma correcta, la aplicación procesa el envío mediante peticiones HTTP, actualiza la tabla de datos en pantalla de inmediato y recalcula de forma automática las métricas visuales de los gráficos de Chart.js sin necesidad de reiniciar o recargar manualmente el navegador.

### 4. ¿Por qué usaste Vite?
Porque ofrece un entorno de desarrollo ultra rápido en comparación con herramientas tradicionales. Su compilación instantánea (Hot Module Replacement) en el puerto `5173` nos permitió ver reflejado cada cambio de diseño o lógica al segundo, optimizando drásticamente los tiempos de desarrollo y la estructura final del proyecto.

### 5. ¿Por qué usaste JSON Server?
Porque necesitábamos simular de manera fiel el comportamiento de una API REST real con persistencia de datos (métodos `GET`, `POST`, `DELETE`). En lugar de montar un backend robusto desde cero en esta fase técnica, `JSON Server` nos dio una base de datos funcional en el puerto `3001` leyendo y escribiendo directamente sobre un archivo local `db.json`.

### 6. ¿Por qué usaste Bootstrap?
Para asegurar una maquetación ágil, limpia y estandarizada. Su sistema de rejillas (grids) y componentes preestilizados nos permitieron garantizar un diseño profesional y completamente responsive, logrando que la plataforma se adapte con total fluidez tanto a pantallas de escritorio como a dispositivos móviles.

### 7. ¿Cómo validas los datos del formulario?
Utilizando lógica nativa de JavaScript interceptando el evento `submit`. Se aplican condicionales estructurados para verificar que ningún campo obligatorio se envíe vacío y se usan expresiones regulares para comprobar que el correo tenga una estructura válida (como la presencia del `@`). Si algo está mal, se frena el flujo y se le notifica amigablemente al usuario con ventanas de SweetAlert2.

### 8. ¿Cómo sabes que los datos se guardan correctamente?
Porque realizamos una doble verificación técnica. Primero, visualmente en la aplicación al ver cómo el nuevo registro se añade dinámicamente a la tabla HTML. Segundo, a nivel de red, inspeccionando el estado de la petición HTTP (código 201 Created) y comprobando que el nuevo objeto JSON con sus respectivas propiedades haya sido escrito de forma permanente dentro del archivo `db.json`.

### 9. ¿Qué evidencias demuestran que probaste el proyecto?
Contamos con una carpeta de evidencias técnicas documentadas en el repositorio. Entre ellas destacan la captura de la instalación inicial limpia de dependencias npm libre de alertas de seguridad (`image_86b727.png`) y el estado de la consola de desarrollo en el navegador web corriendo en vivo de forma estable.

### 10. ¿Qué error fue el más difícil de corregir?
El reto más interesante no fue un error de código, sino la gestión de la arquitectura del entorno de desarrollo. Controlar la ejecución simultánea de los scripts del servidor de Vite y del backend simulado con JSON Server requirió entender muy bien la consola técnica. Además, ajustar los detalles visuales de la interfaz —como pulir el efecto espejo interactivo en los botones para que respondiera fluidamente al cursor sin sobrecargar la renderización— requirió varias pruebas minuciosas de CSS.

### 11. ¿Qué decisión técnica consideras más importante?
La separación modular de los archivos JavaScript. Aislar las responsabilidades del código (un archivo encargado de las peticiones de la API, otro para la lógica de los gráficos de Chart.js y otro para las validaciones del formulario) evitó el código espagueti. Esto permitió que el mantenimiento del sistema fuera ordenado, escalable y muy fácil de depurar ante cualquier falla.

### 12. ¿Cómo organizaste los archivos del proyecto?
Seguimos una arquitectura limpia y modular estándar en desarrollo frontend. En la raíz se encuentran los archivos esenciales de configuración (`package.json`, `db.json`, `index.html`), las carpetas `docs` y `evidencias` para el control de calidad, y dentro del directorio de código fuente (`src/` o `js/`) separamos rigurosamente las hojas de estilos CSS de los scripts lógicos de JavaScript para mantener el orden.

### 13. ¿Cómo mejorarías la accesibilidad del sitio?
Implementaría mejores prácticas de accesibilidad web (WAI-ARIA) añadiendo atributos `aria-label` descriptivos en los inputs del formulario y en los botones dinámicos con efecto espejo. También aseguraría que el contraste de color cumpla con los estándares internacionales de la WCAG y garantizaría que toda la interfaz sea navegable al 100% utilizando únicamente el teclado (tecla Tabulador).

### 14. ¿Qué harías si tuvieras que convertir este proyecto en una aplicación real?
El primer paso sería migrar el entorno local de `JSON Server` hacia un backend en la nube con una base de datos escalable en producción (como Firebase Firestore, Supabase o una API propia en Node.js/PostgreSQL). Luego, añadiría un sistema de autenticación seguro (JWT o Login con Firebase) para proteger las métricas administrativas e implementaría un hosting automatizado en plataformas como Vercel o Netlify.

### 15. ¿Qué aprendiste sobre mejora continua?
Aprendí que el desarrollo de software es un proceso cíclico y evolutivo; un proyecto nunca está "terminado" de forma absoluta. Lograr que una aplicación funcione es solo la primera capa. La verdadera calidad de un desarrollador se demuestra al auditar las dependencias del entorno, optimizar la experiencia visual de los componentes (como los botones), limpiar advertencias innecesarias en la consola y dejar una documentación técnica impecable que permita al software seguir creciendo de forma segura en el futuro.