import { html, LitElement, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import 'iconsax'

/**
 * Campo de búsqueda reutilizable.
 * Comunica cambios de texto sin conocer filtros ni servicios del CRM.
 *
 * @fires value-changed - Comunica cambios del usuario mediante detail: { value: string }.
 * No se emite cuando el consumidor asigna la propiedad value.
 */
@customElement('dike-search-field')
export class DikeSearchField extends LitElement {
  /** Texto actual del campo; asignarlo desde fuera no emite eventos de usuario. */
  @property({ type: String })
  value = '';

  /** Deshabilita la escritura y la acción de limpiar cuando vale true. */
  @property({ type: Boolean })
  disabled = false;

  /** Muestra la lupa decorativa; no modifica el nombre accesible del campo. */
  @property({ type: Boolean })
  icon = true;

  /** Ancho CSS solicitado, por ejemplo '14rem' o '100%'. */
  @property({ type: String })
  size = '100%';

  /** Etiqueta visible que identifica el propósito del campo. */
  @property({ type: String })
  label = 'Buscar';

  /** Pista opcional de escritura; no sustituye a la etiqueta. */
  @property({ type: String })
  placeholder = '';

  static styles = css`
    :host {
      display: block;
      max-width: 100%;
    }
    input {
      background: none;
      border: 0;
      box-sizing: border-box;
      display: block;
      flex: 1;
      font: inherit;
      margin: 0;
      min-width: 0;
      padding: 12px;
      width: 100%;
    }
    input[type='search']::-webkit-search-cancel-button {
      display: none;
    }
    input:focus-visible {
      outline: none;
    }
    input:-internal-autofill-selected {
      background-color: transparent !important;
    }
    /* Mantiene los controles alineados dentro del ancho configurado. */
    .control {
      align-items: center;
      border-color: #BEC8D0;
      border-style: solid;
      border-width: 1px;
      border-radius: 8px;
      box-sizing: border-box;
      color: #1D2630;
      cursor: text;
      display: inline-flex;
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.4375rem;
      padding-left: 14px;
      padding-right: 28px;
      position: relative;
      width: 100%;
    }
    .control iconsax-icon {
      font-size: initial;
      font-weight: initial;
      line-height: 0;
    }
    .control button {
      background: none;
      border: 0;
      cursor: pointer;
      height: 24px;
      margin: 0;
      padding: 0;
      position: absolute;
      right: 7px;
      width: 24px;
      transition: color 0.2s ease-in-out;
    }
    .control button:hover,
    .control button:focus-visible {
      color: #dc2626;
    }
    .control button:focus-visible {
      outline: none;
    }
    .control:focus-within {
      border-color: #1973b8;
      box-shadow: 0 0 0 2px rgb(25 115 184 / 18%);
    }
    .control[data-without-icon] {
      padding-left: 0;
    }
  `

  /** Notifica el valor actual únicamente como resultado de una interacción del usuario. */
  private notifyValueChanged(): void {
    this.dispatchEvent(
      new CustomEvent<{ value: string }>('value-changed', {
        detail: { value: this.value }, // transporta el dato
        bubbles: true,                 // permite que el evento se propague hacia arriba
        composed: true,                // permite que el evento atraviese Shadow DOM
      })
    )
  }

  /** Sincroniza el valor público con la edición nativa antes de comunicar el cambio. */
  private handleInput(event: Event): void {
    const input = event.currentTarget as HTMLInputElement;
    this.value = input.value;
    this.notifyValueChanged();
  }

  /** Limpia un campo habilitado, notifica el cambio y devuelve el foco para seguir escribiendo. */
  private handleClear(): void {
    if (this.disabled || this.value === '') return;

    this.value = '';
    this.notifyValueChanged();

    // Mantiene la continuidad de escritura cuando desaparece el botón de limpiar.
    this.renderRoot.querySelector<HTMLInputElement>('#search-input')?.focus();
  }

  /** Aplica el ancho configurado sin permitir que supere el contenedor. */
  protected updated(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has('size')) {
      this.style.width = this.size;
    }
  }

  // La asociación nativa proporciona nombre accesible y enfoque al pulsar la etiqueta.
  render() {
    return html`
      <label for="search-input">${this.label}</label>
      <div class="control" ?data-without-icon=${!this.icon}>
        ${this.icon
          ? html`
            <iconsax-icon
              name="search-normal"
              type="bulk"
              size="20"
              aria-hidden="true"
            ></iconsax-icon>
          `
          : null}
        <input
          id="search-input"
          type="search"
          .value="${this.value}"
          placeholder="${this.placeholder}"
          ?disabled="${this.disabled}"
          @input=${this.handleInput}
        />
        ${this.value !== ''
          ? html`
              <button
                type="button"
                ?disabled="${this.disabled}"
                @click=${this.handleClear}
                aria-label="Limpiar búsqueda"
              >
                <iconsax-icon
                  name="close-circle"
                  type="bulk"
                  size="24"
                  aria-hidden="true"
                ></iconsax-icon>
              </button>
            `
          : null}
      </div>
    `
  }
}
