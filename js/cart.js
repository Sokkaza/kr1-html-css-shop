(() => {
  const storageKey = 'shop-project-cart';
  const products = window.ShopData.products;
  const productById = new Map(products.map((product) => [product.id, product]));
  const statusElements = document.querySelectorAll('[data-cart-status]');
  const countElements = document.querySelectorAll('.cart-count');
  let cart = readCart();

  function showStatus(message) {
    statusElements.forEach((element) => {
      element.textContent = message;
    });
  }

  function readCart() {
    try {
      const savedCart = window.localStorage.getItem(storageKey);

      if (!savedCart) {
        return [];
      }

      const parsedCart = JSON.parse(savedCart);
      if (!Array.isArray(parsedCart)) {
        throw new TypeError('Сохранённая корзина должна быть списком товаров.');
      }

      return parsedCart.map((item) => {
        if (
          !item ||
          !Number.isInteger(item.id) ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1 ||
          !productById.has(item.id)
        ) {
          throw new TypeError('В сохранённой корзине обнаружены некорректные данные.');
        }

        return { id: item.id, quantity: item.quantity };
      });
    } catch (error) {
      console.error('Не удалось загрузить корзину из localStorage:', error);
      showStatus('Не удалось загрузить сохранённую корзину. Начните добавлять товары заново.');
      return [];
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(cart));
      return true;
    } catch (error) {
      console.error('Не удалось сохранить корзину в localStorage:', error);
      showStatus('Корзина действует до закрытия страницы, но не удалось сохранить её в браузере.');
      return false;
    }
  }

  function getQuantity() {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }

  function getTotal() {
    return cart.reduce((total, item) => {
      const product = productById.get(item.id);
      const unitPrice = window.ShopUtils.calculateFinalPrice(
        product.price,
        product.discountPercent
      );
      return total + unitPrice * item.quantity;
    }, 0);
  }

  function updateCount() {
    countElements.forEach((element) => {
      element.textContent = String(getQuantity());
    });
  }

  function createActionButton(label, action, product) {
    const button = document.createElement('button');
    button.classList.add('button', 'button--secondary', 'cart-item__button');
    button.type = 'button';
    button.dataset.cartAction = action;
    button.dataset.productId = String(product.id);
    button.setAttribute('aria-label', `${label}: ${product.title}`);
    button.textContent = label;
    return button;
  }

  function renderCart() {
    const itemsList = document.querySelector('[data-cart-items]');
    const emptyState = document.querySelector('[data-cart-empty]');
    const summary = document.querySelector('[data-cart-summary]');

    updateCount();

    if (!itemsList || !emptyState || !summary) {
      return;
    }

    itemsList.replaceChildren();

    cart.forEach((item) => {
      const product = productById.get(item.id);
      const unitPrice = window.ShopUtils.calculateFinalPrice(
        product.price,
        product.discountPercent
      );
      const listItem = document.createElement('li');
      listItem.classList.add('cart-item');

      const title = document.createElement('h2');
      title.classList.add('cart-item__title');
      title.textContent = product.title;

      const unit = document.createElement('p');
      unit.textContent = `Цена за единицу: ${window.ShopUtils.formatPrice(unitPrice)}`;

      const lineTotal = document.createElement('p');
      lineTotal.textContent = `Сумма: ${window.ShopUtils.formatPrice(unitPrice * item.quantity)}`;

      const quantity = document.createElement('p');
      quantity.classList.add('cart-item__quantity');
      quantity.textContent = `Количество: ${item.quantity}`;

      const actions = document.createElement('div');
      actions.classList.add('cart-item__actions');

      if (product.isAvailable) {
        actions.append(createActionButton('− Уменьшить', 'decrease', product));
        actions.append(createActionButton('+ Увеличить', 'increase', product));
      }

      actions.append(createActionButton('Удалить', 'remove', product));
      listItem.append(title, unit, lineTotal, quantity, actions);
      itemsList.append(listItem);
    });

    const isEmpty = cart.length === 0;
    emptyState.hidden = !isEmpty;
    summary.hidden = isEmpty;

    const quantityOutput = document.querySelector('[data-cart-quantity]');
    const totalOutput = document.querySelector('[data-cart-total]');

    if (quantityOutput) {
      quantityOutput.value = String(getQuantity());
      quantityOutput.textContent = String(getQuantity());
    }

    if (totalOutput) {
      totalOutput.textContent = window.ShopUtils.formatPrice(getTotal());
    }
  }

  function addProduct(productId) {
    const product = productById.get(productId);

    if (!product) {
      showStatus('Не удалось добавить товар: товар не найден.');
      return;
    }

    if (!product.isAvailable) {
      showStatus(`${product.title} сейчас нет в наличии.`);
      return;
    }

    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id: productId, quantity: 1 });
    }

    const saved = saveCart();
    renderCart();
    if (saved) {
      showStatus(`Товар «${product.title}» добавлен в корзину.`);
    }
  }

  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add-to-cart]');
    if (addButton) {
      addProduct(Number(addButton.dataset.addToCart));
      return;
    }

    const actionButton = event.target.closest('[data-cart-action]');
    if (actionButton) {
      const productId = Number(actionButton.dataset.productId);
      const action = actionButton.dataset.cartAction;
      const item = cart.find((cartItem) => cartItem.id === productId);

      if (action === 'clear') {
        cart = [];
        const saved = saveCart();
        renderCart();
        if (saved) {
          showStatus('Корзина очищена.');
        }
        return;
      }

      if (!item) {
        return;
      }

      if (action === 'increase') {
        item.quantity += 1;
      } else if (action === 'decrease') {
        item.quantity -= 1;
        if (item.quantity === 0) {
          cart = cart.filter((cartItem) => cartItem.id !== productId);
        }
      } else if (action === 'remove') {
        cart = cart.filter((cartItem) => cartItem.id !== productId);
      }

      const saved = saveCart();
      renderCart();
      if (saved) {
        showStatus('Корзина обновлена.');
      }
    }
  });

  renderCart();
})();
