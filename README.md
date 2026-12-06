# OpenCells Dike

## Descripción

Proyecto de aprendizaje para construir una plantilla de interfaz CRM/SaaS
con OpenCells y Web Components, tomando Able Pro como referencia visual.

## Estado actual

En desarrollo. Disponemos de páginas iniciales de Dashboard y Clientes,
con navegación y una estructura compartida de cabecera, menú y pie.

La distribución se adapta a pantallas pequeñas mediante un menú superior
provisional. El lateral contraíble y su apertura con hamburguesa están pendientes.

Se han comprobado la navegación, el uso del menú con teclado, la compilación
y la previsualización local. El CRUD, la autenticación y las métricas
todavía no están implementados.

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

## Iconos e integración

Utiliza `iconsax@0.1.1` para la lupa y el botón de limpiar.
El módulo registra el elemento personalizado `iconsax-icon`.

Los iconos gratuitos se cargan mediante peticiones a un manifiesto
y archivos JSON por categoría, servidos desde los recursos del paquete.
No requieren una clave ni consultas a los servidores de Iconsax.

En esta aplicación, Vite necesita excluir `iconsax` del preprocesado
mediante `optimizeDeps.exclude`. Se ha comprobado su funcionamiento
tanto en desarrollo como en la previsualización del build.

La futura publicación como paquete npm deberá verificar también
la distribución de esos recursos y documentar la configuración
que necesiten las aplicaciones consumidoras.

Clientes incorpora un campo de búsqueda reutilizable con propiedades públicas,
eventos de cambio, limpieza, iconos y soporte de teclado.
El campo todavía no filtra datos.
