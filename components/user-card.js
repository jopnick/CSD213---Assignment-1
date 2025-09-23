    import { LitElement, html, css, nothing } from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';

    export class UserCard extends LitElement {
      static properties = {
        user: { type: Object }
      }
      static styles = css`
        :host {
            --border-colour: #dedede;
            --fill-colour: #fafafa;
            --body-padding: .5em;
        }
        .card {
            0border: 1px solid var(--border-colour);
            border-radius: .5em;
            margin: 1em;
        }
        .card .header {
            background-color: var(--border-colour);
            border-radius-top-left: .5em;
            border-radius-top-right: .5em;
            padding: var(--body-padding)
        }
        .card .body {
            padding: var(--body-padding)
        }
      `;
      render() {
        return typeof(this.user) !== 'undefined' && typeof(this.user) != 'null'
        ? html`
            <div class="card">
                <div class="header">
                    <h3><!-- this.user.name should go here!--></h3>
                </div>
                <div class="body">
                    <p>ID: <!-- user Id goes here should go here!--></p>
                    <p class="label">Email: ${ this.user?["email"]} <!-- user email should go here!--></p>
                    <slot></slot>
                </div>
            </div>
            `
        : nothing;
      }
    }