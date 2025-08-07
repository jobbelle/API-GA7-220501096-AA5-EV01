Servicio Web de Registro e Inicio de Sesión
Evidencia GA7-220501096-AA5-EV01
Tecnologías usadas: HTML, CSS, JavaScript, Node.js, Express y JSON.

📌 Introducción
Este proyecto corresponde a la evidencia práctica solicitada en la formación del SENA, en la cual se implementa un servicio web funcional que permite el registro e inicio de sesión de usuarios, simulando un entorno real de autenticación básica. Se utilizaron herramientas modernas como Node.js, el framework Express, y almacenamiento de usuarios en un archivo users.json. La comunicación entre el frontend y backend se realizó a través de endpoints RESTful, permitiendo pruebas desde Postman y ejecución en un navegador.

🎯 Objetivos
Aplicar conocimientos en desarrollo backend utilizando Node.js y Express.

Crear endpoints que permitan el registro e inicio de sesión de usuarios.

Realizar pruebas de funcionalidad utilizando Postman.

Conectar formularios HTML con los endpoints mediante JavaScript.

Comprobar la validación de credenciales y el manejo básico de errores

/mi-proyecto/
│
├── public/
│   ├── css/
│   │   └── styles-login.css
│   ├── js/
│   │   └── login.js
│   ├── login.html
│   └── register.html
│
├── server/
│   ├── users.json
│   └── index.js
│
├── .gitignore
├── README.md
├── package.json
└── package-lock.json


🚀 Cómo ejecutar el proyecto
Clona el repositorio.

Ejecuta npm install para instalar las dependencias.

Ejecuta node server/index.js para iniciar el servidor.

Accede desde el navegador a http://localhost:3000/register.html o login.html.

| Método | Endpoint        | Descripción                |
| ------ | --------------- | -------------------------- |
| POST   | `/api/register` | Registra un nuevo usuario. |
| POST   | `/api/login`    | Inicia sesión del usuario. |


🧪 Pruebas realizadas
Las pruebas se realizaron desde Postman y el navegador web. Se verificaron los siguientes escenarios:

✔️ Registro exitoso de usuario.

✔️ Inicio de sesión con credenciales válidas.

❌ Inicio de sesión con contraseña incorrecta.

❌ Inicio de sesión con usuario inexistente.

✔️ Navegación a la interfaz de inicio de sesión (login.html).

Capturas de pantalla:
Estructura de carpetas y archivos del proyecto.

Servidor corriendo en consola (Servidor ejecutándose en el puerto 3000).

Registro exitoso desde Postman (/api/register).

Inicio de sesión correcto desde Postman (/api/login).

Mensaje de error por contraseña incorrecta.

Vista del formulario de login desde navegador.

📌 Conclusión
El desarrollo de este proyecto permitió fortalecer las habilidades en la construcción de servicios web básicos, el uso de endpoints RESTful y el manejo de datos desde el backend con JavaScript. Además, se consolidó la capacidad para estructurar un proyecto funcional utilizando buenas prácticas y herramientas de desarrollo modernas.