(() => {
  const productDetail = document.querySelector('[data-product-detail]');
  const product = productDetail;
  const errorMessage = document.querySelector('[data-product-error]');

  if (!productDetail || !window.ShopData || !window.ShopUtils) {
    return;
  }

  const requestedId = new URLSearchParams(window.location.search).get('id');
  const selectedProduct = requestedId
    ? window.ShopData.products.find((item) => String(item.id) === requestedId)
    : window.ShopData.products[0];

  if (!selectedProduct) {
    product.hidden = true;
    if (errorMessage) {
      errorMessage.textContent = 'Товар не найден. Вернитесь в каталог и выберите другой товар.';
      errorMessage.hidden = false;
    }
    document.querySelectorAll(
      '[data-product-characteristics], [data-product-reviews], [data-product-faq]'
    ).forEach((section) => {
      section.hidden = true;
    });
    return;
  }

  const finalPrice = window.ShopUtils.calculateFinalPrice(
    selectedProduct.price,
    selectedProduct.discountPercent
  );
  const image = product.querySelector('[data-product-image]');
  const badge = product.querySelector('[data-product-badge]');
  const oldPrice = product.querySelector('[data-product-old-price]');
  const addButton = product.querySelector('[data-add-to-cart]');

  product.querySelector('[data-product-title]').textContent = selectedProduct.title;
  product.querySelector('[data-product-description]').textContent = selectedProduct.description;
  product.querySelector('[data-product-price]').textContent = window.ShopUtils.formatPrice(finalPrice);

  if (image) {
    image.src = selectedProduct.image;
    image.alt = selectedProduct.title;
    if (selectedProduct.imageSrcSet) {
      image.srcset = selectedProduct.imageSrcSet;
    } else {
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
    }
  }

  if (badge) {
    badge.hidden = selectedProduct.discountPercent === 0;
  }

  if (oldPrice) {
    oldPrice.hidden = selectedProduct.discountPercent === 0;
    oldPrice.textContent = window.ShopUtils.formatPrice(selectedProduct.price);
  }

  if (addButton) {
    addButton.dataset.addToCart = String(selectedProduct.id);
    addButton.disabled = !selectedProduct.isAvailable;
    addButton.textContent = selectedProduct.isAvailable ? 'Добавить в корзину' : 'Нет в наличии';
  }

  const breadcrumb = document.querySelector('[data-product-breadcrumb]');
  if (breadcrumb) {
    breadcrumb.textContent = selectedProduct.title;
  }

  const availability = document.querySelector('[data-product-availability]');
  if (availability) {
    availability.textContent = window.ShopUtils.getProductStatus(selectedProduct);
  }

  const orderLink = document.querySelector('[data-product-order-link]');
  if (orderLink) {
    orderLink.href = `order.html?product=${encodeURIComponent(selectedProduct.id)}`;
  }

  const category = document.querySelector('[data-product-category]');
  if (category) {
    category.textContent = window.ShopData.categoryNames[selectedProduct.category];
  }

  ['connection', 'feature', 'weight', 'power'].forEach((property) => {
    const cell = document.querySelector(`[data-product-${property}]`);
    if (cell) {
      cell.textContent = selectedProduct[property];
    }
  });

  const tablePrice = document.querySelector('[data-product-table-price]');
  if (tablePrice) {
    tablePrice.textContent = window.ShopUtils.formatPrice(finalPrice);
  }

  const tableAvailability = document.querySelector('[data-product-table-availability]');
  if (tableAvailability) {
    tableAvailability.textContent = window.ShopUtils.getProductStatus(selectedProduct);
  }

  document.title = `${selectedProduct.title} — ShopProject`;
})();
