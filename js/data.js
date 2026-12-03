(() => {
  const products = [
    {
      id: 1,
      title: 'Наушники SoundWave H52',
      category: 'audio',
      price: 5990,
      discountPercent: 0,
      isAvailable: true,
      rating: 4.8,
      description: 'Беспроводные накладные наушники с мягкими амбушюрами и микрофоном для звонков.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fit=crop&w=700&q=75&fm=webp',
      connection: 'Bluetooth 5.2',
      feature: 'До 40 часов работы',
      weight: '185 г',
      power: 'Встроенный аккумулятор'
    },
    {
      id: 2,
      title: 'Наушники SoundWave Flex',
      category: 'audio',
      price: 4290,
      discountPercent: 0,
      isAvailable: true,
      rating: 4.6,
      description: 'Лёгкая гарнитура с удобным оголовьем для музыки, учёбы и видеозвонков.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fit=crop&w=700&q=75&fm=webp',
      connection: 'Bluetooth 5.0',
      feature: 'Складная конструкция',
      weight: '165 г',
      power: 'Встроенный аккумулятор'
    },
    {
      id: 3,
      title: 'Гарнитура ClearTone S3',
      category: 'audio',
      price: 7980,
      discountPercent: 5,
      isAvailable: true,
      rating: 4.5,
      description: 'Полноразмерная гарнитура с чистым звучанием и съёмным кабелем.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fit=crop&w=700&q=75&fm=webp',
      connection: 'Bluetooth 5.3, AUX',
      feature: 'Шумоподавление микрофона',
      weight: '210 г',
      power: 'Встроенный аккумулятор'
    },
    {
      id: 4,
      title: 'Мышь ClickPoint M10',
      category: 'mice',
      price: 1290,
      discountPercent: 10,
      isAvailable: true,
      rating: 4.4,
      description: 'Точная беспроводная мышь с симметричной формой и тихими кнопками.',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?fit=crop&w=700&q=75&fm=webp',
      connection: 'USB-приёмник 2,4 ГГц',
      feature: 'Оптический сенсор 1600 DPI',
      weight: '92 г',
      power: '1 батарейка AA'
    },
    {
      id: 5,
      title: 'Мышь ClickPoint Ergo',
      category: 'mice',
      price: 2490,
      discountPercent: 0,
      isAvailable: true,
      rating: 4.6,
      description: 'Эргономичная мышь с дополнительными кнопками для ежедневной работы.',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?fit=crop&w=700&q=75&fm=webp',
      connection: 'Bluetooth 5.1',
      feature: '5 программируемых кнопок',
      weight: '108 г',
      power: 'Встроенный аккумулятор'
    },
    {
      id: 6,
      title: 'Мышь PixelMotion G5',
      category: 'mice',
      price: 3490,
      discountPercent: 0,
      isAvailable: true,
      rating: 4.7,
      description: 'Игровая мышь с регулируемой чувствительностью и текстурными боковыми вставками.',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?fit=crop&w=700&q=75&fm=webp',
      connection: 'Проводная, USB',
      feature: 'Сенсор до 7200 DPI',
      weight: '96 г',
      power: 'От USB'
    },
    {
      id: 7,
      title: 'Клавиатура KeyCraft K12',
      category: 'keyboards',
      price: 1690,
      discountPercent: 0,
      isAvailable: true,
      rating: 4.5,
      description: 'Полноразмерная клавиатура с цифровым блоком и тихими клавишами.',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?fit=crop&w=700&q=75&fm=webp',
      connection: 'Проводная, USB',
      feature: '104 клавиши',
      weight: '520 г',
      power: 'От USB'
    },
    {
      id: 8,
      title: 'Клавиатура KeyCraft Mini',
      category: 'keyboards',
      price: 4000,
      discountPercent: 5,
      isAvailable: false,
      rating: 4.7,
      description: 'Компактная беспроводная клавиатура для рабочего стола и поездок.',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?fit=crop&w=700&q=75&fm=webp',
      connection: 'Bluetooth 5.0',
      feature: 'Компактный формат',
      weight: '430 г',
      power: 'Встроенный аккумулятор'
    },
    {
      id: 9,
      title: 'Клавиатура TypeLine T87',
      category: 'keyboards',
      price: 6290,
      discountPercent: 0,
      isAvailable: true,
      rating: 4.8,
      description: 'Механическая клавиатура с компактной раскладкой и приятным тактильным откликом.',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?fit=crop&w=700&q=75&fm=webp',
      connection: 'Проводная, USB-C',
      feature: '87 механических клавиш',
      weight: '760 г',
      power: 'От USB'
    }
  ];

  function formatPrice(price) {
    return `${new Intl.NumberFormat('ru-RU').format(price)} руб.`;
  }

  function calculateDiscount(price, discountPercent) {
    return price * discountPercent / 100;
  }

  function calculateFinalPrice(price, discountPercent) {
    return price - calculateDiscount(price, discountPercent);
  }

  function getProductStatus(product) {
    return product.isAvailable ? 'В наличии' : 'Нет в наличии';
  }

  function createProductSummary(product) {
    const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
    return `${product.title}: ${formatPrice(finalPrice)} — статус: ${getProductStatus(product)}.`;
  }

  window.ShopData = {
    products,
    categoryImages: {
      audio: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fit=crop&w=700&q=75&fm=webp',
      mice: 'https://images.unsplash.com/photo-1527814050087-3793815479db?fit=crop&w=700&q=75&fm=webp',
      keyboards: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?fit=crop&w=700&q=75&fm=webp'
    },
    categoryNames: {
      audio: 'Наушники',
      mice: 'Мыши',
      keyboards: 'Клавиатуры'
    }
  };
  window.ShopUtils = {
    formatPrice,
    calculateDiscount,
    calculateFinalPrice,
    getProductStatus,
    createProductSummary
  };
})();
