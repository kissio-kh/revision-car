# RevisionCar

Aplicación web en español para registrar y consultar vehículos.

## Funciones

- Pantalla de inicio con acceso a las acciones principales.
- Formulario para registrar matrícula, marca, modelo y año.
- Lista de vehículos almacenados en el navegador mediante `localStorage`.
- Eliminación de vehículos registrados.
- Diseño responsive y accesible.

## Desarrollo

```bash
npm install
npm run dev
```

## Compilación

```bash
npm run build
npm run lint
```

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
