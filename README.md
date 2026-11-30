# OpenCells Dike

## Descripción

Proyecto de aprendizaje para construir una plantilla de interfaz CRM/SaaS
con OpenCells y Web Components, tomando Able Pro como referencia visual.

## Estado actual

En desarrollo. Disponemos de una base mínima de OpenCells con dos páginas
y navegación, construida con Lit y TypeScript.

Se han comprobado el arranque en desarrollo, la navegación y la compilación
con su previsualización local. Los módulos del CRM todavía no están implementados.

## Entorno de desarrollo

Herramientas disponibles al iniciar el proyecto; no representan requisitos mínimos.

- macOS y terminal Warp.
- Node.js: 22.17.1.
- npm: 10.9.2.
- pnpm: 11.10.0.
- Git: 2.50.1.

## Ejecución local

Desde la raíz del proyecto, instala las dependencias registradas en el lockfile:

```bash
npm ci
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre la dirección local indicada en el terminal. Para detener el servidor,
pulsa Ctrl+C.

## Compilación y previsualización

```bash
npm run build
npm run preview
```

`build` comprueba TypeScript y genera la aplicación en `dist/`.
`preview` vuelve a compilar y sirve el resultado para revisarlo localmente;
no es un servidor de producción.
