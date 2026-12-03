(() => {
  function getValidationMessage(field) {
    if (field.validity.valueMissing) {
      return field.type === 'checkbox'
        ? 'Необходимо дать согласие.'
        : 'Заполните это поле.';
    }

    if (field.validity.typeMismatch && field.type === 'email') {
      return 'Введите корректный адрес электронной почты.';
    }

    if (field.validity.patternMismatch) {
      return 'Проверьте формат телефона: +7 (900) 000-00-00.';
    }

    if (field.validity.tooShort) {
      return `Введите не менее ${field.minLength} символов.`;
    }

    return 'Проверьте значение этого поля.';
  }

  function getErrorElement(field) {
    const container = field.closest('.order-form__field');
    if (!container) {
      return null;
    }

    let error = container.querySelector(`[data-field-error="${field.id}"]`);
    if (!error) {
      error = document.createElement('p');
      error.classList.add('order-form__error');
      error.dataset.fieldError = field.id;
      error.id = `${field.id}-error`;
      error.setAttribute('aria-live', 'polite');
      container.append(error);
    }

    return error;
  }

  function clearFieldError(field) {
    field.removeAttribute('aria-invalid');
    const container = field.closest('.order-form__field');
    const error = container && container.querySelector(`[data-field-error="${field.id}"]`);
    if (error) {
      error.textContent = '';
      const describedBy = new Set(
        (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean)
      );
      describedBy.delete(error.id);
      if (describedBy.size > 0) {
        field.setAttribute('aria-describedby', Array.from(describedBy).join(' '));
      } else {
        field.removeAttribute('aria-describedby');
      }
    }
  }

  function validateField(field) {
    const error = getErrorElement(field);
    const isValid = field.checkValidity();

    if (!error) {
      return isValid;
    }

    if (isValid) {
      clearFieldError(field);
      return true;
    }

    field.setAttribute('aria-invalid', 'true');
    error.textContent = getValidationMessage(field);

    const describedBy = new Set((field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
    describedBy.add(error.id);
    field.setAttribute('aria-describedby', Array.from(describedBy).join(' '));
    return false;
  }

  document.querySelectorAll('form[data-validate]').forEach((form) => {
    const fields = Array.from(form.elements).filter((field) => field.willValidate);
    const selectedProductInput = form.querySelector('[name="selected-product"]');
    const productId = new URLSearchParams(window.location.search).get('product');
    const selectedProduct = productId && window.ShopData
      ? window.ShopData.products.find((product) => String(product.id) === productId)
      : null;
    const status = form.closest('dialog')
      ? document.querySelector('#success-message')
      : form.parentElement.querySelector('[data-form-status]');

    if (selectedProductInput && selectedProduct) {
      selectedProductInput.value = selectedProduct.title;
    }

    fields.forEach((field) => {
      field.addEventListener('input', () => {
        if (field.checkValidity()) {
          clearFieldError(field);
        }
      });

      field.addEventListener('change', () => {
        if (field.checkValidity()) {
          clearFieldError(field);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalidField = null;
      fields.forEach((field) => {
        if (!validateField(field) && !firstInvalidField) {
          firstInvalidField = field;
        }
      });

      if (firstInvalidField) {
        firstInvalidField.focus();
        return;
      }

      if (status) {
        status.textContent = 'Заявка проверена. В демонстрационной версии она не отправляется на сервер.';
        status.hidden = false;
      }

      form.reset();
      fields.forEach(clearFieldError);

      const dialog = form.closest('dialog');
      if (dialog && dialog.open) {
        dialog.close();
      }
    });
  });
})();
