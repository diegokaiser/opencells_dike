# S02 — Análisis de Able Pro y fundamentos de OpenCells

## Responsabilidades tecnológicas

- Web Components: base estándar para crear elementos personalizados
  con propiedades, métodos y eventos públicos.
- Lit: facilita implementar componentes mediante propiedades reactivas
  y plantillas que actualizan su presentación.
- OpenCells: gestiona la navegación entre páginas y ofrece comunicación
  mediante canales.

Los componentes visuales reutilizables se construirán inicialmente con Lit.
Añadiremos integración con OpenCells cuando exista una necesidad concreta
de navegación o comunicación mediante canales.

## Uso de Able Pro como referencia

Se han ejecutado las versiones example y seed para comparar su alcance.
Ambas comparten la estructura principal; example incluye más demostraciones
y dependencias que seed.

Utilizaremos example como referencia principal de composición visual
e interacciones, y seed para contrastar la base reducida.

Las convenciones de Next.js y los componentes React de Material UI
no se trasladarán directamente a OpenCells. Implementaremos nuestros
componentes con Lit, tomando decisiones según las necesidades del proyecto.

El código y los recursos de Able Pro permanecerán fuera del repositorio público.

## Componentes reutilizables

Los componentes recibirán configuración mediante propiedades públicas
y comunicarán las interacciones del usuario mediante eventos documentados.

Un input podrá recoger valores, aplicar validaciones genéricas y mostrar
mensajes proporcionados desde fuera. No conocerá URLs del backend
ni reglas específicas de clientes o facturas.

La página coordinará la persistencia y proporcionará los estados de espera,
error o éxito que el componente necesite representar.

Desarrollaremos inicialmente los componentes dentro de la aplicación.
Su posterior extracción a una biblioteca distribuida por npm se apoyará
en contratos públicos independientes del CRM y de OpenCells.

## OpenCells y el ecosistema Cells de BBVA

No asumiremos que los paquetes, herramientas y APIs del ecosistema Cells
de BBVA están disponibles o son intercambiables con los de OpenCells.
Verificaremos cada integración en su documentación oficial.

Los Data Managers (DMs) sirven como referencia para separar el acceso
a datos de la interfaz. Todavía no hemos decidido si esa responsabilidad
se implementará con módulos JavaScript o componentes no visuales.

Distribuir una pieza mediante npm no exige que sea un Web Component
ni que dependa de OpenCells.
