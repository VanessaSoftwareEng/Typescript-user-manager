# Sistema de Gestión de Usuarios

El proyecto implementa un módulo básico para la gestión de usuarios utilizando **TypeScript**. El objetivo principal es demostrar el uso de tipado estricto, interfaces y enumeraciones para garantizar la integridad de los datos dentro de la aplicación.

## 📋 Descripción

El sistema permite administrar un registro de usuarios en memoria, definidos por una estructura estricta (`interface`) y categorizados por roles (`enum`). Se incluyen funcionalidades para:

- **Registrar usuarios**: Validación de tipos de datos al momento de la creación.
- **Listar usuarios**: Visualización de la información almacenada en el sistema.
- **Control de Roles**: Uso de enumeraciones para restringir los roles a `ADMIN` y `CLIENTE`.

## 🛠️ Tecnologías

- **Lenguaje**: TypeScript
- **Entorno de Ejecución**: Node.js

## 🚀 Instalación y Ejecución

Siga los siguientes pasos para ejecutar el proyecto en su entorno local:

### 1. Prerrequisitos

Asegúrese de tener instalado Node.js y el compilador de TypeScript.

```bash
npm install -g typescript
```

### 2. Compilación

Compile el código fuente TypeScript (`.ts`) a JavaScript (`.js`):

```bash
tsc TypeScript.ts
```

### 3. Ejecución

Ejecute el archivo JavaScript generado:

```bash
node TypeScript.js
```

## 📂 Estructura del Proyecto

- `TypeScript.ts`: Código fuente con la lógica de negocio y definiciones de tipos.
- `TypeScript.js`: Archivo compilado listo para ejecución en Node.js.
