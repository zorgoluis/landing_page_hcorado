# 🚀 Landing Page HCorado

[![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://react.dev/)
[![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)](https://firebase.google.com/)

Una landing page moderna y profesional desarrollada con React y Vite, diseñada para ofrecer una experiencia de usuario fluida y reactiva. Este proyecto integra herramientas avanzadas de UI y servicios externos para funcionalidad completa.

## ✨ Características Principales

*   **⚡ Rendimiento Ultra Rápido**: Impulsado por [Vite](https://vitejs.dev/) para tiempos de carga y desarrollo instantáneos.
*   **🎨 Diseño Elegante & Responsivo**: Interfaz construida con [Bootstrap](https://getbootstrap.com/) y CSS moderno, totalmente adaptada para móviles, tablets y escritorio.
*   **🗺️ Mapas Interactivos**: Integración de [Google Maps](https://visgl.github.io/react-google-maps/) para ubicación precisa y visualización dinámica.
*   **📩 Formulario de Contacto Funcional**: Envíos de correo en tiempo real impulsados por [EmailJS](https://www.emailjs.com/).
*   **🎞️ Animaciones Suaves**: Experiencia inmersiva con transiciones y animaciones de [Framer Motion](https://www.framer.com/motion/).
*   **🖼️ Galería Multimedia**: Carruseles táctiles y optimizados usando [Swiper](https://swiperjs.com/).

## 🛠️ Tecnologías Usadas

Este proyecto hace uso de un stack moderno y robusto:

*   **Core**: React v18, JavaScript (ES Modules)
*   **Estilos**: Bootstrap 5, React Bootstrap, CSS3
*   **Utilidades**: Bootstrap Icons
*   **Animaciones**: Framer Motion
*   **Servicios Externos**: Firebase, EmailJS, Google Maps Platform
*   **Despliegue**: GitHub Pages

## 🚀 Comenzando

Sigue estos pasos para ejecutar el proyecto en tu entorno local.

### Prerrequisitos

Asegúrate de tener instalado **Node.js** (versión recomendada 18+).

### Instalación

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/tu-usuario/landing-page-hcorado.git
    cd landing_page_hcorado
    ```

2.  Instala las dependencias:
    ```bash
    npm install
    ```

## 💻 Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

*   **`npm run dev`**: Inicia el servidor de desarrollo en modo local.
*   **`npm run build`**: Compila la aplicación para producción en la carpeta `dist`.
*   **`npm run preview`**: Vista previa local de la compilación de producción.
*   **`npm run lint`**: Ejecuta ESLint para analizar el código en busca de errores.
*   **`npm run deploy`**: Despliega la aplicación en GitHub Pages (requiere configuración previa).

## 📂 Estructura del Proyecto

```text
src/
├── assets/      # Imágenes, iconos y recursos estáticos
├── components/  # Componentes reutilizables de UI
├── pages/       # Vistas y páginas principales
├── services/    # Lógica de conexión con APIs (Firebase, EmailJS)
├── context/     # Contexto global de React (si aplica)
├── styles/      # Archivos CSS globales y temas
└── main.jsx     # Punto de entrada de la aplicación
```

## Comprobantes de pago

En `/#/facturacion` se requiere una foto de hasta 20 MB. El navegador debe poder
decodificarla. Se convierte a JPEG de hasta 2400 px por lado y 5 MB. La solicitud
guarda la ruta en `facturas/{id}.comprobanteRuta` después de subir la imagen.
En `/#/registros`, **Ver imagen** descarga el archivo con la sesión de Firebase.
Los ZIP de correo siguen en `facturas/`.

### Configuración previa al despliegue

1. Integrar este ejemplo dentro de `match /b/{bucket}/o` en las reglas existentes
   de Storage. El ejemplo presupone un atributo personalizado `admin` asignado
   desde un entorno de confianza. Sustituir esa condición por la autorización
   real del personal si es distinta. Revisar que otras reglas más amplias no
   concedan lectura pública, sobrescritura o borrado en esta carpeta.

   ```text
   match /comprobantes/{id}/pago.jpg {
     allow create: if id.matches('[a-zA-Z0-9]{20}')
                   && request.resource.size > 0
                   && request.resource.size <= 5 * 1024 * 1024
                   && request.resource.contentType == 'image/jpeg';
     allow get: if request.auth != null && request.auth.token.admin == true;
   }
   ```

2. En la condición existente de creación de `facturas/{id}` en Firestore, exigir
   también `request.resource.data.comprobanteRuta == 'comprobantes/' + id + '/pago.jpg'`.
   Esto valida la ruta. Para verificar la existencia y el contenido del archivo
   frente a clientes que eludan el formulario se necesita validación en servidor.
3. Combinar los orígenes de `cors.json` con los vigentes del bucket para permitir
   la lectura con `getBlob`. Confirmar el dominio de producción antes de aplicar.
4. La creación pública permite cargas fuera del formulario. Configurar protección
   contra abuso (por ejemplo, App Check) y supervisar el uso. Si falla Firestore
   después de la subida, puede quedar una foto sin solicitud. Limpiar desde un
   proceso privilegiado solo las fotos sin registro tras un periodo de gracia.

Probar en Android e iOS con cámara y galería, verificar que una carga denegada
no cree una factura y confirmar que solo el personal autorizado pueda ver la foto.

## Conservación de archivos

La regla de Cloud Storage en `storage-lifecycle.json` aplica a todos los objetos
de `facturas/` y `comprobantes/`, incluidos los existentes. Cada archivo queda
pendiente de eliminación al cumplir 90 días desde su creación en el bucket.
La limpieza es asíncrona. Los enlaces de correo dejan de funcionar al eliminar
el ZIP. Los datos de pacientes y solicitudes permanecen en Firestore.
La regla se administra en el bucket, independientemente del despliegue de React.

## 📄 Licencia

Distribuido bajo la licencia MIT.

---
Desarrollado con ❤️ por Luis Salgado
