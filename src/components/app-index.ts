import { startApp } from '@open-cells/core';
import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { ElementController } from '@open-cells/element-controller';
import { routes } from '../router/routes.js';
import { styles } from './app-index.css.js';

startApp({
  routes,
  mainNode: 'app-content',
});

@customElement('app-index')
export class AppIndex extends LitElement {
  elementController = new ElementController(this);

  static styles = styles;

  render() {
    // Mantiene la estructura compartida y proyecta en el slot la página activa.
    return html`
      <div class="app-shell">
        <header>
          <nav>
            <a class="brand-link" href="/">
              <img class="brand-logo" src="https://www.opencells.dev/images/logo.svg" alt="Open Cells" />
            </a>
            <ul class="nav-links">
              <li><a href="https://www.opencells.dev/docs/index.html" target="_blank" rel="noopener">Docs</a></li>
              <li><a href="https://github.com/BBVA/open-cells" target="_blank" rel="noopener">GitHub</a></li>
            </ul>
          </nav>
        </header>
        <div class="app-body">
          <div class="sidebar">
            <nav aria-label="Navegación principal">
              <ul>
                <li><a href="#!/">Dashboard</a></li>
                <li><a href="#!/clients">Clientes</a></li>
              </ul>
            </nav>
          </div>
          <div class="app-content">
            <main role="main" tabindex="-1">
              <slot></slot>
            </main>
            <footer>OpenCells Dike</footer>
          </div>
        </div>
      </div>
    `;
  }
}
