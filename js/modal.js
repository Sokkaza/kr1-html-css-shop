(() => {
  const dialog = document.querySelector('#order-dialog');
  const closeButton = document.querySelector('#close-order-dialog');
  const selectedProductInput = document.querySelector('#selected-product');

  if (!dialog || !closeButton || !selectedProductInput) {
    return;
  }

  document.querySelectorAll('[data-product]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedProductInput.value = button.dataset.product;

      if (!dialog.open) {
        dialog.showModal();
      }

      dialog.querySelector('input:not([type="hidden"])')?.focus();
    });
  });

  closeButton.addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
})();
