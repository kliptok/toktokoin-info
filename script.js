(() => {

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
      price: 613,
      image: 'images/Kartina3-converted-compressed.webp',
      category: 'furniture',
      isNew: true
    },
    {
      name: 'Кресло «Каблук Любы»',
      price: 483,
      image: 'images/IMG_9323.webp',
      category: 'furniture',
      isNew: true
    },
    {
      name: 'Тапочки «BWA»',
      price: 585,
      image: 'images/IMG_9324.webp',
      category: 'clothes',
      isNew: true
    },
    {
      name: 'Эффект «Alter Axel»',
      displayPrice: 'Участие в активностях проекта',
      image: null,
      category: 'clothes',
      isNew: true
    },

    // ===== КОЛЛЕКЦИЯ «NO PARTIES» =====
    { name: 'Шуба «No parties»', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Очки «No parties»', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Шапка «No parties»', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Штаны «No parties»', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Блузка «No parties»', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },
    { name: 'Ботинки «No parties»', displayPrice: 'Участие в активностях проекта', image: null, category: 'no-parties' },

    // ===== КОЛЛЕКЦИЯ «КЛИПТОК» =====
    {
      name: 'Интерьер «Эй, Клипток!»',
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
      price: 250,
      image: 'images/IMG_9311.webp',
      category: 'kliptok'
    },
    {
      name: 'Вывеска «Клипток»',
      displayPrice: 'Участие в активностях проекта',
      image: null,
      category: 'kliptok'
    },

    // ===== КОЛЛЕКЦИЯ «STAR SHINE» =====
    { name: 'Кеды «Star Shine»', price: 250, image: 'images/IMG_9322.webp', category: 'star-shine' },
    { name: 'Очки «Star Shine»', price: 200, image: 'images/IMG_9315.webp', category: 'star-shine' },
    { name: 'Лонгслив «Star Shine»', price: 550, image: 'images/IMG_9317.webp', category: 'star-shine' },
    { name: 'Шапка бини «Star Shine»', price: 250, image: 'images/IMG_9319.webp', category: 'star-shine' },
    { name: 'Серьга «Star Shine»', price: 150, image: 'images/IMG_9318.webp', category: 'star-shine' },
    { name: 'Штаны «Star Shine»', price: 300, image: 'images/IMG_9316.webp', category: 'star-shine' },

    // ===== КОЛЛЕКЦИЯ «LUVANDI» =====
    {
      name: 'Интерьер «Luvandi»',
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
    { name: 'Шапка «Luvandi»', displayPrice: 'Участие в активностях проекта', image: null, category: 'luvandi' },
    { name: 'Бенгальский огонь «Luvandi»', displayPrice: 'Участие в активностях проекта', image: null, category: 'luvandi' },

    // ===== КОЛЛЕКЦИЯ «LOSER CORE» =====
    { name: 'Свитер «Loser Core»', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Юбка «Loser Core»', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Чулки «Loser Core»', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Обувь «Loser Core»', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },
    { name: 'Сумка «Loser Core»', displayPrice: 'Участие в активностях проекта', image: null, category: 'loser-core' },

    // ===== КОЛЛЕКЦИЯ «АКСЕЛЬ» =====
    { name: 'Наушники «Аксель»', price: 444, image: 'images/IMG_9314.webp', category: 'axel' },
    { name: 'Худи «Аксель»', displayPrice: 'Участие в активностях проекта', image: null, category: 'axel' },
    { name: 'Шапка «Аксель»', price: 333, image: 'images/IMG_9313.webp', category: 'axel' },
    { name: 'Светлая накидка «Аксель»', price: 449, image: 'images/IMG_9321.webp', category: 'axel' },
    { name: 'Баллун «Аксель»', displayPrice: 'Участие в активностях проекта', image: null, category: 'axel' },
    { name: 'Декор «Аксель»', displayPrice: 'Участие в активностях проекта', image: null, category: 'axel' },
    { name: 'Тёмная накидка «Аксель»', price: 449, image: 'images/IMG_9320.webp', category: 'axel' },

    // ===== ЭЛЕМЕНТЫ МЕБЕЛИ =====
    { name: 'Авапака Мартин', displayPrice: 'Участие в активностях проекта', image: null, category: 'furniture' },
    { name: 'Кольцевая лампа', displayPrice: 'Участие в активностях проекта', image: null, category: 'furniture' },

    // ===== ЭЛЕМЕНТЫ ОДЕЖДЫ =====
    { name: 'Майка «Bunt House»', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Майка «TikTok»', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Лонгслив «Крысиная любовь»', price: 450, image: 'images/IMG_9310.webp', category: 'clothes' },
    { name: 'Костюм динозавра «Тренди»', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Сумка доставщика «Onion»', price: 435, image: 'images/IMG_9312.webp', category: 'clothes' },
    { name: 'Кот «Антон»', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },
    { name: 'Пикми-палка «Гламур»', displayPrice: 'Участие в активностях проекта', image: null, category: 'clothes' },

    // ===== ПРОЧЕЕ =====
    { name: 'Танец «swaga»', displayPrice: 'Участие в активностях проекта', image: null, category: 'unique' },
    { name: 'Граффити «Ну мы?»', displayPrice: 'Участие в активностях проекта', image: null, category: 'unique' },
    { name: 'Граффити «Покрысим?»', displayPrice: 'Участие в активностях проекта', image: null, category: 'unique' },
    { name: 'Клипбокс', price: 599, image: 'images/IMG_9309.webp', category: 'unique' }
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

  // ===== ОПИСАНИЯ И ПОДРОБНОЕ ОКНО ТОВАРА =====
  const productDescriptions = {
    'Картина «GLAM»': 'Яркий декоративный акцент для интерьера игрового дома. Картина из коллекции мерча Аватарского KlipTok.',
    'Кресло «Каблук Любы»': 'Необычный предмет мебели с запоминающимся силуэтом. Подойдёт тем, кто любит выделяющиеся детали интерьера.',
    'Тапочки «BWA»': 'Игровой аксессуар из мерча проекта — небольшая деталь образа с характером.',
    'Эффект «Alter Axel»': 'Особый игровой эффект, который можно получить за участие в активностях Аватарского KlipTok.',
    'Фотодоска «Клипток»': 'Декоративная фотодоска с тематикой Клиптока — для оформления игрового пространства.',
    'Кеды «Star Shine»': 'Элемент обуви из коллекции Star Shine. Дополнит игровой образ в стиле коллекции.',
    'Очки «Star Shine»': 'Аксессуар из коллекции Star Shine для создания выразительного игрового образа.',
    'Лонгслив «Star Shine»': 'Предмет одежды из коллекции Star Shine. Сочетает фирменную тематику коллекции и повседневный стиль.',
    'Шапка бини «Star Shine»': 'Аксессуар из коллекции Star Shine, который завершает образ и поддерживает стиль коллекции.',
    'Серьга «Star Shine»': 'Небольшой аксессуар из коллекции Star Shine для дополнительного акцента в образе.',
    'Штаны «Star Shine»': 'Элемент одежды из коллекции Star Shine. Можно использовать как основу тематического образа.',
    'Наушники «Аксель»': 'Аксессуар из коллекции Аксель — заметная деталь для игрового персонажа.',
    'Шапка «Аксель»': 'Головной убор из коллекции Аксель, выполненный в фирменной тематике коллекции.',
    'Светлая накидка «Аксель»': 'Элемент одежды из коллекции Аксель. Светлый вариант для создания собственного сочетания.',
    'Тёмная накидка «Аксель»': 'Элемент одежды из коллекции Аксель. Тёмный вариант для более контрастного образа.',
    'Лонгслив «Крысиная любовь»': 'Тематический предмет одежды с оригинальным названием — для тех, кто собирает необычные игровые вещи.',
    'Сумка доставщика «Onion»': 'Аксессуар в тематике доставки, который можно добавить к игровому образу.',
    'Клипбокс': 'Фирменный Клипбокс проекта. На отдельной странице можно ознакомиться с его механикой.'
  };
  const categoryNames = {
    'no-parties':'Коллекция «No Parties»', kliptok:'Коллекция «Клипток»',
    'star-shine':'Коллекция «Star Shine»', luvandi:'Коллекция «Luvandi»',
    'loser-core':'Коллекция «Loser Core»', axel:'Коллекция «Аксель»',
    furniture:'Элементы мебели', clothes:'Элементы одежды', unique:'Прочее'
  };
  function getProductDescription(product) {
    if (productDescriptions[product.name]) return productDescriptions[product.name];
    if (product.items && product.items.length) return `Подборка предметов интерьера из ${categoryNames[product.category] || 'мерча проекта'}. Внутри — ${product.items.length} элементов. Полный список можно посмотреть ниже.`;
    const descriptions = {
      'no-parties':`«${product.name}» — предмет из коллекции No Parties. Его можно использовать как часть тематического игрового образа.`,
      kliptok:`«${product.name}» — фирменный предмет коллекции Клипток, созданной в тематике проекта Аватарский KlipTok.`,
      'star-shine':`«${product.name}» — предмет из коллекции Star Shine. Подойдёт для создания образа в едином стиле коллекции.`,
      luvandi:`«${product.name}» — тематическое дополнение из коллекции Luvandi для игрового персонажа или интерьера.`,
      'loser-core':`«${product.name}» — предмет из коллекции Loser Core с узнаваемым названием и настроением коллекции.`,
      axel:`«${product.name}» — часть тематического ассортимента коллекции Аксель.`,
      furniture:`«${product.name}» — игровой предмет мебели для оформления пространства персонажа.`,
      clothes:`«${product.name}» — игровой предмет одежды или аксессуар для оформления персонажа.`,
      unique:`«${product.name}» — особенный элемент ассортимента, который дополняет коллекцию мерча проекта.`
    };
    return descriptions[product.category] || `«${product.name}» — элемент виртуального мерча проекта Аватарский KlipTok.`;
  }

  const productDialog = document.createElement('dialog');
  productDialog.className = 'product-modal';
  productDialog.setAttribute('aria-labelledby', 'productModalTitle');
  productDialog.innerHTML = `
    <div class="product-modal-shell">
      <button class="product-modal-close" type="button" aria-label="Закрыть окно">×</button>
      <div class="product-modal-content">
        <div class="product-modal-visual"></div>
        <div class="product-modal-info">
          <span class="product-modal-eyebrow">МЕРЧ АВАТАРСКИЙ KLIPTOK</span>
          <h2 id="productModalTitle"></h2>
          <p class="product-modal-description"></p>
          <div class="product-modal-meta"></div>
          <div class="product-modal-collection"></div>
          <div class="product-modal-items" hidden></div>
          <a class="product-modal-action" href="https://vk.ru/app7012806_-197208593" target="_blank" rel="noopener noreferrer">Перейти в Магазинчик <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>`;
  document.body.append(productDialog);
  productDialog.querySelector('.product-modal-close').addEventListener('click', () => productDialog.close());
  productDialog.addEventListener('click', event => { if (event.target === productDialog) productDialog.close(); });

  function openProductModal(product) {
    const visual=productDialog.querySelector('.product-modal-visual');
    const title=productDialog.querySelector('#productModalTitle');
    const description=productDialog.querySelector('.product-modal-description');
    const meta=productDialog.querySelector('.product-modal-meta');
    const collection=productDialog.querySelector('.product-modal-collection');
    const itemsBox=productDialog.querySelector('.product-modal-items');
    const action=productDialog.querySelector('.product-modal-action');
    visual.replaceChildren(makeProductVisual(product));
    title.textContent=product.name;
    description.textContent=getProductDescription(product);
    meta.replaceChildren(makeProductPrice(product));
    collection.textContent=categoryNames[product.category] || 'Мерч проекта';
    if (product.items && product.items.length) {
      itemsBox.hidden=false; itemsBox.replaceChildren();
      const heading=document.createElement('h3'); heading.textContent='Что входит в подборку';
      const list=document.createElement('ul'); list.className='product-modal-items-list';
      product.items.forEach(item=>{const li=document.createElement('li');li.textContent=item;list.append(li);});
      itemsBox.append(heading,list);
    } else { itemsBox.hidden=true; itemsBox.replaceChildren(); }
    if (product.name==='Клипбокс') { action.href='wheel.html'; action.textContent='Открыть Клипбокс'; }
    else { action.href='https://vk.ru/app7012806_-197208593'; action.innerHTML='Перейти в Магазинчик <span aria-hidden="true">↗</span>'; }
    productDialog.showModal();
  }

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
      const card = document.createElement('article');
      card.className = 'product-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-haspopup', 'dialog');
      card.setAttribute('aria-label', `Подробнее о товаре: ${product.name}`);
      card.append(makeProductVisual(product));

      const title = document.createElement('h3');
      title.textContent = product.name;
      card.append(title);

      const openDetails = () => openProductModal(product);
      card.addEventListener('click', openDetails);
      card.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openDetails();
        }
      });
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
