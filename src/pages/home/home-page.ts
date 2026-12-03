import { html, LitElement } from 'lit';
import { PageController } from '@open-cells/page-controller';
import { customElement } from 'lit/decorators.js';

// @ts-ignore
@customElement('home-page')
export class HomePage extends LitElement {
  pageController = new PageController(this);

  protected createRenderRoot(): HTMLElement | DocumentFragment {
    // @ts-ignore
    return this;
  }

  render() {
    // Presenta el dashboard inicial sin métricas hasta disponer de datos del CRM.
    return html`
      <p class="pretitle">OPENCELLS DIKE</p>
      <h1>Dashboard</h1>
      <p>Vista general del CRM. Los indicadores y gráficos se incorporarán en próximos sprints.</p>
      <div class="features">
        <button class="btn" @click="${() => this.pageController.navigate('clients')}">Continue exploring</button>
      </div>
    `;
  }
}
