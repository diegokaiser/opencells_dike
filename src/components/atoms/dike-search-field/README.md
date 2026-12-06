# dike-search-field

Campo de búsqueda construido con Lit. Recoge texto y comunica cambios;
no filtra colecciones ni consulta servicios.

## Propiedades

| Propiedad   | Tipo    | Valor inicial | Propósito                                         |
| ----------- | ------- | ------------- | ------------------------------------------------- |
| value       | string  | ''            | Texto actual del campo.                           |
| label       | string  | 'Buscar'      | Etiqueta visible y nombre accesible.              |
| placeholder | string  | ''            | Pista opcional de escritura.                      |
| disabled    | boolean | false         | Deshabilita el campo y la limpieza.               |
| icon        | boolean | true          | Muestra la lupa decorativa.                       |
| size        | string  | '100%'        | Ancho CSS solicitado, limitado por el contenedor. |

## Evento

`value-changed` comunica `{ value: string }` mediante `event.detail`.
Se emite al escribir, pegar o limpiar; burbujea y atraviesa Shadow DOM.

Asignar `value` desde fuera actualiza el campo sin emitir este evento.

## Limitaciones pendientes

El build incluye todas las categorías de Iconsax, aunque el navegador
carga los recursos por categoría según su uso. En la prueba realizada,
el manifiesto y la categoría essential transfirieron aproximadamente 119 kB.

Antes de publicar componentes independientes, evaluaremos una integración
más selectiva y verificaremos las condiciones aplicables a redistribuir
los iconos. Por ahora se conserva la dependencia oficial sin extraer SVG.
