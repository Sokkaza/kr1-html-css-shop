(() => {
  if (!window.ShopData || !window.ShopUtils) {
    return;
  }

  const { products, categoryImages, categoryNames } = window.ShopData;
  const { formatPrice, calculateFinalPrice } = window.ShopUtils;
  const startingPrice = document.querySelector('[data-starting-price]');
  const assortmentSize = document.querySelector('[data-assortment-size]');
  const spotlightLink = document.querySelector('[data-spotlight-link]');
  const spotlightImage = document.querySelector('[data-spotlight-image]');
  const spotlightTitle = document.querySelector('[data-spotlight-title]');
  const spotlightPrice = document.querySelector('[data-spotlight-price]');
  const categoryButtons = document.querySelectorAll('[data-spotlight-category]');

  if (startingPrice && products.length > 0) {
    const cheapestProduct = products.reduce((cheapest, product) => {
      const currentPrice = calculateFinalPrice(product.price, product.discountPercent);
      const cheapestPrice = calculateFinalPrice(cheapest.price, cheapest.discountPercent);
      return currentPrice < cheapestPrice ? product : cheapest;
    });
    startingPrice.textContent = formatPrice(
      calculateFinalPrice(cheapestProduct.price, cheapestProduct.discountPercent)
    );
  }

  if (assortmentSize) {
    assortmentSize.textContent = `${products.length} моделей в ${Object.keys(categoryNames).length} категориях`;
  }

  function showCategory(category) {
    const categoryProducts = products.filter((product) => product.category === category);
    const imagePath = categoryImages[category];

    if (!categoryNames[category] || !imagePath || categoryProducts.length === 0) {
      return;
    }

    const categoryMinimum = categoryProducts.reduce((minimum, product) => {
      const currentPrice = calculateFinalPrice(product.price, product.discountPercent);
      return Math.min(minimum, currentPrice);
    }, Infinity);

    if (spotlightLink) {
      spotlightLink.href = `catalog.html?category=${encodeURIComponent(category)}`;
    }
    if (spotlightImage) {
      spotlightImage.src = imagePath;
      spotlightImage.alt = `${categoryNames[category]} для работы и отдыха`;
    }
    if (spotlightTitle) {
      spotlightTitle.textContent = categoryNames[category];
    }
    if (spotlightPrice) {
      spotlightPrice.textContent = `Цены от ${formatPrice(categoryMinimum)}`;
    }

    categoryButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.spotlightCategory === category));
    });
  }

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => showCategory(button.dataset.spotlightCategory));
  });
})();
