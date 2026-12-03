(() => {

  // ===== ПАСХАЛКА ЛОГОТИПА =====
  // Обычный клик по логотипу всегда ведёт на главную. Секрет активируется
  // пятью Shift+кликами в течение 15 секунд.
  const brand = document.querySelector('.brand');
  if (brand) {
    brand.title = 'На главную · секрет: Shift + 5 кликов';
    brand.addEventListener('click', event => {
      if (!event.shiftKey) return;
      event.preventDefault();
      const countKey = 'kliptok_easter_egg';
      const timeKey = 'kliptok_easter_time';
      const now = Date.now();
      const last = Number(sessionStorage.getItem(timeKey) || 0);
      let count = Number(sessionStorage.getItem(countKey) || 0);
      if (now - last > 15000) count = 0;
      count += 1;
      sessionStorage.setItem(countKey, String(count));
      sessionStorage.setItem(timeKey, String(now));
      if (count >= 5) {
        sessionStorage.removeItem(countKey);
        sessionStorage.removeItem(timeKey);
        showKlipTokSecret();
      }
    });
  }

  function showKlipTokSecret() {
    if (document.querySelector('.anton-secret-overlay')) return;
    const overlay = document.createElement('div');
    overlay.className = 'anton-secret-overlay';
    overlay.innerHTML = `
      <div class="anton-secret-box" role="dialog" aria-modal="true" aria-labelledby="antonSecretTitle">
        <div class="anton-secret-icon" aria-hidden="true">🐈‍⬛</div>
        <div class="anton-secret-title" id="antonSecretTitle">Секретное послание!</div>
        <p>Мяу! Ты нашёл мою тайну! 💜<br><br>Не каждый знает, что на сайте KlipTok спрятаны секреты. Но теперь ты один из посвящённых!</p>
        <div class="anton-secret-sign">Твой котик Антон ✨</div>
        <button class="anton-secret-close" type="button">Забрать секрет себе</button>
      </div>`;
    document.body.append(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('.anton-secret-close').addEventListener('click', close);
    overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
    document.addEventListener('keydown', function onEscape(event) {
      if (event.key === 'Escape') { close(); document.removeEventListener('keydown', onEscape); }
    });
    overlay.querySelector('.anton-secret-close').focus();
  }
  // ===== НАВИГАЦИЯ =====

  const menuButton = document.querySelector('.menu-toggle');
  const header = document.querySelector('.site-header');

  if (menuButton && header) {
    menuButton.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute(
        'aria-label',
        isOpen ? 'Закрыть меню' : 'Открыть меню'
      );
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        header.classList.remove('nav-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.focus();
      }
    });

    header.querySelectorAll('.main-nav a').forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('nav-open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== КАТАЛОГ ТОВАРОВ =====

  const products = [
    // ===== НОВИНКИ =====
    {
      name: 'Картина «GLAM»',
      description: 'Спектакль закончен на сегодня. Опущен занавес.
Теперь не выскочит из преисподней
Гламурный, но ужасный зверь.',
      price: 613,
      image: null,
      category: 'furniture',
      isNew: true
    },
    {
      name: 'Кресло «Каблук Любы»',
      description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.',
      price: 483,
     image: null,
      category: 'furniture',
      isNew: true
    },
    {
      name: 'Тапочки «BWA»',
      description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.',
      price: 585,
      image: null,
      category: 'clothes',
      isNew: true
    },
    {
      name: 'Эффект «Alter Axel»',
      description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.',
      displayPrice: 'Участие в активностях проекта',
      image: null,
      category: 'clothes',
      isNew: true
    },

    // ===== КОЛЛЕКЦИЯ «NO PARTIES» =====
    { name: 'Шуба «No parties»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Очки «No parties»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Шапка «No parties»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Штаны «No parties»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Блузка «No parties»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Ботинки «No parties»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },

    // ===== КОЛЛЕКЦИЯ «КЛИПТОК» =====
    {
      name: 'Интерьер «Эй, Клипток!»',
      description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.',
      displayPrice: 'Участие в активностях проекта',
      image: null,
      category: 'kliptok',
      items: [
        'Большой стеллаж «Эй, Клипток!»',
        'Диван «Эй, Клипток!»',
        'Дверь «Эй, Клипток!»',
        'Журнальный столик «Эй, Клипток!»',
        'Картина с Антоном «Эй, Клипток!»',
        'Картина с самолетом «Эй, Клипток!»',
        'Компьютер «Эй, Клипток!»',
        'Кулер с Акселем «Эй, Клипток!»',
        'Куча носков «Эй, Клипток!»',
        'Мяч для регби «Эй, Клипток!»',
        'Окно «Эй, Клипток!»',
        'Панорамная крыша «Эй, Клипток!»',
        'Пол «Эй, Клипток!»',
        'Полка настенная «Эй, Клипток!»',
        'Потолочные светильники «Эй, Клипток!»',
        'Пуф «Эй, Клипток!»',
        'Радиатор «Эй, Клипток!»',
        'Скейтборд «Эй, Клипток!»',
        'Стакан с карандашами «Эй, Клипток!»',
        'Стационарный телефон «Эй, Клипток!»',
        'Стены «Эй, Клипток!»',
        'Стол «Эй, Клипток!»',
        'Стул «Эй, Клипток!»',
        'Фигурка динозавра Тренди «Эй, Клипток!»',
        'Фигурка Иннокентия «Эй, Клипток!»',
        'Фигурка планеты «Эй, Клипток!»',
        'Цветок «Эй, Клипток!»',
        'Цветок в горшке «Эй, Клипток!»',
        'Часы настенные «Эй, Клипток!»',
        'Кровать «Эй, Клипток!»'
      ]
    },
    {
      name: 'Фотодоска «Клипток»',
      description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.',
      price: 250,
      image: null,
      category: 'kliptok'
    },
    {
      name: 'Вывеска «Клипток»',
      description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.',
      displayPrice: 'Участие в активностях проекта',
      image: null,
      category: 'kliptok'
    },

    // ===== КОЛЛЕКЦИЯ «STAR SHINE» =====
    { name: 'Кеды «Star Shine»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 250, image: null, category: 'star-shine' },
    { name: 'Очки «Star Shine»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 200, image: null, category: 'star-shine' },
    { name: 'Лонгслив «Star Shine»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 550, image: null, category: 'star-shine' },
    { name: 'Шапка бини «Star Shine»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 250, image: null, category: 'star-shine' },
    { name: 'Серьга «Star Shine»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 150, image: null, category: 'star-shine' },
    { name: 'Штаны «Star Shine»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 300, image: null, category: 'star-shine' },

    // ===== КОЛЛЕКЦИЯ «LUVANDI» =====
    {
      name: 'Интерьер «Luvandi»',
      description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.',
      displayPrice: 'Участие в активностях проекта',
      image: null,
      category: 'luvandi',
      items: [
        'Фонарики «Luvandi»',
        'Настенное украшение «Luvandi»',
        'Настольное украшение «Luvandi»',
        'Окно «Luvandi»',
        'Стол «Luvandi»',
        'Пуф «Luvandi»',
        'Тарелка «Luvandi»',
        'Рождественский венок «Luvandi»',
        'Светодиодная лента «Luvandi»',
        'Свечи «Luvandi»',
        'Свечи декоративные «Luvandi»',
        'Кресло зелёное «Luvandi»',
        'Кресло фиолетовое «Luvandi»',
        'Диван «Luvandi»',
        'Камин «Luvandi»',
        'Чашка зелёная «Luvandi»',
        'Чашка фиолетовая «Luvandi»',
        'Ёлка «Luvandi»'
      ]
    },
    { name: 'Шапка «Luvandi»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'luvandi' },
    { name: 'Бенгальский огонь «Luvandi»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'luvandi' },

    // ===== КОЛЛЕКЦИЯ «LOSER CORE» =====
    { name: 'Свитер «Loser Core»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Юбка «Loser Core»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Чулки «Loser Core»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Обувь «Loser Core»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Сумка «Loser Core»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },

    // ===== КОЛЛЕКЦИЯ «АКСЕЛЬ» =====
    { name: 'Наушники «Аксель»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 444, image: null, category: 'axel' },
    { name: 'Худи «Аксель»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'axel' },
    { name: 'Шапка «Аксель»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 333, image: null, category: 'axel' },
    { name: 'Светлая накидка «Аксель»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 449, image: null, category: 'axel' },
    { name: 'Баллун «Аксель»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'axel' },
    { name: 'Декор «Аксель»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'axel' },
    { name: 'Тёмная накидка «Аксель»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 449, image: null, category: 'axel' },

    // ===== ЭЛЕМЕНТЫ МЕБЕЛИ =====
    { name: 'Авапака Мартин', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'furniture' },
    { name: 'Кольцевая лампа', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'furniture' },

    // ===== ЭЛЕМЕНТЫ ОДЕЖДЫ =====
    { name: 'Майка «Bunt House»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Майка «TikTok»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Лонгслив «Крысиная любовь»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 450, image: 'images/IMG_9310.webp', category: 'clothes' },
    { name: 'Костюм динозавра «Тренди»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Сумка доставщика «Onion»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', price: 435, image: 'images/IMG_9312.webp', category: 'clothes' },
    { name: 'Кот «Антон»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Пикми-палка «Гламур»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },

    // ===== ПРОЧЕЕ =====
    { name: 'Танец «swaga»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'unique' },
    { name: 'Граффити «Ну мы?»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'unique' },
    { name: 'Граффити «Покрысим?»', description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', displayPrice: 'Участие в активностях проекта', image: null, category: 'unique' },
    { name: 'Клипбокс', price: 599, description: 'Стильная картина GLAM, которая станет ярким дополнением интерьера твоего аватара.', image: 'images/IMG_9309.webp', category: 'unique' }
  ];

  // ===== ПРИНУДИТЕЛЬНО ОСТАВЛЯЕМ ТОЛЬКО 4 НОВИНКИ =====

  const newProducts = new Set([
    'Картина «GLAM»',
    'Кресло «Каблук Любы»',
    'Тапочки «BWA»',
    'Эффект «Alter Axel»'
  ]);

  products.forEach(product => {
    product.isNew = newProducts.has(product.name);
  });

  // ===== ИКОНКИ КАТЕГОРИЙ =====

  const categoryIcons = {
    clothes: '👕',
    furniture: '🪑',
    axel: '✦',
    'star-shine': '✧',
    'loser-core': '🖤',
    'no-parties': '✨',
    kliptok: '🎬',
    luvandi: '🎄',
    unique: '💎'
  };

  const grid = document.getElementById('productGrid');

  if (!grid) return;

  const search = document.getElementById('productSearch');
  const sort = document.getElementById('productSort');
  const empty = document.getElementById('emptyProducts');
  const categoryFilters = document.getElementById('categoryFilters');

  if (!search || !sort || !empty || !categoryFilters) return;

  const productModal = document.getElementById('productModal');
  const productModalContent = document.getElementById('productModalContent');
  let lastProductTrigger = null;

  function openProductModal(product, trigger) {
    if (!productModal || !productModalContent) return;
    lastProductTrigger = trigger;
    productModalContent.replaceChildren();

    const layout = document.createElement('div');
    layout.className = 'product-modal-layout';
    const visual = makeProductVisual(product);
    visual.classList.add('product-modal-image');
    layout.append(visual);

    const info = document.createElement('div');
    info.className = 'product-modal-info';
    const title = document.createElement('h2');
    title.id = 'productModalTitle';
    title.textContent = product.name;
    info.append(title);

    const description = document.createElement('p');
    description.className = 'product-modal-description';
    description.textContent = product.description || 'Описание этого товара пока не добавлено.';
    info.append(description);

    const details = document.createElement('div');
    details.className = 'product-modal-facts';
    const method = product.acquisitionMethod || (product.displayPrice || (product.price != null
      ? `Обмен в Магазинчике за ${new Intl.NumberFormat('ru-RU').format(product.price)} ТокКоинов`
      : 'Условия получения уточняются'));
    const facts = [
      ['Способ получения', method],
      ['Комфорт / Имидж', product.comfortValue ?? 'Не указано']
    ];
    facts.forEach(([label, value]) => {
      const fact = document.createElement('div');
      fact.className = 'product-modal-fact';
      const name = document.createElement('span');
      name.textContent = label;
      const val = document.createElement('strong');
      val.textContent = String(value);
      fact.append(name, val);
      details.append(fact);
    });
    info.append(details);

    if (product.items && product.items.length) {
      const itemsTitle = document.createElement('h3');
      itemsTitle.className = 'product-modal-items-title';
      itemsTitle.textContent = 'Что входит в коллекцию';
      const items = document.createElement('ul');
      items.className = 'product-details-list';
      product.items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        items.append(li);
      });
      info.append(itemsTitle, items);
    }

    layout.append(info);
    productModalContent.append(layout);
    productModal.hidden = false;
    productModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const close = productModal.querySelector('.product-modal-close');
    if (close) close.focus();
  }

  function closeProductModal() {
    if (!productModal || productModal.hidden) return;
    productModal.hidden = true;
    productModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastProductTrigger) lastProductTrigger.focus();
  }

  if (productModal) {
    productModal.querySelectorAll('[data-modal-close]').forEach(button => {
      button.addEventListener('click', closeProductModal);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeProductModal();
    });
  }

  let activeCategory = 'all';

  let resultCount = document.getElementById('productResultCount');

  if (!resultCount) {
    resultCount = document.createElement('p');
    resultCount.id = 'productResultCount';
    resultCount.className = 'muted product-result-count';
    resultCount.setAttribute('aria-live', 'polite');
    resultCount.style.textAlign = 'center';
    resultCount.style.margin = '0 0 16px';
    grid.before(resultCount);
  }

  // ===== ФИЛЬТРЫ =====

  categoryFilters.querySelectorAll('.category-filter').forEach(button => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category || 'all';

      categoryFilters.querySelectorAll('.category-filter').forEach(item => {
        const selected = item === button;

        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });

      renderProducts();
    });
  });

  // ===== ИЗОБРАЖЕНИЯ =====

  function makeProductVisual(product) {
    const photo = document.createElement('div');
    photo.className = 'product-image';

    if (product.image) {
      const image = document.createElement('img');

      image.src = product.image;
      image.alt = product.name;
      image.loading = 'lazy';

      image.onerror = () => {
        photo.replaceChildren();
        addFallbackVisual(photo, product);
      };

      photo.append(image);
    } else {
      addFallbackVisual(photo, product);
    }

    if (product.isNew) {
      const badge = document.createElement('span');

      badge.className = 'product-badge';
      badge.textContent = 'Новинка';

      photo.append(badge);
    }

    return photo;
  }

  function addFallbackVisual(photo, product) {
    const icon = document.createElement('span');

    icon.className = 'product-placeholder-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = categoryIcons[product.category] || '✦';

    const label = document.createElement('span');

    label.className = 'product-placeholder-label';
    label.textContent = 'ИЗОБРАЖЕНИЕ ТОВАРА';

    photo.append(icon, label);
  }

  // ===== ЦЕНА ИЛИ УСЛОВИЕ ПОЛУЧЕНИЯ =====

  function makeProductPrice(product) {
    const price = document.createElement('div');
    price.className = 'product-price';

    if (product.displayPrice) {
      const text = document.createElement('span');

      text.textContent = product.displayPrice;
      price.append(text);

      return price;
    }

    const coin = document.createElement('img');

    coin.src = 'images/tokcoin.webp';
    coin.alt = '';
    coin.setAttribute('aria-hidden', 'true');

    coin.onerror = () => {
      coin.hidden = true;
    };

    const text = document.createElement('span');

    text.textContent =
      `${new Intl.NumberFormat('ru-RU').format(product.price)} ТокКоинов`;

    price.append(coin, text);

    return price;
  }

  // ===== РАСКРЫВАЮЩИЙСЯ СПИСОК ИНТЕРЬЕРА =====

  function makeProductDetails(product) {
    if (!product.items || !product.items.length) return null;

    const details = document.createElement('details');
    details.className = 'product-details';

    const summary = document.createElement('summary');
    summary.textContent = 'Посмотреть предметы';

    const list = document.createElement('ul');
    list.className = 'product-details-list';

    product.items.forEach(item => {
      const listItem = document.createElement('li');
      listItem.textContent = item;
      list.append(listItem);
    });

    details.append(summary, list);

    return details;
  }

  // ===== ОТОБРАЖЕНИЕ КАТАЛОГА =====

  function renderProducts() {
    const term = search.value.trim().toLocaleLowerCase('ru');

    let list = products
      .map((product, order) => ({ ...product, order }))
      .filter(product => {
        const searchableText = [
          product.name,
          ...(product.items || [])
        ].join(' ').toLocaleLowerCase('ru');

        const matchesSearch = searchableText.includes(term);

        const matchesCategory =
          activeCategory === 'all' ||
          product.category === activeCategory;

        return matchesSearch && matchesCategory;
      });

    // ===== СОРТИРОВКА =====

    if (sort.value === 'asc') {
      list.sort((a, b) => {
        if (a.price == null && b.price == null) return a.order - b.order;
        if (a.price == null) return 1;
        if (b.price == null) return -1;

        return a.price - b.price || a.order - b.order;
      });
    } else if (sort.value === 'desc') {
      list.sort((a, b) => {
        if (a.price == null && b.price == null) return a.order - b.order;
        if (a.price == null) return 1;
        if (b.price == null) return -1;

        return b.price - a.price || a.order - b.order;
      });
    } else if (sort.value === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    }

    grid.replaceChildren();

    const fragment = document.createDocumentFragment();

    list.forEach(product => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'product-card product-tile';
      card.setAttribute('aria-label', `Подробнее о товаре: ${product.name}`);
      card.append(makeProductVisual(product));
      const title = document.createElement('span');
      title.className = 'product-tile-title';
      title.textContent = product.name;
      card.append(title);
      card.addEventListener('click', () => openProductModal(product, card));
      fragment.append(card);
    });

    grid.append(fragment);

    empty.hidden = list.length !== 0;

    resultCount.textContent =
      `Найдено товаров: ${list.length} из ${products.length}`;
  }

  search.addEventListener('input', renderProducts);
  sort.addEventListener('change', renderProducts);

  renderProducts();
})();
