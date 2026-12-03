/*
 * Copyright 2024 Bilbao Vizcaya Argentaria, S.A.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { css } from 'lit';

export const styles = css`
  :host {
    display: flex;
    flex-direction: column;
    height: 100%;
    box-sizing: border-box;
    font-family: 'Archivo', sans-serif;
  }

  /* Organiza la cabecera y el cuerpo dentro del espacio disponible del componente. */
  .app-shell {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
  }

  /* Sitúa la navegación lateral junto al contenido y ocupa el espacio bajo la cabecera. */
  .app-body {
    display: flex;
    flex: 1;
    min-height: 0;
  }

  /* Aprovecha el ancho restante y distribuye el área de página y el pie en vertical. */
  .app-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
  }

  /* Reserva un ancho estable para la navegación en la distribución de escritorio. */
  .sidebar {
    box-sizing: border-box;
    flex: 0 0 15rem;
    padding: 1rem;
    border-right: 1px solid #d1d1d1;
  }

  /* Distribuye los destinos del menú sin alterar la navegación de cabecera. */
  .sidebar ul {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .sidebar a {
    display: block;
    padding: 0.75rem 1rem;
    color: #004481;
    text-decoration: none;
    border-radius: 0.375rem;
  }

  .sidebar a:hover {
    background: #eef4fa;
  }

  .sidebar a:focus-visible {
    outline: 2px solid #004481;
    outline-offset: 2px;
  }

  header {
    position: sticky;
    top: 0;
    display: flex;
    align-items: center;
    height: 4.5rem;
    padding: 0 1.5rem;
    background: #fff;
    border-bottom: 1px solid transparent;
    box-shadow: none;
    transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease;
    flex-shrink: 0;
    z-index: 4;
  }

  header.scrolled {
    border-bottom-color: #d1d1d1;
    box-shadow: 0 1px 5px 0 rgb(0 0 0 / 10%);
  }

  header nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  .brand-link {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
  }

  .brand-logo {
    height: 2rem;
    width: auto;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nav-links a {
    color: #1973b8;
    text-decoration: none;
    font-size: 1rem;
    font-weight: 500;
  }

  .nav-links a:hover {
    color: #004481;
  }

  main {
    flex: 1;
    position: relative;
    overflow: hidden;
  }

  main ::slotted(*) {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    visibility: hidden;
    overflow-y: auto;
  }

  main ::slotted([state='active']) {
    visibility: visible;
    animation: page-in 0.2s ease;
  }

  @keyframes page-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* En pantallas estrechas, coloca la navegación sobre el contenido sin ocultarla. */
  @media (max-width: 48rem) {
    .app-body {
      flex-direction: column;
    }

    .sidebar {
      flex: 0 0 auto;
      border-right: 0;
      border-bottom: 1px solid #d1d1d1;
    }

    .sidebar ul {
      flex-direction: row;
      flex-wrap: wrap;
    }
  }
`;
