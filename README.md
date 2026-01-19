# 💻 Frontend - Portal de Gestión de Usuarios y Proyectos

Este es el cliente de la aplicación, desarrollado con **React** y **Vite**. La interfaz permite a los usuarios gestionar sus proyectos y ofrece un panel administrativo exclusivo para gestionar la base de usuarios del sistema.

## ✨ Funcionalidades

* **Autenticación Completa**: Registro e inicio de sesión con validación de credenciales.
* **Panel de Administración**: Vista protegida con tabla de usuarios, disponible solo para roles `ADMIN`.
* **Gestión de Usuarios**: Funcionalidad para visualizar y eliminar usuarios directamente desde la interfaz.
* **Seguridad por Roles**: Protección de rutas para evitar que usuarios normales accedan a funciones administrativas.
* **Diseño Responsivo**: Interfaz optimizada para diferentes tamaños de pantalla.

## 🛠️ Tecnologías Utilizadas

* **React**: Biblioteca principal para la interfaz de usuario.
* **Vite**: Herramienta de construcción rápida para el desarrollo.
* **Axios**: Cliente HTTP para el consumo de la API del Backend.
* **React Router Dom**: Gestión de navegación y rutas protegidas.
* **CSS Local**: Estilos personalizados siguiendo una estética profesional y limpia.

## 📋 Requisitos Previos

* [Node.js](https://nodejs.org/) (v18 o superior)
* El repositorio del **Backend** debe estar configurado y en ejecución (local o en la nube).

## ⚙️ Instalación y Configuración

1.  **Clona el repositorio:**
    ```bash
    git clone [https://github.com/TU_USUARIO/TU_REPOSITORIO_FRONT.git](https://github.com/TU_USUARIO/TU_REPOSITORIO_FRONT.git)
    cd TU_REPOSITORIO_FRONT
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Configura la URL de la API:**
    Busca tu configuración de Axios (ej. `src/api/axios.ts`) y asegúrate de apuntar a la URL correcta:
    ```typescript
    // Para desarrollo local:
    baseURL: 'http://localhost:3000/api'
    ```

4.  **Ejecuta el proyecto en desarrollo:**
    ```bash
    npm run dev
    ```

## 🚀 Despliegue

Este frontend está listo para ser desplegado en plataformas como **Vercel** o **Netlify**. 
Al desplegar, asegúrate de configurar las variables de entorno si tu proyecto las requiere para la URL de la API.

---
Desarrollado por Brayan Stiven Carvajal Hernandez - 2026