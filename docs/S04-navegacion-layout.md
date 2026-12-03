# S04 — Páginas, navegación y estructura compartida

## Resultado

La aplicación dispone de dashboard en `/` y clientes en `/clients`,
con navegación compartida mediante enlaces y navegación programática.

El layout reúne cabecera, navegación lateral, contenido de página
proyectado mediante slot y pie.

## Decisiones y aprendizaje

- El layout organiza las zonas compartidas sin duplicarlas en cada página.
- El nombre de ruta utilizado por navigate es distinto de su path.
- El nombre de component coincide con el elemento personalizado registrado.
- CSS Flexbox distribuye el cuerpo y el área de contenido.

## Adaptación provisional

En pantallas pequeñas, el menú se coloca sobre el contenido.
El lateral contraíble a iconos y su apertura mediante hamburguesa
se implementarán en una entrega posterior.

## Comprobaciones realizadas

- Navegación entre Dashboard y Clientes mediante enlaces y botones.
- Enlaces accesibles con Tab y activables con Enter, con foco visible.
- Recarga directa en `#!/clients`.
- Cabecera, navegación y pie compartidos entre páginas.
- Distribución comprobada a 375 px sin desplazamiento horizontal.
- Compilación con `npm run build` completada correctamente.
- Previsualización local comprobada sin errores en consola.
- `git diff --check` sin incidencias.
