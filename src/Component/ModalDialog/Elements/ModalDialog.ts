/**
 * Modal Dialog
 */

export default class ModalDialog extends HTMLElement {
  connectedCallback(): void {
    if (this.close) {
      this.close.addEventListener("click", this.handleClose)
    }

    if (this.heading) {
      this.dialog.ariaLabelledByElements = [this.heading]
    }
  }

  handleClose = (): void => {
    this.dialog.close()
  }

  get close(): HTMLButtonElement | null {
    return this.querySelector(".mx-modal-dialog__close")
  }

  get dialog(): HTMLDialogElement | null {
    const dialog: HTMLDialogElement | null = this.querySelector("dialog")
    if (!dialog) {
      throw new Error(`${this.localName} must contain a <dialog> element.`)
    }
    return dialog
  }

  get heading(): HTMLHeadingElement | null {
    return this.querySelector("h1, h2, h3, h4, h5, h6")
  }
}

if (!customElements.get("mx-modal-dialog")) customElements.define("mx-modal-dialog", ModalDialog)

declare global {
  interface HTMLElementTagNameMap {
    "mx-modal-dialog": ModalDialog
  }
}
