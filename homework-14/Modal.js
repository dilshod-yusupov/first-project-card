export class Modal {
  constructor(modalId, buttonId, shouldCloseOnOverlay = false) {
    this.modal = document.getElementById(modalId);
    this.openButton = document.getElementById(buttonId);
    this.closeButton = this.modal.querySelector('.modal-close-button');
    this.overlay = document.getElementById('overlay');

    this.shouldCloseOnOverlay = shouldCloseOnOverlay;

    this.handleOverlayClick = this.close.bind(this);

    this.initOpen();
    this.initClose();
  }

  open() {
    if (this.isOpen()) {
      return;
    }

    this.modal.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');

    if (this.shouldCloseOnOverlay) {
      this.overlay.addEventListener('click', this.handleOverlayClick);
    }
  }

  close() {
    if (!this.isOpen()) {
      return;
    }

    this.modal.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');

    this.overlay.removeEventListener('click', this.handleOverlayClick);
  }

  isOpen() {
    return this.modal.classList.contains('modal-showed');
  }

  initOpen() {
    this.openButton.addEventListener('click', () => {
      this.open();
    });
  }

  initClose() {
    this.closeButton.addEventListener('click', () => {
      this.close();
    });
  }
}