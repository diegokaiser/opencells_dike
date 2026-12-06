import { html, LitElement } from 'lit';
import { PageController } from '@open-cells/page-controller';
import { customElement, state } from 'lit/decorators.js';
import '../../components/atoms/dike-search-field/dike-search-field.js';

@customElement('clients-page')
export class ClientsPage extends LitElement {
  /** Texto de búsqueda que la página utilizará para filtrar clientes. */
  @state()
  private searchText = '';

  pageController = new PageController(this);

  protected createRenderRoot(): HTMLElement | DocumentFragment {
    return this;
  }

  /** Conserva el valor comunicado por el campo sin acoplarlo al filtrado. */
  private handleSearchChange(event: CustomEvent<{ value: string }>): void {
    this.searchText = event.detail.value;
  }

  // Presenta la página inicial de clientes; el listado y el CRUD se añadirán después.
  render() {
    return html`
      <button class="page-back" @click="${() => this.pageController.navigate('dashboard')}">Back to Dashboard</button>
      <dike-search-field
        .icon=${false}
        size="100%"
        label="Buscar clientes"
        placeholder="Escriba nombre, email o teléfono"
        .value=${this.searchText}
        @value-changed=${this.handleSearchChange}
      ></dike-search-field>
      <h1>Clientes</h1>
      <p>Consulta y gestión de clientes. El listado y los formularios se incorporarán en próximos sprints.</p>
    `;
  }
}
