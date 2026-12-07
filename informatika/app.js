(() => {
  const products = {
    'real-madrid': { name: 'Dres Real Madrid', price: 7990, campaignPrice: 6792, sizes: ['S', 'M', 'L', 'XL'] },
    'nike-mercurial': { name: 'Nike Mercurial', price: 11900, campaignPrice: 10115, editions: { academy: 11900, pro: 15900, elite: 19900 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'artificial', playStyle: 'speed' },
    'adidas-ball': { name: 'Lopta Adidas', price: 2792, sizes: ['5'] },
    gloves: { name: 'Brankárske rukavice', price: 3992, sizes: ['7', '8', '9', '10'] },
    scarf: { name: 'Šál Slovensko', price: 1850, sizes: ['univerzalna'] },
    'sports-bag': { name: 'Športová taška', price: 4200, sizes: ['univerzalna'] },
    arsenal: { name: 'Dres Arsenal', price: 6990, campaignPrice: 5942, sizes: ['S', 'M', 'L', 'XL'] },
    'nike-tiempo': { name: 'Nike Tiempo', price: 9900, campaignPrice: 8415, editions: { academy: 9900, pro: 13900, elite: 17900 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'control' },
    'match-ball': { name: 'Lopta Match Pro', price: 3990, sizes: ['5'] },
    'shin-guards': { name: 'Chrániče Pro Shield', price: 2490, sizes: ['S', 'M', 'L'] },
    'training-jersey': { name: 'Tréningový dres GÓL 90', price: 3490, sizes: ['S', 'M', 'L', 'XL'] },
    'matchday-bottle': { name: 'Fľaša Matchday', price: 1250, sizes: ['univerzalna'] },
    'team-red-jersey': { name: 'Dres Team Red', price: 7490, sizes: ['S', 'M', 'L', 'XL'] },
    'retro-stripe-jersey': { name: 'Dres Retro Stripe', price: 6490, sizes: ['S', 'M', 'L', 'XL'] },
    'adidas-copa-boots': { name: 'Adidas Copa', price: 8990, editions: { academy: 8990, pro: 12990, elite: 16990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'control' },
    'adidas-speed-boots': { name: 'Adidas Speed', price: 9990, editions: { academy: 9990, pro: 13990, elite: 17990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'speed' },
    'nike-vapor-17-boots': { name: 'Nike Mercurial Vapor 17', price: 11990, editions: { academy: 11990, pro: 15990, elite: 19990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'speed' },
    'nike-superfly-11-boots': { name: 'Nike Air Zoom Mercurial Superfly 11', price: 12490, editions: { academy: 12490, pro: 16990, elite: 20990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'speed' },
    'nike-phantom-6-boots': { name: 'Nike Phantom 6', price: 11990, editions: { academy: 11990, pro: 15990, elite: 20990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'control' },
    'nike-tiempo-maestro-boots': { name: 'Nike Tiempo Maestro', price: 10990, editions: { academy: 10990, pro: 14990, elite: 18990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'control' },
    'adidas-f50-hyperfast-boots': { name: 'adidas F50 Hyperfast', price: 11990, editions: { academy: 11990, pro: 15990, elite: 19990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'speed' },
    'adidas-predator-boots': { name: 'adidas Predator', price: 11990, editions: { academy: 11990, pro: 15990, elite: 19990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'control' },
    'adidas-adipure-boots': { name: 'adidas adiPURE', price: 12990, editions: { academy: 12990, pro: 16990, elite: 21990 }, sizes: ['39', '40', '41', '42', '43', '44', '45', '46'], surface: 'grass', playStyle: 'control' },
    'gift-card-25': { name: 'Darčeková karta 25 €', price: 2500, sizes: ['digital'], giftCard: true },
    'gift-card-50': { name: 'Darčeková karta 50 €', price: 5000, sizes: ['digital'], giftCard: true },
    'gift-card-75': { name: 'Darčeková karta 75 €', price: 7500, sizes: ['digital'], giftCard: true },
    'gift-card-100': { name: 'Darčeková karta 100 €', price: 10000, sizes: ['digital'], giftCard: true }
  };
  const bootProductIds = new Set([
    'nike-mercurial', 'nike-tiempo', 'adidas-copa-boots', 'adidas-speed-boots',
    'nike-vapor-17-boots', 'nike-superfly-11-boots', 'nike-phantom-6-boots',
    'nike-tiempo-maestro-boots', 'adidas-f50-hyperfast-boots', 'adidas-predator-boots',
    'adidas-adipure-boots'
  ]);
  const cartKey = 'gol90-cart';
  const themeKey = 'gol90-theme';
  const profileKey = 'gol90-profile';
  const favoritesKey = 'gol90-favorites';
  const compareKey = 'gol90-compare';
  const loyaltyPointsKey = 'gol90-loyalty';
  const spinWheelKey = 'gol90-spin-wheel';
  const personalizationFee = 800;
  const spinWheelPrizes = [
    { label: '5 % zľava', type: 'percent', value: 5 },
    { label: '10 % zľava', type: 'percent', value: 10 },
    { label: '5 € zľava', type: 'fixed', value: 500 },
    { label: '5 % zľava', type: 'percent', value: 5 },
    { label: '15 % zľava', type: 'percent', value: 15 },
    { label: '10 % zľava', type: 'percent', value: 10 },
    { label: '5 € zľava', type: 'fixed', value: 500 },
    { label: '5 % zľava', type: 'percent', value: 5 }
  ];
  const jerseyProductIds = new Set(['real-madrid', 'arsenal', 'training-jersey', 'team-red-jersey', 'retro-stripe-jersey']);
  let navigationPending = false;
  const christmasCampaignActive = Date.now() < Date.parse('2026-12-25T00:00:00+01:00');
  const formatPrice = (cents) => new Intl.NumberFormat('sk-SK', {
    style: 'currency',
    currency: 'EUR'
  }).format(cents / 100);
  const getCurrentPrice = (product, item = null) => {
    const editionPrice = product.editions?.[item?.edition] || product.price;
    return christmasCampaignActive && product.campaignPrice
      ? Math.round(editionPrice * product.campaignPrice / product.price)
      : editionPrice;
  };
  const getItemUnitPrice = (product, item) =>
    getCurrentPrice(product, item) + (item.personalization ? personalizationFee : 0);
  const editionNames = { academy: 'Academy', pro: 'Pro', elite: 'Elite' };

  function readSpinWheelState() {
    try {
      const saved = localStorage.getItem(spinWheelKey);
      if (saved === null) return null;
      const state = JSON.parse(saved);
      if (!state || typeof state.code !== 'string' ||
        !/^GOL90-[A-Z0-9]{6}$/.test(state.code) ||
        !Number.isInteger(state.prizeIndex) ||
        state.prizeIndex < 0 || state.prizeIndex >= spinWheelPrizes.length ||
        typeof state.applied !== 'boolean' || typeof state.used !== 'boolean') {
        throw new TypeError('Výhra z kolesa nemá správny formát.');
      }
      return state;
    } catch (error) {
      console.error('Výhru z kolesa sa nepodarilo načítať.', error);
      return undefined;
    }
  }

  function saveSpinWheelState(state) {
    try {
      localStorage.setItem(spinWheelKey, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error('Výhru z kolesa sa nepodarilo uložiť.', error);
      return false;
    }
  }

  function getSpinWheelDiscountCents(totalCents, state) {
    const prize = state && spinWheelPrizes[state.prizeIndex];
    if (!prize || totalCents <= 0) return 0;
    return prize.type === 'percent'
      ? Math.floor(totalCents * prize.value / 100)
      : Math.min(totalCents, prize.value);
  }

  function normalizePersonalization(id, value) {
    if (!jerseyProductIds.has(id) || !value || typeof value !== 'object') return null;
    const name = typeof value.name === 'string' ? value.name.trim().toLocaleUpperCase('sk').slice(0, 12) : '';
    const number = Number(value.number);
    if (!name || !Number.isInteger(number) || number < 1 || number > 99) return null;
    return { name, number };
  }

  function setupChristmasCampaign() {
    const banner = document.getElementById('christmas-campaign');
    const checkoutNote = document.getElementById('campaign-checkout-note');
    const carouselSlide = document.querySelector('[data-promo-slide="campaign"]');
    if (banner) banner.hidden = !christmasCampaignActive;
    if (checkoutNote) checkoutNote.hidden = !christmasCampaignActive;
    if (carouselSlide) carouselSlide.hidden = !christmasCampaignActive;
    if (!christmasCampaignActive) return;

    document.querySelectorAll('.product-card').forEach((card) => {
      const id = card.querySelector('input[name="produkt"]')?.value;
      const product = products[id];
      if (!product?.campaignPrice) return;

      const price = card.querySelector('.product-info > strong');
      const image = card.querySelector('.product-image');
      if (!price || !image) return;

      card.classList.add('is-seasonal-offer');
      const originalPrice = document.createElement('del');
      originalPrice.textContent = formatPrice(product.price);
      const salePrice = document.createElement('span');
      salePrice.textContent = formatPrice(getCurrentPrice(product));
      price.classList.add('sale-price', 'seasonal-sale');
      price.replaceChildren(originalPrice, salePrice);

      const badge = document.createElement('span');
      badge.className = 'seasonal-discount-tag';
      badge.textContent = '−15 %';
      image.append(badge);
    });
  }

  function setupPromoCarousel() {
    const carousel = document.getElementById('promo-carousel');
    if (!carousel) return;

    const slides = [...carousel.querySelectorAll('[data-promo-slide]')].filter((slide) => !slide.hidden);
    const controls = carousel.querySelector('.promo-controls');
    const dots = [...carousel.querySelectorAll('[data-promo-go]')];
    const toggleButton = carousel.querySelector('[data-promo-toggle]');
    if (!controls || !toggleButton || slides.length < 2) {
      if (controls) controls.hidden = true;
      return;
    }

    dots.forEach((dot, index) => {
      dot.hidden = index >= slides.length;
    });

    let activeIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let manuallyPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let interactionPaused = false;
    let timer = null;

    function render() {
      carousel.dataset.activePromo = slides[activeIndex].dataset.promoSlide;
      slides.forEach((slide, index) => {
        const isActive = index === activeIndex;
        slide.hidden = !isActive;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });
      dots.forEach((dot, index) => {
        const isActive = index === activeIndex;
        dot.classList.toggle('is-active', isActive);
        if (isActive) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      toggleButton.setAttribute('aria-label', manuallyPaused
        ? 'Pokračovať v automatickom prepínaní'
        : 'Pozastaviť automatické prepínanie');
      toggleButton.title = manuallyPaused
        ? 'Pokračovať v automatickom prepínaní'
        : 'Pozastaviť automatické prepínanie';
      toggleButton.setAttribute('aria-pressed', String(manuallyPaused));
    }

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;
      render();
    }

    function updateTimer() {
      window.clearInterval(timer);
      timer = null;
      if (!manuallyPaused && !interactionPaused && document.visibilityState === 'visible') {
        timer = window.setInterval(() => showSlide(activeIndex + 1), 7000);
      }
    }

    dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
    toggleButton.addEventListener('click', () => {
      manuallyPaused = !manuallyPaused;
      if (!manuallyPaused) interactionPaused = false;
      render();
      updateTimer();
    });
    carousel.addEventListener('pointerenter', () => {
      interactionPaused = true;
      updateTimer();
    });
    carousel.addEventListener('pointerleave', () => {
      interactionPaused = false;
      updateTimer();
    });
    carousel.addEventListener('focusin', () => {
      interactionPaused = true;
      updateTimer();
    });
    carousel.addEventListener('focusout', (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        interactionPaused = false;
        updateTimer();
      }
    });
    document.addEventListener('visibilitychange', updateTimer);
    render();
    updateTimer();
  }

  function setCartMessage(message) {
    const output = document.getElementById('cart-message');
    if (output) output.textContent = message;
  }

  function readCart() {
    try {
      const saved = localStorage.getItem(cartKey);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new TypeError('Košík nemá správny formát.');
      return parsed.filter((item) =>
        item && products[item.id] && products[item.id].sizes.includes(item.size) &&
        Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 20
      ).map((item) => {
        const safeItem = { ...item };
        delete safeItem.personalization;
        delete safeItem.edition;
        if (products[item.id].editions) {
          safeItem.edition = Object.prototype.hasOwnProperty.call(products[item.id].editions, item.edition)
            ? item.edition
            : 'academy';
        }
        const personalization = normalizePersonalization(item.id, item.personalization);
        if (personalization) safeItem.personalization = personalization;
        return safeItem;
      });
    } catch (error) {
      console.error('Košík sa nepodarilo načítať.', error);
      setCartMessage('Uložený košík sa nepodarilo načítať. Skontroluj nastavenia prehliadača.');
      return [];
    }
  }

  let cart = readCart();

  function readFavorites() {
    try {
      const saved = localStorage.getItem(favoritesKey);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new TypeError('Obľúbené produkty nemajú správny formát.');
      return [...new Set(parsed.filter((id) => typeof id === 'string' && products[id]))];
    } catch (error) {
      console.error('Obľúbené produkty sa nepodarilo načítať.', error);
      return [];
    }
  }

  let favorites = readFavorites();

  function readCompare() {
    try {
      const saved = localStorage.getItem(compareKey);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new TypeError('Porovnanie nemá správny formát.');
      return [...new Set(parsed.filter((id) => typeof id === 'string' && products[id]))].slice(0, 3);
    } catch (error) {
      console.error('Porovnanie produktov sa nepodarilo načítať.', error);
      return [];
    }
  }

  let comparedProducts = readCompare();

  function saveFavorites() {
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
      return true;
    } catch (error) {
      console.error('Obľúbené produkty sa nepodarilo uložiť.', error);
      return false;
    }
  }

  function renderFavorites() {
    document.querySelectorAll('.product-card').forEach((card) => {
      const id = card.querySelector('input[name="produkt"]')?.value;
      const button = card.querySelector('.favorite-toggle');
      if (!button || !id) return;
      const isFavorite = favorites.includes(id);
      button.classList.toggle('is-favorite', isFavorite);
      button.setAttribute('aria-pressed', String(isFavorite));
      button.setAttribute('aria-label', isFavorite
        ? `Odstrániť ${products[id].name} z obľúbených`
        : `Pridať ${products[id].name} do obľúbených`);
      button.querySelector('span').textContent = isFavorite ? '♥' : '♡';
    });
  }

  function setupFavorites() {
    document.querySelectorAll('.product-card').forEach((card) => {
      const id = card.querySelector('input[name="produkt"]')?.value;
      if (!id || card.querySelector('.favorite-toggle')) return;
      const button = document.createElement('button');
      button.className = 'favorite-toggle';
      button.type = 'button';
      button.innerHTML = '<span aria-hidden="true">♡</span>';
      button.addEventListener('click', () => {
        favorites = favorites.includes(id)
          ? favorites.filter((favoriteId) => favoriteId !== id)
          : [...favorites, id];
        if (!saveFavorites()) {
          favorites = readFavorites();
          renderFavorites();
          return;
        }
        renderFavorites();
        document.dispatchEvent(new CustomEvent('gol90:favorites-changed'));
      });
      card.append(button);
    });
    renderFavorites();
  }

  function saveCart() {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
      return true;
    } catch (error) {
      console.error('Košík sa nepodarilo uložiť.', error);
      setCartMessage('Košík sa nepodarilo uložiť v tomto prehliadači. Skontroluj jeho nastavenia.');
      return false;
    }
  }

  function updateHeaderCart() {
    const link = document.getElementById('header-cart');
    if (!link) return;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalCents = cart.reduce((sum, item) => sum + getItemUnitPrice(products[item.id], item) * item.quantity, 0);
    link.querySelector('.header-cart-count').textContent = String(itemCount);
    link.querySelector('.header-cart-total').textContent = formatPrice(totalCents);
    link.setAttribute('aria-label', `Košík: ${itemCount} ${itemCount === 1 ? 'produkt' : 'produktov'}, spolu ${formatPrice(totalCents)}`);
    link.classList.toggle('is-empty', itemCount === 0);
  }

  function setupHeaderCart() {
    const header = document.querySelector('.header-inner');
    if (!header) return;
    const link = document.createElement('a');
    link.className = 'header-cart is-empty';
    link.id = 'header-cart';
    link.href = 'objednavka.html';
    link.innerHTML = '<span class="header-cart-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L21 8H6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"/><circle cx="10" cy="20" r="1.2" fill="currentColor"/><circle cx="18" cy="20" r="1.2" fill="currentColor"/></svg></span><span class="header-cart-copy"><strong>Košík <span class="header-cart-count">0</span></strong><small class="header-cart-total">0,00 €</small></span>';
    const accountControls = header.querySelector('.account-controls');
    const before = accountControls || header.querySelector('.header-cta');
    if (before) header.insertBefore(link, before);
    else header.append(link);
    updateHeaderCart();
  }

  function addItemsToCart(items) {
    const nextCart = cart.map((item) => ({
      ...item,
      ...(item.gift ? { gift: { ...item.gift } } : {}),
      ...(item.personalization ? { personalization: { ...item.personalization } } : {})
    }));

    for (const item of items) {
      const product = products[item.id];
      if (!product || !product.sizes.includes(item.size) ||
        !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
        setCartMessage('Skontroluj produkt, veľkosť a počet kusov.');
        return false;
      }
      if (product.editions && item.edition &&
        !Object.prototype.hasOwnProperty.call(product.editions, item.edition)) {
        setCartMessage('Vyber platnú verziu kopačiek.');
        return false;
      }
      const edition = product.editions ? item.edition || 'academy' : null;
      const personalization = normalizePersonalization(item.id, item.personalization);
      if (jerseyProductIds.has(item.id) && item.personalization && !personalization) {
        setCartMessage('Skontroluj meno a číslo na personalizovanom drese.');
        return false;
      }
      const personalizationKey = JSON.stringify(personalization);
      const existing = product.giftCard ? null : nextCart.find((cartItem) =>
        cartItem.id === item.id && cartItem.size === item.size &&
        (cartItem.edition || null) === edition &&
        JSON.stringify(cartItem.personalization || null) === personalizationKey
      );
      if (existing) {
        if (existing.quantity + item.quantity > 20) {
          setCartMessage('Pre jeden produkt, veľkosť a personalizáciu môžeš objednať najviac 20 kusov.');
          return false;
        }
        existing.quantity += item.quantity;
      } else {
        nextCart.push({
          id: item.id,
          size: item.size,
          quantity: item.quantity,
          ...(edition ? { edition } : {}),
          ...(product.giftCard && item.giftDetails ? { gift: item.giftDetails } : {}),
          ...(personalization ? { personalization } : {})
        });
      }
    }

    const previousCart = cart;
    cart = nextCart;
    if (!saveCart()) {
      cart = previousCart;
      renderCart();
      return false;
    }
    renderCart();
    return true;
  }

  function addToCart(id, size, quantity = 1, giftDetails = null, personalization = null, edition = null) {
    return addItemsToCart([{ id, size, quantity, giftDetails, personalization, edition }]);
  }

  function renderCart() {
    updateHeaderCart();
    const checkoutSteps = [...document.querySelectorAll('[data-checkout-step]')];
    if (checkoutSteps.length) {
      const currentStep = cart.length ? 'delivery' : 'cart';
      checkoutSteps.forEach((step) => {
        const isCurrent = step.dataset.checkoutStep === currentStep;
        const isComplete = step.dataset.checkoutStep === 'cart' && currentStep === 'delivery';
        step.classList.toggle('is-current', isCurrent);
        step.classList.toggle('is-complete', isComplete);
        if (isCurrent) step.setAttribute('aria-current', 'step');
        else step.removeAttribute('aria-current');
        step.querySelector('.checkout-step-number').textContent = isComplete ? '✓' :
          String(checkoutSteps.indexOf(step) + 1);
      });
    }
    const list = document.getElementById('cart-items');
    const total = document.getElementById('order-total');
    const empty = document.getElementById('cart-empty');
    if (!list || !total || !empty) return;

    list.replaceChildren();
    empty.hidden = cart.length > 0;
    let totalCents = 0;

    cart.forEach((item, index) => {
      const product = products[item.id];
      const unitPrice = getItemUnitPrice(product, item);
      totalCents += unitPrice * item.quantity;

      const row = document.createElement('article');
      row.className = 'cart-item';
      const description = document.createElement('div');
      description.className = 'cart-item-description';
      const name = document.createElement('strong');
      name.textContent = product.name;
      const detail = document.createElement('span');
      const gift = product.giftCard && item.gift && typeof item.gift === 'object' ? item.gift : null;
      const personalization = normalizePersonalization(item.id, item.personalization);
      const recipient = typeof gift?.recipient === 'string' ? gift.recipient : '';
      const email = typeof gift?.email === 'string' ? gift.email : '';
      const message = typeof gift?.message === 'string' ? gift.message : '';
      const design = typeof gift?.design === 'string' ? gift.design : '';
      const basePrice = product.editions?.[item.edition] || product.price;
      const unitPriceLabel = christmasCampaignActive && product.campaignPrice
        ? `${formatPrice(basePrice)} → ${formatPrice(getCurrentPrice(product, item))}/ks`
        : `${formatPrice(getCurrentPrice(product, item))}/ks`;
      const editionLabel = item.edition && editionNames[item.edition]
        ? ` · Verzia ${editionNames[item.edition]}`
        : '';
      detail.textContent = product.giftCard
        ? `Digitálna karta${recipient ? ` · pre ${recipient}` : ''}${email ? ` · ${email}` : ''}${design ? ` · motív ${design}` : ''}${message ? ` · „${message}“` : ''} · ${formatPrice(product.price)}/ks`
        : `Veľkosť: ${item.size === 'univerzalna' ? 'univerzálna' : item.size}${editionLabel} · ${unitPriceLabel}${personalization ? ` · meno ${personalization.name}, číslo ${personalization.number} (+${formatPrice(personalizationFee)}/ks)` : ''}`;
      if (christmasCampaignActive && product.campaignPrice) detail.classList.add('seasonal-cart-price');
      description.append(name, detail);

      const quantityLabel = document.createElement('label');
      quantityLabel.className = 'cart-quantity';
      quantityLabel.textContent = 'Kusy';
      const quantityInput = document.createElement('input');
      quantityInput.type = 'number';
      quantityInput.min = '1';
      quantityInput.max = '20';
      quantityInput.value = String(item.quantity);
      quantityInput.disabled = Boolean(product.giftCard);
      quantityInput.setAttribute('aria-label', `${product.giftCard ? 'Počet kariet' : 'Počet kusov'}: ${product.name}`);
      quantityInput.addEventListener('change', () => {
        const quantity = Number(quantityInput.value);
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
          quantityInput.value = String(item.quantity);
          setCartMessage('Počet kusov musí byť celé číslo od 1 do 20.');
          return;
        }
        cart[index].quantity = quantity;
        saveCart();
        renderCart();
      });
      quantityLabel.append(quantityInput);

      const lineTotal = document.createElement('strong');
      lineTotal.className = 'cart-line-total';
      lineTotal.textContent = formatPrice(unitPrice * item.quantity);
      const removeButton = document.createElement('button');
      removeButton.className = 'cart-remove';
      removeButton.type = 'button';
      removeButton.textContent = 'Odstrániť';
      removeButton.setAttribute('aria-label', `Odstrániť produkt ${product.name} z košíka`);
      removeButton.addEventListener('click', () => {
        cart = cart.filter((_, itemIndex) => itemIndex !== index);
        saveCart();
        renderCart();
        setCartMessage('Produkt bol odstránený z košíka.');
      });
      row.append(description, quantityLabel, lineTotal, removeButton);
      list.append(row);
    });

    const productSelect = document.getElementById('produkt');
    const sizeSelect = document.getElementById('velkost');
    const quantityInput = document.getElementById('kusy');
    const editionSelect = document.getElementById('edicia');
    const pending = productSelect && sizeSelect && quantityInput &&
      products[productSelect.value]?.sizes.includes(sizeSelect.value) &&
      Number.isInteger(Number(quantityInput.value)) &&
      Number(quantityInput.value) >= 1 && Number(quantityInput.value) <= 20
      ? { id: productSelect.value, size: sizeSelect.value, quantity: Number(quantityInput.value), edition: editionSelect?.value || null }
      : null;
    const pendingPanel = document.getElementById('cart-pending');
    if (pending && pendingPanel) {
      const product = products[pending.id];
      const pendingPrice = getCurrentPrice(product, pending);
      totalCents += pendingPrice * pending.quantity;
      document.getElementById('cart-pending-name').textContent =
        `Na pridanie: ${product.name}${pending.edition ? ` · ${editionNames[pending.edition]}` : ''} (${pending.size === 'univerzalna' ? 'univerzálna' : pending.size}) × ${pending.quantity}`;
      document.getElementById('cart-pending-total').textContent = formatPrice(pendingPrice * pending.quantity);
      pendingPanel.hidden = false;
    } else if (pendingPanel) {
      pendingPanel.hidden = true;
    }

    const wheelCoupon = document.getElementById('wheel-coupon');
    const wheelCodeInput = document.getElementById('discount-code');
    const wheelDiscountLine = document.getElementById('wheel-discount-line');
    const wheelState = wheelCoupon ? readSpinWheelState() : null;
    if (wheelCoupon && wheelCodeInput && wheelDiscountLine) {
      const available = wheelState && !wheelState.used;
      const applied = Boolean(available && wheelState.applied);
      wheelCoupon.hidden = !available;
      wheelCodeInput.disabled = applied;
      document.getElementById('apply-discount-code').hidden = applied;
      document.getElementById('remove-discount-code').hidden = !applied;
      wheelDiscountLine.hidden = !applied;
      if (applied) {
        wheelCodeInput.value = wheelState.code;
        const discount = getSpinWheelDiscountCents(totalCents, wheelState);
        wheelDiscountLine.textContent = `Zľavový kód ${wheelState.code}: −${formatPrice(discount)}`;
        totalCents = Math.max(0, totalCents - discount);
      }
    }

    const redemption = document.getElementById('loyalty-redemption');
    const redeemCheckbox = document.getElementById('loyalty-redeem');
    const redemptionHint = document.getElementById('loyalty-redemption-hint');
    const redemptionBalance = document.getElementById('loyalty-redemption-balance');
    const discountLine = document.getElementById('loyalty-discount-line');
    const loyaltyState = redemption ? readLoyaltyState() : null;
    if (redemption && redeemCheckbox && redemptionHint && redemptionBalance && discountLine) {
      const points = loyaltyState?.points || 0;
      redemption.hidden = false;
      redemptionBalance.textContent = `Tvoj stav: ${loyaltyState ? points : '—'} bodov · 100 bodov = 5,00 € zľava.`;
      redeemCheckbox.disabled = !loyaltyState || points < 100 || totalCents < 500;
      if (redeemCheckbox.disabled) redeemCheckbox.checked = false;
      redemptionHint.textContent = !loyaltyState
        ? 'Stav bodov sa nepodarilo načítať.'
        : points < 100
          ? 'Na zľavu potrebuješ aspoň 100 bodov.'
          : totalCents < 500
            ? 'Na uplatnenie zľavy musí byť nákup aspoň 5 €.'
            : 'Použi 100 bodov a získaj zľavu 5 €.';
      const discount = redeemCheckbox.checked ? 500 : 0;
      discountLine.hidden = discount === 0;
      discountLine.textContent = discount ? `Uplatnené GÓL body: −${formatPrice(discount)}` : '';
      totalCents = Math.max(0, totalCents - discount);
    }
    total.textContent = formatPrice(totalCents);
    document.querySelectorAll('.order-product-card').forEach((card) => {
      card.classList.toggle('is-selected', cart.some((item) => item.id === card.id));
    });
  }

  function updateSizeOptions(productSelect, sizeSelect, selectedSize = '') {
    const sizes = products[productSelect.value]?.sizes || [];
    sizeSelect.replaceChildren(new Option(sizes.length ? 'Vyber veľkosť' : 'Najprv vyber produkt', '', true, true));
    sizeSelect.disabled = sizes.length === 0;
    sizes.forEach((size) => sizeSelect.add(new Option(size === 'univerzalna' ? 'Univerzálna' : size, size)));
    if (sizes.includes(selectedSize)) sizeSelect.value = selectedSize;
    else if (sizes.length === 1) sizeSelect.value = sizes[0];
  }

  function setupProductSelection() {
    document.querySelectorAll('.product-choice').forEach((form) => {
      form.addEventListener('submit', (event) => {
        const id = form.querySelector('input[name="produkt"]')?.value;
        const size = form.querySelector('input[name="velkost"]:checked')?.value ||
          form.querySelector('select[name="velkost"]')?.value;
        const edition = form.querySelector('[name="edicia"]')?.value || null;
        if (!addToCart(id, size, 1, null, null, edition)) {
          event.preventDefault();
          return;
        }
        event.preventDefault();
        navigateWithTransition('objednavka.html');
      });
    });

    const detailForm = document.getElementById('detail-order-form');
    if (detailForm) {
      detailForm.addEventListener('submit', (event) => {
        const id = document.getElementById('detail-product-id').value;
        const size = document.getElementById('detail-size').value;
        const edition = document.getElementById('detail-edition')?.value || null;
        const personalizationEnabled = document.getElementById('personalization-enabled')?.checked;
        const personalization = personalizationEnabled
          ? {
            name: document.getElementById('jersey-name').value.trim(),
            number: Number(document.getElementById('jersey-number').value)
          }
          : null;
        if (!addToCart(id, size, 1, null, personalization, edition)) {
          event.preventDefault();
          return;
        }
        event.preventDefault();
        navigateWithTransition('objednavka.html');
      });
    }
  }

  function setupBootEditionSelectors() {
    const descriptions = {
      academy: 'TRÉNING',
      pro: 'PRAVIDELNÁ HRA',
      elite: 'TOP VÝBAVA'
    };
    const createPicker = (container, product, select, compact = false) => {
      if (!product?.editions || !select || container.querySelector('.edition-picker')) return;
      const label = container.querySelector('label');
      if (label) label.hidden = true;
      select.hidden = true;

      const picker = document.createElement('fieldset');
      picker.className = `edition-picker${compact ? ' edition-picker-compact' : ''}`;
      const legend = document.createElement('legend');
      legend.textContent = compact ? 'VYBER VERZIU' : 'ZVOĽ SI ÚROVEŇ VÝBAVY';
      const options = document.createElement('div');
      options.className = 'edition-options';

      Object.entries(product.editions).forEach(([edition, price], index) => {
        const option = document.createElement('label');
        option.className = 'edition-option';
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = `${product.name.replace(/\s+/g, '-').toLocaleLowerCase('sk')}-edition`;
        radio.value = edition;
        radio.checked = select.value === edition;
        radio.setAttribute('aria-label', `${editionNames[edition]} · ${formatPrice(getCurrentPrice(product, { edition }))}`);
        const content = document.createElement('span');
        content.className = 'edition-option-card';
        const name = document.createElement('strong');
        name.textContent = editionNames[edition];
        const description = document.createElement('small');
        description.textContent = descriptions[edition];
        const amount = document.createElement('b');
        amount.textContent = formatPrice(getCurrentPrice(product, { edition }));
        content.append(name, description, amount);
        option.append(radio, content);
        options.append(option);

        radio.addEventListener('change', () => {
          if (!radio.checked) return;
          select.value = edition;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        });
      });

      picker.append(legend, options);
      select.insertAdjacentElement('afterend', picker);

      const syncSelection = () => {
        picker.querySelectorAll('.edition-option').forEach((option) => {
          const radio = option.querySelector('input');
          const selected = radio.value === select.value;
          radio.checked = selected;
          option.classList.toggle('is-selected', selected);
        });
      };
      select.addEventListener('change', syncSelection);
      syncSelection();

      if (!compact) return;
      const renderPrice = () => {
        const price = container.closest('.product-card')?.querySelector('.product-info > strong');
        const basePrice = product.editions[select.value];
        if (!price || !basePrice) return;
        const currentPrice = getCurrentPrice(product, { edition: select.value });
        if (christmasCampaignActive && product.campaignPrice) {
          price.classList.add('sale-price', 'seasonal-sale');
          const original = document.createElement('del');
          original.textContent = formatPrice(basePrice);
          const sale = document.createElement('span');
          sale.textContent = formatPrice(currentPrice);
          price.replaceChildren(original, sale);
        } else {
          price.classList.remove('sale-price', 'seasonal-sale');
          price.textContent = formatPrice(currentPrice);
        }
      };
      select.addEventListener('change', renderPrice);
      renderPrice();
    };

    document.querySelectorAll('.product-card').forEach((card) => {
      const id = card.querySelector('input[name="produkt"]')?.value;
      createPicker(card.querySelector('.boot-edition-choice'), products[id],
        card.querySelector('[name="edicia"]'), true);
    });

    const detailSelect = document.getElementById('detail-edition');
    if (detailSelect) {
      const id = document.getElementById('detail-product-id')?.value;
      createPicker(document.getElementById('detail-edition-row'), products[id], detailSelect);
    }
  }

  function setupJerseyPersonalization() {
    const form = document.getElementById('detail-order-form');
    const productId = document.getElementById('detail-product-id')?.value;
    const section = document.getElementById('jersey-personalization');
    const enabled = document.getElementById('personalization-enabled');
    const fields = document.getElementById('personalization-fields');
    const nameInput = document.getElementById('jersey-name');
    const numberInput = document.getElementById('jersey-number');
    const preview = document.getElementById('personalization-preview');
    const finalPrice = document.getElementById('detail-final-price');
    if (!form || !section || !enabled || !fields || !nameInput || !numberInput ||
      !preview || !finalPrice || !jerseyProductIds.has(productId)) return;

    section.hidden = false;
    const updatePreview = () => {
      const personalized = enabled.checked;
      fields.hidden = !personalized;
      nameInput.disabled = !personalized;
      numberInput.disabled = !personalized;
      nameInput.required = personalized;
      numberInput.required = personalized;
      const name = nameInput.value.trim().toLocaleUpperCase('sk') || 'MENO';
      const number = numberInput.value || '10';
      preview.replaceChildren(document.createTextNode(name));
      const numberPreview = document.createElement('strong');
      numberPreview.textContent = number;
      preview.append(numberPreview);
      finalPrice.hidden = !personalized;
      if (personalized) {
        const unitPrice = getCurrentPrice(products[productId]) + personalizationFee;
        finalPrice.textContent = `Cena s personalizáciou: ${formatPrice(unitPrice)} / ks`;
      }
    };
    enabled.addEventListener('change', updatePreview);
    nameInput.addEventListener('input', updatePreview);
    numberInput.addEventListener('input', updatePreview);
    updatePreview();
  }

  function setupStockDelivery() {
    const productId = document.getElementById('detail-product-id')?.value;
    const sizeSelect = document.getElementById('detail-size');
    const availability = document.getElementById('detail-availability');
    const optionsBody = document.getElementById('detail-options');
    if (!productId || !sizeSelect || !availability || !optionsBody) return;

    const addBusinessDays = (date, count) => {
      const result = new Date(date);
      let added = 0;
      while (added < count) {
        result.setDate(result.getDate() + 1);
        if (result.getDay() !== 0 && result.getDay() !== 6) added += 1;
      }
      return result;
    };
    const formatDate = (date) => new Intl.DateTimeFormat('sk-SK', {
      day: 'numeric',
      month: 'long'
    }).format(date);
    const start = addBusinessDays(new Date(), 2);
    const end = addBusinessDays(new Date(), 4);
    const deliveryRange = `${formatDate(start)} – ${formatDate(end)}`;

    optionsBody.querySelectorAll('[data-availability-size]').forEach((row) => {
      const cell = row.querySelector('td');
      if (cell) cell.textContent = 'Dostupné · ukážkový sklad';
    });
    const updateAvailability = () => {
      const size = sizeSelect.value;
      availability.textContent = size
        ? `Veľkosť ${size === 'univerzalna' ? 'univerzálna' : size}: dostupná v ukážkovom sklade. Orientačné doručenie ${deliveryRange}.`
        : 'Vyber veľkosť pre orientačnú dostupnosť a termín doručenia.';
    };
    sizeSelect.addEventListener('change', updateAvailability);
    updateAvailability();
  }

  function setupOrderPage() {
    const productSelect = document.getElementById('produkt');
    const sizeSelect = document.getElementById('velkost');
    const editionRow = document.getElementById('edition-row');
    const editionSelect = document.getElementById('edicia');
    const quantityInput = document.getElementById('kusy');
    const addButton = document.getElementById('add-to-cart');
    const form = document.querySelector('.order-form');
    if (!productSelect || !sizeSelect || !quantityInput || !addButton || !form) return;

    [...productSelect.options].forEach((option) => {
      const product = products[option.value];
      if (product) option.textContent = `${product.name} – ${formatPrice(getCurrentPrice(product))}`;
    });

    const updateEditionOptions = (selectedEdition = '') => {
      if (!editionRow || !editionSelect) return;
      const product = products[productSelect.value];
      const editions = product?.editions;
      editionRow.hidden = !editions;
      editionSelect.disabled = !editions;
      editionSelect.replaceChildren();
      if (!editions) return;
      Object.entries(editions).forEach(([id]) => {
        editionSelect.add(new Option(
          `${editionNames[id]} – ${formatPrice(getCurrentPrice(product, { edition: id }))}`,
          id
        ));
      });
      if (editions[selectedEdition]) editionSelect.value = selectedEdition;
    };

    productSelect.addEventListener('change', () => {
      updateSizeOptions(productSelect, sizeSelect);
      updateEditionOptions();
      renderCart();
    });
    sizeSelect.addEventListener('change', renderCart);
    editionSelect?.addEventListener('change', renderCart);
    quantityInput.addEventListener('input', renderCart);
    document.getElementById('loyalty-redeem')?.addEventListener('change', renderCart);
    addButton.addEventListener('click', () => {
      const quantity = Number(quantityInput.value);
      if (addToCart(productSelect.value, sizeSelect.value, quantity, null, null, editionSelect?.value || null)) {
        setCartMessage('Produkt bol pridaný do košíka.');
        quantityInput.value = '1';
        productSelect.value = '';
        updateSizeOptions(productSelect, sizeSelect);
        updateEditionOptions();
        renderCart();
      }
    });

    const query = new URLSearchParams(window.location.search);
    const requestedProduct = query.get('produkt');
    const requestedSize = query.get('velkost');
    const requestedEdition = query.get('edicia');
    updateEditionOptions(requestedEdition);
    if (products[requestedProduct] && products[requestedProduct].sizes.includes(requestedSize)) {
      addToCart(requestedProduct, requestedSize, 1, null, null, requestedEdition);
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.hash}`);
      setCartMessage('Vybraný produkt bol pridaný do košíka.');
    }

    form.addEventListener('submit', (event) => {
      const pending = products[productSelect.value]?.sizes.includes(sizeSelect.value)
        ? { id: productSelect.value, size: sizeSelect.value, quantity: Number(quantityInput.value), edition: editionSelect?.value || null }
        : null;
      if (pending && !addToCart(pending.id, pending.size, pending.quantity, null, null, pending.edition)) {
        event.preventDefault();
        return;
      }
      if (cart.length === 0) {
        event.preventDefault();
        setCartMessage('Pred odoslaním objednávky pridaj aspoň jeden produkt do košíka.');
        document.getElementById('cart-title').focus();
        return;
      }
      const redeemCheckbox = document.getElementById('loyalty-redeem');
      const loyalty = redeemCheckbox?.checked ? readLoyaltyState() : null;
      if (redeemCheckbox?.checked && (!loyalty || loyalty.points < 100)) {
        event.preventDefault();
        redeemCheckbox.checked = false;
        renderCart();
        setCartMessage('Na uplatnenie zľavy potrebuješ aspoň 100 GÓL bodov.');
        return;
      }
      event.preventDefault();
      if (!saveCart()) return;
      const firstItem = cart[0];
      const reference = `g90-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const pointsRedeemed = redeemCheckbox?.checked ? 100 : 0;
      try {
        localStorage.setItem('gol90-last-order', JSON.stringify(cart));
        localStorage.setItem('gol90-last-order-meta', JSON.stringify({
          reference,
          discountCents: pointsRedeemed ? 500 : 0,
          pointsRedeemed
        }));
      } catch (error) {
        console.error('Objednávku sa nepodarilo pripraviť na potvrdenie.', error);
        setCartMessage('Objednávku sa nepodarilo uložiť. Skontroluj nastavenia prehliadača a skús to znova.');
        return;
      }
      const confirmation = new URLSearchParams({
        objednane: '1',
        produkt: firstItem.id,
        velkost: firstItem.size,
        kusy: String(firstItem.quantity),
        ref: reference
      });
      navigateWithTransition(`dakujeme.html?${confirmation.toString()}`);
    });
    renderCart();
  }

  function setupGiftCards() {
    const form = document.getElementById('gift-card-form');
    if (!form) return;

    const recipientInput = document.getElementById('gift-recipient');
    const emailInput = document.getElementById('gift-email');
    const messageInput = document.getElementById('gift-message');
    const preview = document.getElementById('gift-card-preview');
    const previewRecipient = document.getElementById('gift-preview-recipient');
    const previewValue = document.getElementById('gift-preview-value');
    const previewMessage = document.getElementById('gift-preview-message');
    const previewEdition = document.getElementById('gift-preview-edition');
    const messageCount = document.getElementById('gift-message-count');
    const printButton = document.getElementById('gift-print-button');
    const status = document.getElementById('gift-card-status');
    const cartLink = document.getElementById('gift-cart-link');
    const designNames = {
      christmas: 'Vianočná edícia',
      matchday: 'Zápasový deň',
      retro: 'Retro tribúna'
    };

    function updatePreview() {
      const amount = Number(form.querySelector('input[name="gift-amount"]:checked')?.value || 25);
      const design = form.querySelector('input[name="gift-design"]:checked')?.value || 'christmas';
      previewRecipient.textContent = recipientInput.value.trim() || 'Meno obdarovaného';
      previewValue.textContent = formatPrice(amount * 100);
      previewMessage.textContent = messageInput.value.trim() || 'Nech ti to padá!';
      preview.dataset.giftDesign = design;
      previewEdition.textContent = designNames[design] || designNames.christmas;
      messageCount.textContent = `${messageInput.value.length} / 120`;
      printButton.disabled = !recipientInput.value.trim();
      status.textContent = '';
      status.hidden = true;
      cartLink.hidden = true;
    }

    form.addEventListener('input', updatePreview);
    form.addEventListener('change', updatePreview);
    form.querySelectorAll('[data-gift-message]').forEach((button) => {
      button.addEventListener('click', () => {
        messageInput.value = button.dataset.giftMessage;
        messageInput.dispatchEvent(new Event('input', { bubbles: true }));
        messageInput.focus();
      });
    });
    printButton.addEventListener('click', () => window.print());
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      validateEmail(emailInput);
      recipientInput.setCustomValidity(recipientInput.value.trim()
        ? ''
        : 'Zadaj meno obdarovaného.');
      if (!form.reportValidity()) return;

      const amount = Number(form.querySelector('input[name="gift-amount"]:checked')?.value);
      const id = `gift-card-${amount}`;
      const giftDetails = {
        recipient: recipientInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim(),
        design: designNames[form.querySelector('input[name="gift-design"]:checked')?.value] || designNames.christmas
      };
      if (!addToCart(id, 'digital', 1, giftDetails)) return;

      status.textContent = 'Darčeková karta bola pridaná do ukážkového košíka. E-mail sa neodoslal.';
      status.hidden = false;
      cartLink.hidden = false;
    });

    updatePreview();
  }

  function validateEmail(input) {
    const [localPart, domain, extraPart] = input.value.split('@');
    const validLocalPart = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
    const validDomain = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
    const isCompleteAddress = !extraPart && validLocalPart.test(localPart || '') && validDomain.test(domain || '');
    input.setCustomValidity(input.value && !isCompleteAddress
      ? 'Zadaj platnú e-mailovú adresu s úplnou doménou, napríklad meno@gmail.com.'
      : '');
  }

  function validatePassword(input) {
    const valid = input.value.length >= 8 &&
      /\p{L}/u.test(input.value) &&
      /\d/.test(input.value) &&
      /[^\p{L}\d\s]/u.test(input.value);
    input.setCustomValidity(input.value && !valid
      ? 'Heslo musí mať aspoň 8 znakov a obsahovať písmeno, číslo aj špeciálny znak.'
      : '');
  }

  function setupValidation() {
    document.querySelectorAll('input[type="email"]').forEach((input) => {
      input.addEventListener('input', () => validateEmail(input));
      input.addEventListener('blur', () => validateEmail(input));
    });
    const password = document.getElementById('registration-password');
    if (password) password.addEventListener('input', () => validatePassword(password));
    document.querySelectorAll('.registration-form').forEach((form) => {
      form.addEventListener('submit', (event) => {
        const email = form.querySelector('input[type="email"]');
        const passwordInput = form.querySelector('input[type="password"]');
        if (email) validateEmail(email);
        if (passwordInput) validatePassword(passwordInput);
        if (!form.checkValidity()) {
          event.preventDefault();
          form.reportValidity();
        }
      });
    });
  }

  function setupPhoneCountry() {
    const countrySelect = document.getElementById('phone-country');
    const prefix = document.getElementById('phone-prefix');
    if (!countrySelect || !prefix) return;

    const updatePrefix = () => {
      prefix.textContent = countrySelect.value;
    };
    countrySelect.addEventListener('change', updatePrefix);
    updatePrefix();
  }

  function readLoyaltyState() {
    try {
      const saved = localStorage.getItem(loyaltyPointsKey);
      if (saved === null) return { points: 0, processedOrders: [] };
      const state = JSON.parse(saved);
      if (!state || !Number.isSafeInteger(state.points) || state.points < 0 ||
        !Array.isArray(state.processedOrders) || state.processedOrders.some((reference) => typeof reference !== 'string')) {
        throw new TypeError('Stav vernostného programu nemá správny formát.');
      }
      return state;
    } catch (error) {
      console.error('Vernostný program sa nepodarilo načítať.', error);
      return null;
    }
  }

  function updateLoyaltyDisplay() {
    const output = document.getElementById('loyalty-points');
    if (!output) return;
    const state = readLoyaltyState();
    output.textContent = state ? String(state.points) : '—';
  }

  function setupProfile() {
    const form = document.getElementById('profile-form');
    const registrationForm = document.querySelector('.registration-form');
    const fields = {
      name: document.getElementById('profile-name'),
      email: document.getElementById('profile-email')
    };
    if (!form || !fields.name || !fields.email) return;

    const setMessage = (message) => {
      const output = document.getElementById('profile-message');
      output.textContent = message;
      output.hidden = false;
    };
    const updateSummary = (profile) => {
      const name = profile?.name || '';
      const email = profile?.email || '';
      const initial = name.trim().charAt(0).toLocaleUpperCase('sk') || 'G';
      document.getElementById('profile-panel-name').textContent = name || 'Vitaj vo svojom profile';
      document.getElementById('profile-panel-email').textContent = email || 'Hosťovský profil';
      document.getElementById('profile-trigger-label').textContent = name ? name.split(/\s+/)[0] : 'Môj profil';
      document.getElementById('profile-avatar').textContent = initial;
      document.getElementById('profile-panel-avatar').textContent = initial;
    };
    let profile = null;
    try {
      const saved = localStorage.getItem(profileKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.name === 'string' && typeof parsed.email === 'string') profile = parsed;
      }
    } catch (error) {
      console.error('Profil sa nepodarilo načítať.', error);
      setMessage('Profil sa nepodarilo načítať z tohto prehliadača.');
    }

    const fillProfile = (savedProfile) => {
      if (!savedProfile) return;
      fields.name.value = savedProfile.name;
      fields.email.value = savedProfile.email;
      updateSummary(savedProfile);
    };
    fillProfile(profile);
    updateLoyaltyDisplay();
    window.addEventListener('storage', (event) => {
      if (event.key === loyaltyPointsKey) updateLoyaltyDisplay();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      validateEmail(fields.email);
      if (!form.reportValidity()) return;
      profile = { name: fields.name.value.trim(), email: fields.email.value.trim() };
      try {
        localStorage.setItem(profileKey, JSON.stringify(profile));
      } catch (error) {
        console.error('Profil sa nepodarilo uložiť.', error);
        setMessage('Profil sa nepodarilo uložiť. Skontroluj nastavenia prehliadača.');
        return;
      }
      updateSummary(profile);
      setMessage('Profil bol uložený v tomto prehliadači.');
      if (registrationForm) {
        document.getElementById('registration-name').value = profile.name;
        document.getElementById('registration-email').value = profile.email;
      }
      const accountMenu = form.closest('.account-menu');
      if (accountMenu) {
        accountMenu.open = false;
        accountMenu.querySelector('summary')?.focus();
      }
    });

    if (registrationForm) {
      registrationForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const registrationEmail = document.getElementById('registration-email');
        const registrationPassword = document.getElementById('registration-password');
        validateEmail(registrationEmail);
        validatePassword(registrationPassword);
        if (!registrationForm.reportValidity()) return;
        profile = {
          name: document.getElementById('registration-name').value.trim(),
          email: document.getElementById('registration-email').value.trim()
        };
        try {
          localStorage.setItem(profileKey, JSON.stringify(profile));
        } catch (error) {
          console.error('Profil sa nepodarilo uložiť.', error);
          const notice = registrationForm.querySelector('.registration-notice');
          notice.textContent = 'Profil sa nepodarilo uložiť. Skontroluj nastavenia prehliadača a skús to znova.';
          return;
        }
        navigateWithTransition('registracia.html');
      });
    }

    const orderSummary = document.getElementById('profile-order-summary');
    if (orderSummary) {
      try {
        const lastOrder = JSON.parse(localStorage.getItem('gol90-last-order') || 'null');
        if (Array.isArray(lastOrder) && lastOrder.length) {
          const validItems = lastOrder.filter((item) => item && products[item.id] && Number.isInteger(item.quantity) && item.quantity >= 1);
          if (validItems.length) {
            const total = validItems.reduce((sum, item) => sum + getItemUnitPrice(products[item.id], item) * item.quantity, 0);
            orderSummary.textContent = `${validItems.length} položiek · spolu ${formatPrice(total)}`;
          }
        }
        window.addEventListener('storage', (event) => {
          if (event.key !== profileKey) return;
          try {
            profile = event.newValue ? JSON.parse(event.newValue) : null;
            if (profile && typeof profile.name === 'string' && typeof profile.email === 'string') {
              fillProfile(profile);
            } else {
              profile = null;
              fields.name.value = '';
              fields.email.value = '';
              updateSummary(null);
            }
          } catch (error) {
            console.error('Zmena profilu sa nepodarilo načítať.', error);
            setMessage('Zmenu profilu sa nepodarilo načítať.');
          }
        });
      } catch (error) {
        console.error('Poslednú objednávku profilu sa nepodarilo načítať.', error);
        orderSummary.textContent = 'Poslednú objednávku sa nepodarilo načítať.';
      }
    }
  }

  function setupCatalogPagination() {
    const grid = document.querySelector('.product-grid');
    const pagination = document.querySelector('.catalog-pagination');
    if (!grid || !pagination) return;

    const firstPageProducts = new Set([
      'real-madrid',
      'nike-mercurial',
      'arsenal',
      'nike-tiempo',
      'training-jersey',
      'team-red-jersey',
      'retro-stripe-jersey',
      'adidas-copa-boots',
      'adidas-speed-boots'
    ]);
    const cards = [...grid.querySelectorAll('.product-card')];
    cards.sort((left, right) => {
      const leftId = left.querySelector('input[name="produkt"]')?.value;
      const rightId = right.querySelector('input[name="produkt"]')?.value;
      return Number(!firstPageProducts.has(leftId)) - Number(!firstPageProducts.has(rightId));
    }).forEach((card) => grid.append(card));
    const pageSize = 9;
    const pageCount = Math.max(1, Math.ceil(cards.length / pageSize));
    const pageNumbers = pagination.querySelector('.catalog-page-numbers');
    if (!pageNumbers) return;
    const pageNumberNodes = Array.from({ length: pageCount }, (_, index) => {
      const page = index + 1;
      const nodes = [];
      if (page > 1) {
        const separator = document.createElement('span');
        separator.setAttribute('aria-hidden', 'true');
        separator.textContent = '/';
        nodes.push(separator);
      }
      const button = document.createElement('button');
      button.className = 'catalog-page-number';
      button.type = 'button';
      button.dataset.catalogPage = String(page);
      button.setAttribute('aria-label', `Strana ${page}`);
      button.textContent = String(page);
      nodes.push(button);
      return nodes;
    }).flat();
    pageNumbers.replaceChildren(...pageNumberNodes);
    const pageButtons = [...pageNumbers.querySelectorAll('[data-catalog-page]')];
    const previousButton = document.getElementById('catalog-previous');
    const nextButton = document.getElementById('catalog-next');
    const status = document.getElementById('catalog-page-status');
    const searchInput = document.getElementById('catalog-search-input');
    const searchStatus = document.getElementById('catalog-search-status');
    const noResults = document.getElementById('catalog-no-results');
    const categoryButtons = [...document.querySelectorAll('[data-catalog-category]')];
    const sortSelect = document.getElementById('catalog-sort');
    const resetButton = document.getElementById('catalog-reset');
    let currentPage = 1;
    let searchQuery = '';
    let activeCategory = 'all';

    const normalizeText = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('sk');
    const getProductId = (card) => card.querySelector('input[name="produkt"]')?.value;
    const getCardCurrentPrice = (card) => {
      const id = getProductId(card);
      return getCurrentPrice(products[id], { edition: card.querySelector('[name="edicia"]')?.value });
    };
    const categoryByProduct = (id) => {
      if (['real-madrid', 'arsenal', 'training-jersey', 'team-red-jersey', 'retro-stripe-jersey'].includes(id)) return 'jerseys';
      if (bootProductIds.has(id)) return 'boots';
      if (['adidas-ball', 'match-ball'].includes(id)) return 'balls';
      return 'accessories';
    };

    function showPage(page) {
      currentPage = Math.max(1, Math.min(pageCount, page));
      let matchingCards = cards.filter((card) => {
        const searchableText = normalizeText(`${card.querySelector('.product-info')?.textContent || ''} ${card.querySelector('.product-tag')?.textContent || ''}`);
        const categoryMatches = activeCategory === 'all' ||
          (activeCategory === 'favorites' ? favorites.includes(getProductId(card)) : categoryByProduct(getProductId(card)) === activeCategory);
        return categoryMatches && (!searchQuery || searchableText.includes(searchQuery));
      });
      if (sortSelect.value === 'price-ascending') {
        matchingCards.sort((left, right) => getCardCurrentPrice(left) - getCardCurrentPrice(right));
      } else if (sortSelect.value === 'price-descending') {
        matchingCards.sort((left, right) => getCardCurrentPrice(right) - getCardCurrentPrice(left));
      } else if (sortSelect.value === 'name') {
        matchingCards.sort((left, right) => left.querySelector('h3').textContent.localeCompare(right.querySelector('h3').textContent, 'sk'));
      }
      const hasActiveFilter = Boolean(searchQuery) || activeCategory !== 'all';
      const hasActiveSort = sortSelect.value !== 'default';
      if (resetButton) resetButton.hidden = !hasActiveFilter && !hasActiveSort;
      cards.forEach((card) => {
        const productId = getProductId(card);
        const productPage = Math.floor(cards.indexOf(card) / pageSize) + 1;
        card.hidden = !matchingCards.includes(card) || (!hasActiveFilter && !hasActiveSort && productPage !== currentPage);
      });
      matchingCards.forEach((card) => grid.append(card));
      noResults.hidden = matchingCards.length !== 0;
      searchStatus.textContent = hasActiveFilter || hasActiveSort ? `Nájdených: ${matchingCards.length} produktov` : '';
      pagination.hidden = hasActiveFilter || hasActiveSort;
      categoryButtons.forEach((button) => {
        const selected = button.dataset.catalogCategory === activeCategory;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      pageButtons.forEach((button) => {
        const isCurrent = Number(button.dataset.catalogPage) === currentPage;
        button.classList.toggle('is-current', isCurrent);
        if (isCurrent) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
      });
      previousButton.disabled = currentPage === 1;
      nextButton.disabled = currentPage === pageCount;
      status.textContent = `Strana ${currentPage} z ${pageCount}`;
    }

    pageButtons.forEach((button) => {
      button.addEventListener('click', () => showPage(Number(button.dataset.catalogPage)));
    });
    previousButton.addEventListener('click', () => showPage(currentPage - 1));
    nextButton.addEventListener('click', () => showPage(currentPage + 1));
    searchInput.addEventListener('input', () => {
      searchQuery = normalizeText(searchInput.value.trim());
      showPage(1);
    });
    categoryButtons.forEach((button) => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.catalogCategory;
        showPage(1);
      });
    });
    sortSelect.addEventListener('change', () => showPage(1));
    if (resetButton) {
      resetButton.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        activeCategory = 'all';
        sortSelect.value = 'default';
        showPage(1);
        searchInput.focus();
      });
    }
    showPage(currentPage);
  }

  function setupBootFinder() {
    const form = document.getElementById('boot-finder-form');
    const results = document.getElementById('boot-finder-results');
    if (!form || !results) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const surface = document.getElementById('boot-surface').value;
      const playStyle = document.getElementById('boot-style').value;
      const budget = Number(document.getElementById('boot-budget').value) * 100;
      const boots = Object.entries(products).filter(([, product]) => product.surface);
      const surfaceMatches = boots.filter(([, product]) =>
        surface === 'either' || product.surface === surface
      );
      const withinBudget = surfaceMatches.filter(([, product]) => getCurrentPrice(product) <= budget);
      const exactMatches = withinBudget.filter(([, product]) =>
        playStyle === 'any' || product.playStyle === playStyle
      );
      const recommendations = (exactMatches.length ? exactMatches : withinBudget.length ? withinBudget : surfaceMatches)
        .sort((left, right) => {
          const leftStyleMatch = playStyle === 'any' || left[1].playStyle === playStyle ? 0 : 1;
          const rightStyleMatch = playStyle === 'any' || right[1].playStyle === playStyle ? 0 : 1;
          return leftStyleMatch - rightStyleMatch ||
            Math.abs(getCurrentPrice(left[1]) - budget) - Math.abs(getCurrentPrice(right[1]) - budget);
        })
        .slice(0, 3);

      results.replaceChildren();
      const intro = document.createElement('p');
      intro.className = 'boot-results-intro';
      intro.textContent = exactMatches.length
        ? 'Tieto modely zodpovedajú povrchu, štýlu aj rozpočtu:'
        : withinBudget.length
          ? 'Presná zhoda sa nenašla, ale tieto modely spĺňajú povrch a rozpočet:'
          : 'V rozpočte sme nenašli model na zvolený povrch. Tu sú najbližšie možnosti:';
      results.append(intro);

      recommendations.forEach(([id, product]) => {
        const link = document.createElement('a');
        link.className = 'boot-result';
        link.href = `detail.html?produkt=${encodeURIComponent(id)}`;
        const copy = document.createElement('span');
        const name = document.createElement('strong');
        name.textContent = product.name;
        const details = document.createElement('small');
        details.textContent = `${product.surface === 'artificial' ? 'Umelá tráva · AG' : 'Prírodná tráva · FG'} · ${product.playStyle === 'speed' ? 'rýchlostný štýl' : 'kontrola a pohodlie'}`;
        copy.append(name, details);
        const price = document.createElement('strong');
        price.textContent = formatPrice(getCurrentPrice(product));
        link.append(copy, price);
        results.append(link);
      });
      results.hidden = recommendations.length === 0;
      if (!recommendations.length) {
        intro.textContent = 'Pre tento povrch zatiaľ nemáme odporúčanie. Skús zvoliť rôzne povrchy.';
      }
    });
  }

  function setupProductComparison() {
    const grid = document.querySelector('.product-grid');
    const toolbar = document.getElementById('compare-toolbar');
    const dialog = document.getElementById('compare-dialog');
    const tableBody = document.getElementById('compare-table-body');
    const openButton = document.getElementById('compare-open');
    const clearButton = document.getElementById('compare-clear');
    const count = document.getElementById('compare-count');
    const countLabel = document.getElementById('compare-label');
    const hint = toolbar?.querySelector('small');
    if (!grid || !toolbar || !dialog || !tableBody || !openButton || !clearButton || !count || !countLabel || !hint) return;

    const cards = [...grid.querySelectorAll('.product-card')];
    const categoryLabels = {
      jerseys: 'Dresy',
      boots: 'Kopačky',
      balls: 'Lopty',
      accessories: 'Doplnky'
    };
    const getId = (card) => card.querySelector('input[name="produkt"]')?.value;
    const getCard = (id) => cards.find((card) => getId(card) === id);
    const save = () => {
      try {
        localStorage.setItem(compareKey, JSON.stringify(comparedProducts));
        return true;
      } catch (error) {
        console.error('Porovnanie produktov sa nepodarilo uložiť.', error);
        return false;
      }
    };

    function render() {
      toolbar.hidden = comparedProducts.length === 0;
      count.textContent = String(comparedProducts.length);
      countLabel.textContent = comparedProducts.length === 1
        ? ' produkt vybraný na porovnanie'
        : comparedProducts.length >= 2 && comparedProducts.length <= 4
          ? ' produkty vybrané na porovnanie'
          : ' produktov vybraných na porovnanie';
      openButton.disabled = comparedProducts.length < 2;
      hint.textContent = comparedProducts.length === 3
        ? 'Dosiahol si limit troch produktov.'
        : 'Vyber aspoň dva produkty, najviac tri.';
      cards.forEach((card) => {
        const id = getId(card);
        let button = card.querySelector('.compare-toggle');
        if (!button) {
          button = document.createElement('button');
          button.className = 'compare-toggle';
          button.type = 'button';
          button.addEventListener('click', () => {
            const productId = getId(card);
            if (comparedProducts.includes(productId)) {
              comparedProducts = comparedProducts.filter((selectedId) => selectedId !== productId);
            } else if (comparedProducts.length < 3) {
              comparedProducts = [...comparedProducts, productId];
            } else {
              hint.textContent = 'Na porovnanie môžeš vybrať najviac tri produkty.';
              return;
            }
            if (!save()) {
              comparedProducts = readCompare();
              render();
              hint.textContent = 'Porovnanie sa nepodarilo uložiť. Skontroluj úložisko prehliadača.';
              return;
            }
            render();
          });
          card.append(button);
        }
        const selected = comparedProducts.includes(id);
        button.textContent = selected ? '✓ Vybrané na porovnanie' : '＋ Porovnať';
        button.setAttribute('aria-pressed', String(selected));
        button.setAttribute('aria-label', `${selected ? 'Odobrať' : 'Pridať'} ${products[id].name} ${selected ? 'z' : 'do'} porovnania`);
        button.disabled = !selected && comparedProducts.length >= 3;
      });
    }

    function renderComparison() {
      const selectedCards = comparedProducts.map(getCard).filter(Boolean);
      const specs = [
        ['Produkt', (card) => card.querySelector('.product-info h3')?.textContent || ''],
        ['Cena', (card) => formatPrice(getCurrentPrice(products[getId(card)], {
          edition: card.querySelector('[name="edicia"]')?.value
        }))],
        ['Kategória', (card) => {
          const id = getId(card);
          const category = ['real-madrid', 'arsenal', 'training-jersey', 'team-red-jersey', 'retro-stripe-jersey'].includes(id)
            ? 'jerseys'
            : bootProductIds.has(id)
              ? 'boots'
              : ['adidas-ball', 'match-ball'].includes(id) ? 'balls' : 'accessories';
          return categoryLabels[category];
        }],
        ['Veľkosti', (card) => {
          const radioSizes = [...card.querySelectorAll('.size-options label span')].map((size) => size.textContent.trim());
          const selectSizes = [...card.querySelectorAll('select[name="velkost"] option')].map((size) => size.textContent.trim());
          return [...radioSizes, ...selectSizes].join(', ') || '—';
        }],
        ['Hlavná vlastnosť', (card) => card.querySelector('.product-info p')?.textContent || '—']
      ];
      tableBody.replaceChildren(...specs.map(([label, getValue]) => {
        const row = document.createElement('tr');
        const heading = document.createElement('th');
        heading.scope = 'row';
        heading.textContent = label;
        row.append(heading);
        selectedCards.forEach((card) => {
          const cell = document.createElement('td');
          cell.textContent = getValue(card);
          row.append(cell);
        });
        return row;
      }));
    }

    openButton.addEventListener('click', () => {
      if (comparedProducts.length < 2) return;
      renderComparison();
      dialog.showModal();
    });
    document.getElementById('compare-close')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    clearButton.addEventListener('click', () => {
      comparedProducts = [];
      if (!save()) {
        comparedProducts = readCompare();
        render();
        hint.textContent = 'Porovnanie sa nepodarilo uložiť. Skontroluj úložisko prehliadača.';
        return;
      }
      render();
    });
    window.addEventListener('storage', (event) => {
      if (event.key !== compareKey) return;
      comparedProducts = readCompare();
      render();
    });
    render();
  }

  function setupBundleBuilder() {
    const form = document.getElementById('bundle-builder');
    const roleSelect = document.getElementById('bundle-role');
    const clothingSize = document.getElementById('bundle-clothing-size');
    const footwearSize = document.getElementById('bundle-footwear-size');
    const gloveSize = document.getElementById('bundle-glove-size');
    const footwearRow = document.getElementById('bundle-footwear-row');
    const gloveRow = document.getElementById('bundle-glove-row');
    const includes = document.getElementById('bundle-includes');
    const total = document.getElementById('bundle-total');
    const status = document.getElementById('bundle-status');
    const cartLink = document.getElementById('bundle-cart-link');
    if (!form || !roleSelect || !clothingSize || !footwearSize || !gloveSize ||
      !footwearRow || !gloveRow || !includes || !total || !status || !cartLink) return;

    footwearSize.replaceChildren(...products['nike-mercurial'].sizes.map((size) => new Option(size, size)));
    const getItems = () => {
      const size = clothingSize.value;
      if (roleSelect.value === 'goalkeeper') {
        return [
          { id: 'training-jersey', size, quantity: 1 },
          { id: 'gloves', size: gloveSize.value, quantity: 1 },
          { id: 'match-ball', size: '5', quantity: 1 }
        ];
      }
      if (roleSelect.value === 'defender') {
        return [
          { id: 'arsenal', size, quantity: 1 },
          { id: 'nike-tiempo', size: footwearSize.value, quantity: 1 },
          { id: 'shin-guards', size: 'M', quantity: 1 }
        ];
      }
      return [
        { id: 'real-madrid', size, quantity: 1 },
        { id: 'nike-mercurial', size: footwearSize.value, quantity: 1 },
        { id: 'match-ball', size: '5', quantity: 1 }
      ];
    };

    const render = () => {
      const goalkeeper = roleSelect.value === 'goalkeeper';
      footwearRow.hidden = goalkeeper;
      gloveRow.hidden = !goalkeeper;
      const items = getItems();
      includes.replaceChildren(...items.map((item) => {
        const listItem = document.createElement('li');
        const product = products[item.id];
        const sizeLabel = item.size === 'univerzalna' ? '' : ` · ${item.size}`;
        listItem.textContent = `${product.name}${sizeLabel}`;
        const price = document.createElement('strong');
        price.textContent = formatPrice(getCurrentPrice(product));
        listItem.append(price);
        return listItem;
      }));
      total.textContent = formatPrice(items.reduce((sum, item) => sum + getCurrentPrice(products[item.id]), 0));
    };

    form.addEventListener('input', render);
    form.addEventListener('change', render);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!addItemsToCart(getItems())) {
        status.textContent = 'Zostavu sa nepodarilo uložiť. Skontroluj košík a nastavenia prehliadača.';
        return;
      }
      status.textContent = 'Celá zostava bola pridaná do ukážkového košíka.';
      cartLink.hidden = false;
    });
    render();
  }

  function setupMatchdayBuilder() {
    const form = document.getElementById('matchday-builder');
    const jerseySelect = document.getElementById('matchday-jersey');
    const jerseySize = document.getElementById('matchday-jersey-size');
    const bootsSelect = document.getElementById('matchday-boots');
    const bootsSize = document.getElementById('matchday-boots-size');
    const editionSelect = document.getElementById('matchday-edition');
    const editionPicker = document.getElementById('matchday-edition-picker');
    const addBall = document.getElementById('matchday-add-ball');
    const addGuards = document.getElementById('matchday-add-guards');
    const summary = document.getElementById('matchday-summary-list');
    const total = document.getElementById('matchday-total');
    const status = document.getElementById('matchday-status');
    const cartLink = document.getElementById('matchday-cart-link');
    if (!form || !jerseySelect || !jerseySize || !bootsSelect || !bootsSize ||
      !editionSelect || !editionPicker || !addBall || !addGuards || !summary || !total || !status || !cartLink) return;

    const artwork = {
      'real-madrid': { image: 'dres-real-madrid.png', alt: 'Biely dres Real Madrid' },
      arsenal: { image: 'https://images.unsplash.com/photo-1577212017184-80cc0da11082?auto=format&fit=crop&w=800&q=80', alt: 'Červeno-biely dres Arsenal' },
      'training-jersey': { image: 'treningovy-dres.png', alt: 'Tréningový dres GÓL 90' },
      'team-red-jersey': { image: 'https://images.unsplash.com/photo-1772474659559-7d009fef11df?auto=format&fit=crop&w=800&q=80', alt: 'Červený futbalový dres' },
      'retro-stripe-jersey': { image: 'https://images.unsplash.com/photo-1616124619460-ff4ed8f4683c?auto=format&fit=crop&w=800&q=80', alt: 'Pruhovaný retro dres' },
      'nike-mercurial': { image: 'https://images.unsplash.com/photo-1620650663852-9ff13eb84d8f?auto=format&fit=crop&w=800&q=80', alt: 'Futbalové kopačky Nike Mercurial' },
      'nike-tiempo': { image: 'https://images.unsplash.com/photo-1620650663852-9ff13eb84d8f?auto=format&fit=crop&w=800&q=80', alt: 'Futbalové kopačky Nike Tiempo' },
      'adidas-copa-boots': { image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=800&q=80', alt: 'Futbalové kopačky Adidas Copa' },
      'adidas-speed-boots': { image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80', alt: 'Futbalové kopačky Adidas Speed' },
      'nike-vapor-17-boots': { image: 'https://images.unsplash.com/photo-1451256656121-9ffc0c898a49?auto=format&fit=crop&w=800&q=80', alt: 'Červenooranžová futbalová kopačka pri hre na tráve' },
      'nike-superfly-11-boots': { image: 'https://images.unsplash.com/photo-1768696082140-e042cf8223e7?auto=format&fit=crop&w=800&q=80', alt: 'Čierna futbalová kopačka s modrými detailmi' },
      'nike-phantom-6-boots': { image: 'https://images.unsplash.com/photo-1597274707167-0c880e6c72d0?auto=format&fit=crop&w=800&q=80', alt: 'Biele futbalové kopačky s ružovými detailmi' },
      'nike-tiempo-maestro-boots': { image: 'https://images.unsplash.com/photo-1674023797418-5df05e00b6cd?auto=format&fit=crop&w=800&q=80', alt: 'Modrá futbalová kopačka s limetkovými detailmi' },
      'adidas-f50-hyperfast-boots': { image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80', alt: 'Oranžové futbalové kopačky adidas na ihrisku' },
      'adidas-predator-boots': { image: 'https://images.unsplash.com/photo-1545290211-eab92ace93ea?auto=format&fit=crop&w=800&q=80', alt: 'Červeno-čierna futbalová kopačka na bielom pozadí' },
      'adidas-adipure-boots': { image: 'https://images.unsplash.com/photo-1684355414454-ed132f6c41cd?auto=format&fit=crop&w=800&q=80', alt: 'Pár svetlých futbalových kopačiek na tmavom pozadí' }
    };
    const editionDescriptions = {
      academy: 'TRÉNING',
      pro: 'PRAVIDELNÁ HRA',
      elite: 'TOP VÝBAVA'
    };
    const ballPrice = document.getElementById('matchday-ball-price');
    const guardsPrice = document.getElementById('matchday-guards-price');
    const itemCount = document.getElementById('matchday-item-count');

    bootsSize.replaceChildren(...products['nike-mercurial'].sizes.map((size) => new Option(size, size)));
    bootsSize.value = '42';

    const renderEditionPicker = () => {
      const options = editionPicker.querySelector('.edition-options');
      options.replaceChildren(...Object.entries(products[bootsSelect.value].editions).map(([edition]) => {
        const label = document.createElement('label');
        label.className = 'edition-option';
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'matchday-edition-choice';
        radio.value = edition;
        const card = document.createElement('span');
        card.className = 'edition-option-card';
        const name = document.createElement('strong');
        name.textContent = editionNames[edition];
        const description = document.createElement('small');
        description.textContent = editionDescriptions[edition];
        const price = document.createElement('b');
        card.append(name, description, price);
        label.append(radio, card);
        radio.addEventListener('change', () => {
          if (!radio.checked) return;
          editionSelect.value = edition;
          render();
        });
        return label;
      }));
    };

    const getItems = () => {
      const items = [
        { id: jerseySelect.value, size: jerseySize.value, quantity: 1 },
        { id: bootsSelect.value, size: bootsSize.value, quantity: 1, edition: editionSelect.value }
      ];
      if (addBall.checked) items.push({ id: 'adidas-ball', size: '5', quantity: 1 });
      if (addGuards.checked) items.push({ id: 'shin-guards', size: 'M', quantity: 1 });
      return items;
    };

    const render = () => {
      const jersey = products[jerseySelect.value];
      const boots = products[bootsSelect.value];
      const items = getItems();
      const jerseyArt = artwork[jerseySelect.value];
      const bootsArt = artwork[bootsSelect.value];
      document.getElementById('matchday-jersey-image').src = jerseyArt.image;
      document.getElementById('matchday-jersey-image').alt = jerseyArt.alt;
      document.getElementById('matchday-boots-image').src = bootsArt.image;
      document.getElementById('matchday-boots-image').alt = bootsArt.alt;
      document.getElementById('matchday-jersey-name').textContent = jersey.name;
      document.getElementById('matchday-jersey-size-label').textContent = `VEĽKOSŤ ${jerseySize.value}`;
      document.getElementById('matchday-boots-name').textContent = boots.name;
      document.getElementById('matchday-edition-label').textContent =
        `${editionNames[editionSelect.value].toLocaleUpperCase('sk')} · EU ${bootsSize.value}`;
      ballPrice.textContent = formatPrice(getCurrentPrice(products['adidas-ball']));
      guardsPrice.textContent = formatPrice(getCurrentPrice(products['shin-guards']));

      editionPicker.querySelectorAll('.edition-option').forEach((option) => {
        const radio = option.querySelector('input');
        const selected = radio.value === editionSelect.value;
        radio.checked = selected;
        option.classList.toggle('is-selected', selected);
        option.querySelector('b').textContent = formatPrice(getCurrentPrice(boots, { edition: radio.value }));
      });

      summary.replaceChildren(...items.map((item) => {
        const product = products[item.id];
        const row = document.createElement('li');
        const copy = document.createElement('span');
        const name = document.createElement('strong');
        name.textContent = product.name;
        const details = document.createElement('small');
        details.textContent = item.edition
          ? `${editionNames[item.edition]} · veľkosť ${item.size}`
          : `Veľkosť ${item.size}`;
        copy.append(name, details);
        const price = document.createElement('b');
        price.textContent = formatPrice(getCurrentPrice(product, item));
        row.append(copy, price);
        return row;
      }));
      total.textContent = formatPrice(items.reduce((sum, item) =>
        sum + getCurrentPrice(products[item.id], item), 0));
      itemCount.textContent = `${items.length} ${items.length === 1 ? 'KÚSOK' : 'KÚSKY'}`;
    };

    [jerseySelect, jerseySize, bootsSize, addBall, addGuards].forEach((control) =>
      control.addEventListener('change', render));
    bootsSelect.addEventListener('change', () => {
      editionSelect.value = 'academy';
      renderEditionPicker();
      render();
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!addItemsToCart(getItems())) {
        status.textContent = 'Zostavu sa nepodarilo pridať. Skontroluj košík a skús to znova.';
        return;
      }
      status.textContent = 'Celá zostava je v košíku. Pred objednaním môžeš upraviť jednotlivé položky.';
      cartLink.hidden = false;
    });

    renderEditionPicker();
    render();
  }

  function setupPenaltyGame() {
    const game = document.getElementById('penalty-game');
    if (!game) return;

    const goalsOutput = document.getElementById('penalty-goals');
    const attemptsOutput = document.getElementById('penalty-attempts');
    const bestOutput = document.getElementById('penalty-best');
    const status = document.getElementById('penalty-status');
    const pitch = document.getElementById('penalty-pitch');
    const keeper = document.getElementById('penalty-keeper');
    const ball = document.getElementById('penalty-ball');
    const badge = document.getElementById('penalty-achievement');
    const replayButton = document.getElementById('penalty-replay');
    const shotButtons = [...game.querySelectorAll('[data-shot-zone]')];
    if (!goalsOutput || !attemptsOutput || !bestOutput || !status || !pitch ||
      !keeper || !ball || !badge || !replayButton || shotButtons.length !== 3) return;

    const maxShots = 5;
    const bestKey = 'gol90-penalty-best';
    const badgeKey = 'gol90-penalty-badge';
    const shotZones = ['left', 'center', 'right'];
    let shots = 0;
    let goals = 0;
    let best = 0;
    let badgeUnlocked = false;
    let locked = false;

    try {
      const savedBest = localStorage.getItem(bestKey);
      if (savedBest !== null) {
        const parsedBest = Number(savedBest);
        if (Number.isInteger(parsedBest) && parsedBest >= 0 && parsedBest <= maxShots) {
          best = parsedBest;
        } else {
          console.error('Osobný rekord penaltovej hry nemá správny formát.');
        }
      }
      badgeUnlocked = localStorage.getItem(badgeKey) === 'true';
    } catch (error) {
      console.error('Údaje penaltovej hry sa nepodarilo načítať.', error);
    }

    const updateScore = () => {
      goalsOutput.textContent = String(goals);
      attemptsOutput.textContent = `${shots} / ${maxShots}`;
      bestOutput.textContent = String(best);
    };

    const saveBest = () => {
      try {
        localStorage.setItem(bestKey, String(best));
      } catch (error) {
        console.error('Osobný rekord penaltovej hry sa nepodarilo uložiť.', error);
      }
    };

    const saveBadge = () => {
      try {
        localStorage.setItem(badgeKey, 'true');
      } catch (error) {
        console.error('Odznak penaltovej hry sa nepodarilo uložiť.', error);
      }
    };

    badge.hidden = !badgeUnlocked;
    updateScore();

    shotButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (locked || shots >= maxShots) return;
        const selectedZone = button.dataset.shotZone;
        if (!shotZones.includes(selectedZone)) return;

        locked = true;
        shots += 1;
        shotButtons.forEach((shotButton) => {
          shotButton.disabled = true;
        });
        pitch.classList.remove('is-goal', 'is-saved');
        status.removeAttribute('data-result');
        status.textContent = 'Strela letí na bránu...';

        const keeperZone = shotZones[Math.floor(Math.random() * shotZones.length)];
        const shotOffset = selectedZone === 'left' ? -Math.min(145, window.innerWidth * 0.28)
          : selectedZone === 'right' ? Math.min(145, window.innerWidth * 0.28)
            : 0;
        keeper.dataset.dive = keeperZone;
        ball.style.setProperty('--shot-offset', `${shotOffset}px`);
        ball.classList.remove('is-kicking');
        requestAnimationFrame(() => ball.classList.add('is-kicking'));

        window.setTimeout(() => {
          const saved = selectedZone === keeperZone;
          if (!saved) goals += 1;
          updateScore();
          pitch.classList.add(saved ? 'is-saved' : 'is-goal');
          status.dataset.result = saved ? 'saved' : 'goal';
          status.textContent = saved
            ? 'Brankár uhádol smer a zneškodnil strelu.'
            : 'GÓL! Brankára si poslal na druhú stranu.';

          if (shots === maxShots) {
            if (goals > best) {
              best = goals;
              saveBest();
              updateScore();
            }
            if (goals >= 3 && !badgeUnlocked) {
              badgeUnlocked = true;
              badge.hidden = false;
              saveBadge();
              status.textContent += ' Získal si odznak Penaltový strelec!';
            }
            status.textContent += ` Séria dokončená: ${goals} z ${maxShots} gólov.`;
          } else {
            status.textContent += ` Zostáva ${maxShots - shots} ${maxShots - shots === 1 ? 'pokus' : 'pokusy'}.`;
          }

          window.setTimeout(() => {
            ball.classList.remove('is-kicking');
            ball.style.removeProperty('--shot-offset');
            keeper.removeAttribute('data-dive');
            pitch.classList.remove('is-goal', 'is-saved');
            locked = false;
            if (shots < maxShots) {
              shotButtons.forEach((shotButton) => {
                shotButton.disabled = false;
              });
            } else {
              replayButton.hidden = false;
            }
          }, 450);
        }, 650);
      });
    });

    replayButton.addEventListener('click', () => {
      if (locked) return;
      shots = 0;
      goals = 0;
      replayButton.hidden = true;
      shotButtons.forEach((button) => {
        button.disabled = false;
      });
      status.removeAttribute('data-result');
      status.textContent = 'Nová séria! Vyber roh a vystreľ na bránu.';
      updateScore();
    });
  }

  function setupTheme() {
    const header = document.querySelector('.header-inner');
    if (!header) return;
    let preference = 'system';
    const systemTheme = window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;
    try {
      const savedPreference = localStorage.getItem(themeKey);
      if (savedPreference === 'dark' || savedPreference === 'light') preference = savedPreference;
    } catch (error) {
      console.error('Nastavenie témy sa nepodarilo načítať.', error);
    }

    const button = document.createElement('button');
    button.className = 'theme-toggle';
    button.type = 'button';
    button.innerHTML = `
      <span class="theme-toggle-icon" aria-hidden="true">
        <svg class="theme-icon-moon" viewBox="0 0 20 20"><path d="M16.8 12.5A7.3 7.3 0 0 1 7.5 3.2 7.4 7.4 0 1 0 16.8 12.5Z"/></svg>
        <svg class="theme-icon-sun" viewBox="0 0 20 20"><path d="M10 6.1a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8ZM9 1h2v3H9zm0 15h2v3H9zM1 9h3v2H1zm15 0h3v2h-3zM3.3 4.7l1.4-1.4 2.1 2.1-1.4 1.4zm10 10 1.4-1.4 2.1 2.1-1.4 1.4zm1.4-8.9 2.1-2.1 1.4 1.4-2.1 2.1zm-10 10 2.1-2.1 1.4 1.4-2.1 2.1z"/></svg>
      </span>
      <span class="theme-toggle-label"></span>
    `;

    function applyTheme() {
      const theme = preference === 'system'
        ? (systemTheme && systemTheme.matches ? 'dark' : 'light')
        : preference;
      document.body.dataset.theme = theme;
      button.querySelector('.theme-toggle-label').textContent = theme === 'dark' ? 'Svetlý režim' : 'Tmavý režim';
      button.setAttribute('aria-label', `Zapnúť ${theme === 'dark' ? 'svetlý' : 'tmavý'} režim`);
      button.title = `Zmeniť vzhľad${preference === 'system' ? ' podľa nastavenia zariadenia' : ''}`;
    }

    button.addEventListener('click', () => {
      preference = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(themeKey, preference);
      } catch (error) {
        console.error('Nastavenie témy sa nepodarilo uložiť.', error);
      }
    });
    if (systemTheme) {
      const followSystemTheme = () => {
        if (preference === 'system') applyTheme();
      };
      if (typeof systemTheme.addEventListener === 'function') {
        systemTheme.addEventListener('change', followSystemTheme);
      } else if (typeof systemTheme.addListener === 'function') {
        systemTheme.addListener(followSystemTheme);
      }
    }
    const accountControls = header.querySelector('.account-controls');
    if (accountControls) header.insertBefore(button, accountControls);
    else header.append(button);
    applyTheme();
  }

  function navigateWithTransition(destination) {
    const url = new URL(destination, window.location.href);
    if (navigationPending) return;
    navigationPending = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.location.assign(url.href);
      return;
    }
    document.body.classList.add('page-exit');
    window.setTimeout(() => window.location.assign(url.href), 180);
  }

  function setupBackToTop() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.type = 'button';
    button.hidden = true;
    button.setAttribute('aria-label', 'Späť na začiatok stránky');
    button.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m4 10 6-6 6 6-1.4 1.4L11 7.8V17H9V7.8l-3.6 3.6z"/></svg><span>Hore</span>';
    button.addEventListener('click', () => {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      window.scrollTo({ top: 0, behavior });
    });

    const updateVisibility = () => {
      button.hidden = window.scrollY < 480;
    };
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('pageshow', updateVisibility);
    document.body.append(button);
    updateVisibility();
  }

  function setupSpinWheel() {
    const launcher = document.getElementById('spin-wheel-open');
    const dialog = document.getElementById('spin-wheel-dialog');
    const wheel = document.getElementById('spin-wheel');
    const labels = document.getElementById('spin-wheel-labels');
    const spinButton = document.getElementById('spin-wheel-spin');
    const closeButton = document.getElementById('spin-wheel-close');
    const status = document.getElementById('spin-wheel-status');
    const result = document.getElementById('spin-wheel-result');
    const resultPrize = document.getElementById('spin-wheel-prize');
    const resultCode = document.getElementById('spin-wheel-code');
    const copyButton = document.getElementById('spin-wheel-copy');
    const useCodeLink = document.getElementById('spin-wheel-use-code');
    const launcherLabel = launcher?.querySelector('strong');
    if (!launcher || !dialog || !wheel || !labels || !spinButton || !closeButton ||
      !status || !result || !resultPrize || !resultCode || !copyButton || !useCodeLink || !launcherLabel) return;

    const segmentAngle = 360 / spinWheelPrizes.length;
    labels.replaceChildren(...spinWheelPrizes.map((prize, index) => {
      const label = document.createElement('span');
      label.className = 'spin-wheel-label';
      label.textContent = prize.label;
      label.style.transform =
        `translate(-50%, -50%) rotate(${index * segmentAngle}deg) translateY(-88px) rotate(${-index * segmentAngle}deg)`;
      return label;
    }));

    let spinning = false;
    const renderReward = (state) => {
      if (state === undefined) {
        launcherLabel.textContent = 'Koleso nedostupné';
        spinButton.disabled = true;
        result.hidden = true;
        status.textContent = 'Výhru sa nepodarilo načítať. Skontroluj nastavenia prehliadača.';
        return;
      }
      if (!state) {
        launcherLabel.textContent = 'Roztoč a vyhraj';
        spinButton.hidden = false;
        spinButton.disabled = false;
        spinButton.textContent = 'Roztočiť koleso';
        result.hidden = true;
        status.textContent = 'Každé zatočenie vyhráva. Výhra sa uloží v tomto prehliadači.';
        return;
      }

      launcherLabel.textContent = state.used ? 'Výhra uplatnená' : 'Tvoja výhra';
      spinButton.hidden = true;
      result.hidden = false;
      resultPrize.textContent = spinWheelPrizes[state.prizeIndex].label;
      resultCode.textContent = state.code;
      copyButton.hidden = state.used;
      useCodeLink.hidden = state.used;
      status.textContent = state.used
        ? 'Tento kód už bol použitý v ukážkovej objednávke.'
        : 'Kód môžeš uplatniť v košíku. Zostane uložený aj po obnovení stránky.';
    };

    launcher.addEventListener('click', () => {
      renderReward(readSpinWheelState());
      dialog.showModal();
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    spinButton.addEventListener('click', () => {
      if (spinning) return;
      const existingState = readSpinWheelState();
      if (existingState !== null) {
        renderReward(existingState);
        return;
      }

      const prizeIndex = Math.floor(Math.random() * spinWheelPrizes.length);
      const codeAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const codeSuffix = Array.from({ length: 6 }, () =>
        codeAlphabet[Math.floor(Math.random() * codeAlphabet.length)]
      ).join('');
      const state = { code: `GOL90-${codeSuffix}`, prizeIndex, applied: false, used: false };
      if (!saveSpinWheelState(state)) {
        status.textContent = 'Výhru sa nepodarilo uložiť. Skontroluj nastavenia prehliadača a skús to znova.';
        return;
      }

      spinning = true;
      spinButton.disabled = true;
      spinButton.textContent = 'Koleso sa točí…';
      status.textContent = 'Koleso sa točí. Držíme palce!';
      const rotation = 360 * 6 + (360 - (prizeIndex + 0.5) * segmentAngle);
      wheel.style.transform = `rotate(${rotation}deg)`;
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 5200;
      window.setTimeout(() => {
        spinning = false;
        renderReward(state);
      }, duration);
    });
    copyButton.addEventListener('click', async () => {
      const state = readSpinWheelState();
      if (!state || state.used) return;
      try {
        await navigator.clipboard.writeText(state.code);
        status.textContent = 'Kód bol skopírovaný.';
      } catch (error) {
        console.error('Zľavový kód sa nepodarilo skopírovať.', error);
        status.textContent = 'Kopírovanie sa nepodarilo. Kód môžeš označiť a skopírovať ručne.';
      }
    });

    renderReward(readSpinWheelState());
  }

  function setupPageTransitions() {
    const body = document.body;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function showPageEntrance() {
      navigationPending = false;
      body.classList.remove('page-exit', 'page-enter');
      if (reduceMotion.matches) return;
      body.classList.add('page-enter');
      window.setTimeout(() => body.classList.remove('page-enter'), 450);
    }

    showPageEntrance();
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) showPageEntrance();
    });
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.protocol !== window.location.protocol) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

      event.preventDefault();
      navigateWithTransition(destination.href);
    });
  }

  setupTheme();
  setupPageTransitions();
  setupBackToTop();
  setupSpinWheel();
  setupChristmasCampaign();
  setupBootEditionSelectors();
  setupPromoCarousel();
  setupHeaderCart();
  setupProfile();
  setupFavorites();
  setupValidation();
  setupGiftCards();
  setupPhoneCountry();
  setupCatalogPagination();
  setupBootFinder();
  setupProductComparison();
  setupBundleBuilder();
  setupMatchdayBuilder();
  setupPenaltyGame();
  setupJerseyPersonalization();
  setupStockDelivery();
  setupProductSelection();
  setupOrderPage();
  window.addEventListener('storage', (event) => {
    if (event.key === cartKey) {
      cart = readCart();
      renderCart();
    }
    if (event.key === favoritesKey) {
      favorites = readFavorites();
      renderFavorites();
      document.dispatchEvent(new CustomEvent('gol90:favorites-changed'));
    }
  });
})();
