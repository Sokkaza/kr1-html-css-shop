(() => {
  const grid = document.querySelector('[data-catalog-grid]');
  const searchInput = document.querySelector('#catalog-search');
  const categorySelect = document.querySelector('#catalog-category');
  const sortSelect = document.querySelector('#catalog-sort');
  const resultsElement = document.querySelector('[data-catalog-results]');
  const emptyState = document.querySelector('[data-catalog-empty]');
  const filtersForm = searchInput && searchInput.closest('form');

  if (!grid || !searchInput || !categorySelect || !sortSelect || !resultsElement || !emptyState) {
    return;
  }

  const products = window.ShopData.products;
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  if (products.some((product) => product.category === requestedCategory)) {
    categorySelect.value = requestedCategory;
  }

  function createProductCard(product) {
    const card = document.createElement('article');
    card.classList.add('product-card');
    card.dataset.productId = String(product.id);

    if (!product.isAvailable) {
      card.classList.add('product-card--unavailable');
    }

    if (product.discountPercent > 0) {
      card.classList.add('product-card--discount');
      const badge = document.createElement('span');
      badge.classList.add('product-card__badge');
      badge.textContent = `Скидка ${product.discountPercent}%`;
      card.append(badge);
    }

    const image = document.createElement('img');
    image.classList.add('product-card__image');
    image.src = product.image;
    image.alt = product.title;
    image.width = 480;
    image.height = 480;
    image.loading = 'lazy';

    if (product.imageSrcSet) {
      image.srcset = product.imageSrcSet;
      image.sizes = '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw';
    }

    const title = document.createElement('h3');
    title.classList.add('product-card__title');
    title.textContent = product.title;

    const description = document.createElement('p');
    description.classList.add('product-card__description');
    description.textContent = product.description;

    const category = document.createElement('p');
    category.classList.add('product-card__meta');
    category.textContent = `Категория: ${window.ShopData.categoryNames[product.category]}`;

    const price = document.createElement('p');
    price.classList.add('product-card__price');
    price.textContent = `Цена: ${window.ShopUtils.formatPrice(
      window.ShopUtils.calculateFinalPrice(product.price, product.discountPercent)
    )}`;

    if (product.discountPercent > 0) {
      const originalPrice = document.createElement('del');
      originalPrice.classList.add('product-card__price-old');
      originalPrice.textContent = window.ShopUtils.formatPrice(product.price);
      price.append(' ', originalPrice);
    }

    const status = document.createElement('p');
    status.classList.add('product-card__availability');
    status.textContent = window.ShopUtils.getProductStatus(product);

    const actions = document.createElement('div');
    actions.classList.add('product-card__actions');

    const detailsLink = document.createElement('a');
    detailsLink.classList.add('button', 'button--secondary');
    detailsLink.href = `product.html?id=${encodeURIComponent(product.id)}`;
    detailsLink.textContent = 'Подробнее';

    const addButton = document.createElement('button');
    addButton.classList.add('button', 'button--primary');
    addButton.type = 'button';
    addButton.dataset.addToCart = String(product.id);
    addButton.textContent = product.isAvailable ? 'В корзину' : 'Нет в наличии';
    addButton.disabled = !product.isAvailable;

    actions.append(detailsLink, addButton);
    card.append(image, title, description, category, price, status, actions);

    return card;
  }

  function getVisibleProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase('ru');
    const category = categorySelect.value;
    const sort = sortSelect.value;

    const filteredProducts = products.filter((product) => {
      const matchesQuery = product.title.toLocaleLowerCase('ru').includes(query);
      const matchesCategory = category === 'all' || product.category === category;
      return matchesQuery && matchesCategory;
    });

    if (sort === 'price-asc') {
      filteredProducts.sort((first, second) => {
        const firstPrice = window.ShopUtils.calculateFinalPrice(first.price, first.discountPercent);
        const secondPrice = window.ShopUtils.calculateFinalPrice(second.price, second.discountPercent);
        return firstPrice - secondPrice;
      });
    } else if (sort === 'price-desc') {
      filteredProducts.sort((first, second) => {
        const firstPrice = window.ShopUtils.calculateFinalPrice(first.price, first.discountPercent);
        const secondPrice = window.ShopUtils.calculateFinalPrice(second.price, second.discountPercent);
        return secondPrice - firstPrice;
      });
    } else if (sort === 'title-asc') {
      filteredProducts.sort((first, second) => first.title.localeCompare(second.title, 'ru'));
    }

    return filteredProducts;
  }

  function renderCatalog() {
    const visibleProducts = getVisibleProducts();
    grid.replaceChildren();

    visibleProducts.forEach((product) => {
      grid.append(createProductCard(product));
    });

    resultsElement.textContent = `Найдено товаров: ${visibleProducts.length}`;
    grid.hidden = visibleProducts.length === 0;
    emptyState.hidden = visibleProducts.length > 0;
  }

  function resetFilters() {
    searchInput.value = '';
    categorySelect.value = 'all';
    sortSelect.value = 'default';
    renderCatalog();
    searchInput.focus();
  }

  searchInput.addEventListener('input', renderCatalog);
  categorySelect.addEventListener('change', renderCatalog);
  sortSelect.addEventListener('change', renderCatalog);
  if (filtersForm) {
    filtersForm.addEventListener('submit', (event) => {
      event.preventDefault();
      renderCatalog();
    });
  }
  document.querySelectorAll('[data-reset-filters]').forEach((button) => {
    button.addEventListener('click', resetFilters);
  });

  renderCatalog();
})();
