<h1>Box Gaming</h1>

<h3>¿Qué es Box Gaming?</h3>
<p>Box Gaming nace como una plataforma web dedicada a organizar y presentar catálogos de videojuegos en una interfaz oscura, clara y fácil de navegar. Permite a los usuarios explorar títulos filtrados por categoría, revisar su descripción, estudio desarrollador y enlaces oficiales, además de contar con herramientas de gestión en tiempo real para mantener el catálogo siempre actualizado.</p>

<br>

<h3>Tecnologías Utilizadas</h3>

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat&logo=bootstrap&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=MongoDB&logoColor=white)
![Express](https://img.shields.io/badge/Express-0A0A0A?style=flat&logo=Express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=React&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat&logo=Node.js&logoColor=white)

<h3>Herramientas Utilizadas</h3>

![Photoshop](https://img.shields.io/badge/Photoshop-31A8FF?style=flat&logoColor=white)
![Illustrator](https://img.shields.io/badge/Illustrator-FF9A00?style=flat&logoColor=white)

<br>

---

<br>

<h3>Funcionalidades</h3>

  <ul>
    <li>
      <h3>1 . Usuarios</h3>
      <ul>
          <li>Registro de usuarios.</li>  
          <li>Inicio y cierre de sesión.</li>  
          <li>Autenticación mediante JSON Web Tokens (JWT).</li>  
          <li>Contraseñas protegidas mediante encriptación con bcrypt.</li>  
          <li>Roles de usuario y administrador.</li>  
      </ul>
    </li>
    <li>
      <h3>2 . Juegos</h3>
      <ul>
          <li>Visualización del catálogo.</li>  
          <li>Filtrado de juegos por categoría.</li>  
          <li>Listado de todos los juegos.</li>  
          <li>Creación de juegos.</li>  
          <li>Edición de juegos.</li>  
          <li>Eliminación de juegos.</li>  
      </ul>
    </li>
    <li>
      <h3>3 . Categorías</h3>
      <ul>
          <li>Listado de categorías.</li>  
          <li>Creación de categorías.</li>  
          <li>Edición de categorías.</li>  
          <li>Eliminación de categorías.</li>  
          <li>Relación entre videojuegos y categorías.</li>  
      </ul>
    </li>
  </ul>

  <br>
  
  ---
  
  <br>

  <h3>Estructura del proyecto</h3>
  <p>El proyecto se encuentra dividido en dos partes principales:</p>

  <ul>
    <li>
      <h3>1 . Backend (back)</h3>
      <p>Desarrollado con Node.js, Express y MongoDB. Se encarga de proporcionar la API REST, gestionar los datos, validar las solicitudes y controlar la autenticación y autorización de los usuarios.</p>
      <ul>
          <li>api/controllers: controladores de usuarios, videojuegos y categorías.</li>  
          <li>api/routes: rutas de la API REST.</li>  
          <li>config: configuración de la conexión con MongoDB.</li>  
          <li>middlewares: autenticación, autorización y validación de datos.</li>  
          <li>schemas: esquemas de validación con Zod.</li>  
          <li>services: lógica para trabajar con las colecciones de MongoDB.</li>  
      </ul>
    </li>
    <li>
      <h3>2 . Frontend (front)</h3>
      <p>Desarrollado con React. Se encarga de mostrar la interfaz y comunicarse con el backend mediante solicitudes HTTP.</p>
      <ul>
          <li>src/components: componentes reutilizables.</li>  
          <li>src/context: manejo del estado de sesión.</li>  
          <li>src/pages: páginas de la aplicación.</li>  
          <li>src/schemas: validaciones del frontend.</li>  
          <li>src/services: servicios para consumir la API.</li>  
      </ul>
    </li>
  </ul>

  <br>
  
  ---
  
  <br>

  <h3>Instalación y ejecución</h3>

  <ul>
    <li>
      <h3>1 . Preparar el entorno de desarrollo</h3>
      <p>Instalar los siguientes programas:</p>
      <ul>
          <li>Node.js y npm.</li>  
          <li>Visual Studio Code.</li>  
          <li>MongoDB Atlas o una instancia de MongoDB.</li>  
      </ul>
    </li>
    <li>
      <h3>2 . Clonar el repositorio</h3>
      <pre><code>git clone https://github.com/martin-davinci/TP2-APP-HIBRIDAS.git</code></pre>
      <p>Ingresar a la carpeta del proyecto.</p>
    </li>
    <li>
      <h3>3 . Instalar dependencias</h3>
      <p>El proyecto está dividido en dos carpetas, por lo que es necesario instalar las dependencias de ambas partes.</p>
      <h4>Backend:</h4>
      <pre><code>cd back
npm install</code></pre>
      <h4>Frontend:</h4>
      <p>Abrir otra terminal:</p>
      <pre><code>cd front
npm install</code></pre>
    </li>
    <li>
      <h3>4 . Configurar las variables de entorno</h3>
      <p>Dentro de la carpeta back, crear un archivo .env y configurar las siguientes variables:</p>
      <pre><code>MONGO_URI=TU_URI_DE_MONGODB
JWT_SECRET=TU_CLAVE_SECRETA
PORT=3333</code></pre>
      <p>La variable MONGO_URI contiene la dirección de conexión a MongoDB y JWT_SECRET se utiliza para generar los tokens de autenticación.</p>
      <p>Dentro de la carpeta front, crear un archivo .env:</p>
    </li>
    <li>
      <h3>5 . Ejecutar el proyecto</h3>
      <p>Iniciar el backend: Desde la carpeta back</p>
      <pre><code>npm run dev</code></pre>
      <p>El servidor estará disponible en: http://localhost:3333</p>
      <p>Iniciar el frontend: Desde la carpeta front, en otra terminal</p>
      <pre><code>npm run dev</code></pre>
      <p>La aplicación estará disponible en: http://localhost:5173</p>
    </li>
  </ul>

  <br>
  
  ---
  
  <br>

  <h3>Base de datos</h3>
  <p>El proyecto utiliza MongoDB como sistema de almacenamiento NoSQL, con las siguientes colecciones:</p>
  <ul>
      <li>usuarios: almacena los datos de los usuarios y sus roles.</li>
      <li>juegos: almacena la información de los videojuegos.</li>
      <li>categorias: almacena las categorías disponibles.</li>
  </ul>
  <p>Cada videojuego se relaciona con una categoría mediante el campo categoriaId, que almacena el ObjectId del documento correspondiente en la colección categorias.</p>

  <br>
  
  ---
  
  <br>

  <h3>Crear un usuario administrador</h3>
  <p>Para asignar permisos de administrador, se debe modificar el campo rol del usuario correspondiente en la colección usuarios de MongoDB, estableciendo su valor en admin.</p>
  
<br>

---
