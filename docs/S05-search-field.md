# S05 — Campo de búsqueda reutilizable

## Resultado

Se incorpora dike-search-field, construido con Lit e integrado en Clientes.
Recoge texto y permite limpiarlo; todavía no filtra datos.

## Contrato y decisiones

- Propiedades públicas: value, label, placeholder, disabled, icon y size.
- size acepta un ancho CSS, limitado por el espacio disponible.
- value-changed comunica el nuevo texto mediante event.detail.value.
- Las asignaciones externas a value no emiten el evento.
- La página conserva el texto de búsqueda en su estado reactivo.
- El componente no depende de OpenCells ni conoce el backend.
- Los iconos utilizan la dependencia oficial iconsax@0.1.1.

## Limitaciones pendientes

Iconsax requiere una exclusión del preprocesado de Vite en desarrollo.
Su integración se ha comprobado también en producción local.

La selección de recursos y las condiciones para una futura distribución
independiente siguen pendientes, según el README del componente.

## Comprobaciones realizadas

- La etiqueta enfoca el campo.
- Escritura, pegado y limpieza comunican el nuevo valor.
- Las asignaciones externas actualizan el campo sin emitir value-changed.
- Limpiar devuelve el foco al input.
- disabled impide editar y limpiar, y retira ambos controles del recorrido Tab.
- La lupa puede ocultarse y su ausencia ajusta el espaciado inicial.
- El ancho funciona con 14rem y 100%, también a 375 px.
- El foco es visible y el botón se activa con teclado.
- Compilación y previsualización completadas correctamente.
- Los iconos se muestran sin errores de carga en producción local.
