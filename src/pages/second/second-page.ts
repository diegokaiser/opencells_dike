import { html, LitElement } from 'lit';
import { PageController } from '@open-cells/page-controller';
import { customElement } from 'lit/decorators.js';

@customElement('clients-page')
export class ClientsPage extends LitElement {
  pageController = new PageController(this);

  protected createRenderRoot(): HTMLElement | DocumentFragment {
    return this;
  }

  // Presenta la página inicial de clientes; el listado y el CRUD se añadirán después.
  render() {
    return html`
      <button class="page-back" @click="${() => this.pageController.navigate('dashboard')}">Back to Dashboard</button>
      <h1>Clientes</h1>
      <p>Consulta y gestión de clientes. El listado y los formularios se incorporarán en próximos sprints.</p>
    `;
  }
}
