
    /**
     * سفرة بيت - منصة الأسر المنتجة والتوصيل
     * Self-contained state, safe localStorage recovery, SVG media fallbacks,
     * and complete interactive flows across Customer, Merchant, Driver, and Admin.
     */
    const STORAGE_KEY = 'sufra_beit_v8_clean_state';

    const CATEGORIES = [
      { id: 'all', label: 'الكل', icon: '🍽️' },
      { id: 'شعبي', label: 'أكلات شعبية', icon: '🍲' },
      { id: 'حلويات', label: 'حلويات منزلية', icon: '🧁' },
      { id: 'معجنات', label: 'معجنات وفطائر', icon: '🥐' },
      { id: 'مشاوي', label: 'مشاوي وصواني', icon: '🥩' },
      { id: 'ضيافة', label: 'ضيافة ومناسبات', icon: '☕' }
    ];

    const FILTER_CHIPS = [
      { id: 'free_delivery', label: 'توصيل مجاني' },
      { id: 'open_now', label: 'مفتوحة الآن' },
      { id: 'nearby', label: 'قريبة' },
      { id: 'top_rated', label: 'الأعلى تقييمًا' },
      { id: 'lowest_price', label: 'الأقل سعرًا' },
      { id: 'fastest', label: 'الأسرع توصيلًا' },
      { id: 'offers', label: 'عروض وخصومات' }
    ];

    const ORDER_STAGES = [
      'تم استلام الطلب',
      'تم تأكيد طلبك من الأسرة المنتجة',
      'جاري التجهيز',
      'المندوب في طريقه لاستلام الطلب',
      'المندوب استلم الطلب',
      'خرج للتوصيل',
      'تم التوصيل',
      'تم إلغاء الطلب'
    ];

    // Safe inline SVG data-URI food & kitchen illustrations (never fail offline or block rendering)
    function makeFoodSvgDataUri(title, bgStart, bgEnd, emoji) {
      const safeTitle = String(title || 'سفرة بيت').slice(0, 22);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bgStart}"/>
            <stop offset="100%" stop-color="${bgEnd}"/>
          </linearGradient>
        </defs>
        <rect width="600" height="360" rx="24" fill="url(#g)"/>
        <circle cx="300" cy="145" r="68" fill="#ffffff" fill-opacity="0.88"/>
        <text x="300" y="168" font-size="64" text-anchor="middle">${emoji}</text>
        <rect x="110" y="236" width="380" height="46" rx="14" fill="#111827" fill-opacity="0.82"/>
        <text x="300" y="266" font-size="22" font-family="Cairo, Arial, sans-serif" font-weight="800" fill="#FFC300" text-anchor="middle">${safeTitle}</text>
      </svg>`;
      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function createDefaultState() {
      return {
        selectedLocation: 'الدمام - حي الشاطئ',
        searchQuery: '',
        selectedCategory: 'all',
        activeFilters: [],
        appliedCoupon: '',
        favorites: {
          stores: ['st_1'],
          products: ['p_101']
        },
        user: {
          loggedIn: true,
          name: 'عبدالله الدوسري',
          phone: '0551234567',
          email: 'abdullah@sufra-beit.sa',
          referralCode: 'SUFRA-ABDU',
          addresses: [
            { id: 'addr_1', label: 'المنزل', city: 'الدمام - حي الشاطئ', details: 'شارع الخليج، فيلا 18', isDefault: true },
            { id: 'addr_2', label: 'العمل', city: 'الدمام - حي الفيصلية', details: 'طريق الملك فهد، مكتب 402', isDefault: false }
          ]
        },
        bankInfo: {
          bankName: 'مصرف الراجحي',
          accountName: 'منصة سفرة بيت للأسر المنتجة',
          iban: 'SA44 8000 0456 6080 1234 5678'
        },
        platformSettings: {
          commissionRate: 12,
          driverFee: 15,
          vatRate: 0.15,
          fridayBannerActive: true
        },
        coupons: [
          { code: 'SUFRA20', type: 'percent', value: 20, minOrder: 50, desc: 'خصم 20% على الطلبات من 50 ريال', active: true },
          { code: 'FREE', type: 'free_delivery', value: 0, minOrder: 40, desc: 'توصيل مجاني للطلبات من 40 ريال', active: true },
          { code: 'FIRST10', type: 'fixed', value: 10, minOrder: 35, desc: 'خصم 10 ريال على الطلبات من 35 ريال', active: true }
        ],
        stores: [
          {
            id: 'st_1',
            name: 'مطبخ أم فيصل',
            owner: 'أم فيصل',
            phone: '0501112233',
            category: 'شعبي',
            city: 'الدمام - حي الشاطئ',
            distanceKm: 2.1,
            deliveryMinutes: 30,
            deliveryFee: 12,
            minOrder: 30,
            hours: '11:00 ص - 11:30 م',
            isOpen: true,
            approved: true,
            rating: 4.9,
            reviewsCount: 214,
            isFridaySpecial: true,
            createdAtRank: 2,
            desc: 'أكلات نجدية وشرقية محضرة يوميًا بمكونات طازجة وسمن بلدي أصلي.',
            cover: makeFoodSvgDataUri('مطبخ أم فيصل - شعبي', '#FEF3C7', '#F59E0B', '🍲'),
            reviews: [
              { author: 'سارة المنصور', rating: 5, comment: 'الكبسة وصلت ساخنة واللحم ذايب، يعطيهم العافية.' },
              { author: 'فهد القحطاني', rating: 5, comment: 'الجريش ممتاز والتغليف نظيف ومرتب جدًا.' }
            ],
            products: [
              {
                id: 'p_101',
                name: 'كبسة لحم حاشي بالزبيب',
                category: 'شعبي',
                price: 68,
                oldPrice: 80,
                isOffer: true,
                isPopular: true,
                isNew: false,
                isFridayPreorder: true,
                available: true,
                stock: 15,
                rating: 4.9,
                desc: 'أرز بسمتي عنبر مع لحم حاشي طازج، زبيب، ولوز محمص مع سلطة حارة.',
                ingredients: 'أرز بسمتي، لحم حاشي، زبيب، لوز، بهارات بيتية، سمن.',
                allergens: 'يحتوي على المكسرات (لوز).',
                options: ['نصف صحن (فردي)', 'صحن كامل (عائلي)'],
                addons: [
                  { name: 'إضافة مرق وصوص حار', price: 5 },
                  { name: 'إضافة لبن طازج', price: 6 }
                ],
                reviews: [
                  { author: 'نورة السبيعي', rating: 5, comment: 'من ألذ أطباق الكبسة اللي جربتها.' }
                ]
              },
              {
                id: 'p_102',
                name: 'جريش بالسمن البري والكشنة',
                category: 'شعبي',
                price: 36,
                oldPrice: 0,
                isOffer: false,
                isPopular: true,
                isNew: false,
                isFridayPreorder: true,
                available: true,
                stock: 20,
                rating: 4.8,
                desc: 'جريش مطبوخ ببطء مع لبن طازج وكشنة بصل وليمون أسود.',
                ingredients: 'جريش مجروش، لبن، بصل، ليمون أسود، سمن بري.',
                allergens: 'يحتوي على منتجات الألبان.',
                options: ['حجم وسط', 'صينية عائلية'],
                addons: [
                  { name: 'كشنة إضافية', price: 4 }
                ],
                reviews: [
                  { author: 'خالد الحربي', rating: 5, comment: 'قوام مثالي وطعم بيتي أصيل.' }
                ]
              }
            ]
          },
          {
            id: 'st_2',
            name: 'حلويات لمسات بيتية',
            owner: 'أم سارة',
            phone: '0504445566',
            category: 'حلويات',
            city: 'الدمام - حي الفيصلية',
            distanceKm: 4.4,
            deliveryMinutes: 25,
            deliveryFee: 0,
            minOrder: 25,
            hours: '01:00 م - 12:00 ص',
            isOpen: true,
            approved: true,
            rating: 4.8,
            reviewsCount: 168,
            isFridaySpecial: true,
            createdAtRank: 1,
            desc: 'حلويات منزلية فاخرة للقهوة والمناسبات العائلية بقشطة طازجة يومية.',
            cover: makeFoodSvgDataUri('لمسات بيتية - حلويات', '#FCE7F3', '#FBBF24', '🧁'),
            reviews: [
              { author: 'ريم الدوسري', rating: 5, comment: 'البسبوسة بالقشطة طرية والتوصيل كان مجاني وسريع.' }
            ],
            products: [
              {
                id: 'p_201',
                name: 'بسبوسة بالقشطة الطازجة',
                category: 'حلويات',
                price: 42,
                oldPrice: 52,
                isOffer: true,
                isPopular: true,
                isNew: true,
                isFridayPreorder: true,
                available: true,
                stock: 18,
                rating: 4.9,
                desc: 'سميد محمص مع قشطة طازجة وشيرة خفيفة بنكهة الهيل.',
                ingredients: 'سميد، قشطة طازجة، حليب، سكر، هيل، فستق.',
                allergens: 'يحتوي على الحليب والغلوتين والفستق.',
                options: ['مربع صغير (6 قطع)', 'صينية متوسطة (12 قطعة)'],
                addons: [
                  { name: 'طبقة قشطة مضاعفة', price: 7 }
                ],
                reviews: [
                  { author: 'مها العتيبي', rating: 5, comment: 'موزونة الحلاوة ورائعة مع القهوة.' }
                ]
              },
              {
                id: 'p_202',
                name: 'معمول تمر بالتنور',
                category: 'حلويات',
                price: 34,
                oldPrice: 0,
                isOffer: false,
                isPopular: false,
                isNew: true,
                isFridayPreorder: false,
                available: true,
                stock: 25,
                rating: 4.7,
                desc: 'معمول هش بحشوة تمر خلاص الأحساء الفاخر.',
                ingredients: 'دقيق فاخر، تمر خلاص، زبدة، هيل، محلب.',
                allergens: 'يحتوي على القمح والزبدة.',
                options: ['علبة 24 حبة', 'علبة 48 حبة'],
                addons: [
                  { name: 'تغليف إهداء', price: 5 }
                ],
                reviews: []
              }
            ]
          },
          {
            id: 'st_3',
            name: 'مخبز ومطعم دار الهفوف',
            owner: 'أم راشد',
            phone: '0507778899',
            category: 'معجنات',
            city: 'الأحساء - الهفوف',
            distanceKm: 1.6,
            deliveryMinutes: 20,
            deliveryFee: 0,
            minOrder: 20,
            hours: '07:00 ص - 11:00 م',
            isOpen: true,
            approved: true,
            rating: 4.7,
            reviewsCount: 129,
            isFridaySpecial: false,
            createdAtRank: 3,
            desc: 'فطائر ومعجنات مخبوزة طازجة على مدار الساعة مع تشكيلة أجبان وأعشاب.',
            cover: makeFoodSvgDataUri('دار الهفوف - معجنات', '#E0F2FE', '#FCD34D', '🥐'),
            reviews: [
              { author: 'عمر الملحم', rating: 5, comment: 'العجينة هشة جدًا وتوصل حارة.' }
            ],
            products: [
              {
                id: 'p_301',
                name: 'بوكس فطائر مشكلة (12 حبة)',
                category: 'معجنات',
                price: 29,
                oldPrice: 35,
                isOffer: true,
                isPopular: true,
                isNew: true,
                isFridayPreorder: false,
                available: true,
                stock: 30,
                rating: 4.7,
                desc: 'تشكيلة لبنة بالزعتر، جبن عكاوي، سبانخ بالرمان، ومرتديلا.',
                ingredients: 'دقيق، خميرة، زيت زيتون، لبنة، جبن، سبانخ، دبس رمان.',
                allergens: 'يحتوي على القمح والألبان.',
                options: ['عجين عادي', 'عجين بر'],
                addons: [
                  { name: 'دبس رمان إضافي', price: 3 }
                ],
                reviews: []
              }
            ]
          },
          {
            id: 'st_4',
            name: 'مشاوي وصواني الواحة',
            owner: 'أم نايف',
            phone: '0509990011',
            category: 'مشاوي',
            city: 'الدمام - حي المزروعية',
            distanceKm: 5.2,
            deliveryMinutes: 35,
            deliveryFee: 14,
            minOrder: 45,
            hours: '02:00 م - 11:30 م',
            isOpen: true,
            approved: true,
            rating: 4.6,
            reviewsCount: 94,
            isFridaySpecial: true,
            createdAtRank: 4,
            desc: 'مشويات منزلية متبلة بتتبيلة خاصة وصواني فرن للجمعات العائلية.',
            cover: makeFoodSvgDataUri('صواني الواحة - مشاوي', '#FEF2F2', '#FBBF24', '🥩'),
            reviews: [],
            products: [
              {
                id: 'p_401',
                name: 'صينية دجاج مشوي بالليمون والأعشاب',
                category: 'مشاوي',
                price: 54,
                oldPrice: 0,
                isOffer: false,
                isPopular: false,
                isNew: true,
                isFridayPreorder: true,
                available: true,
                stock: 12,
                rating: 4.6,
                desc: 'دجاج متبل بالثوم والليمون والزعتر البري مع بطاطس مشوية.',
                ingredients: 'دجاج طازج، بطاطس، ليمون، ثوم، زيت زيتون، أعشاب.',
                allergens: 'خالي من المكسرات.',
                options: ['حبة كاملة', 'حبتين'],
                addons: [
                  { name: 'ثومية منزلية', price: 4 }
                ],
                reviews: []
              }
            ]
          }
        ],
        orders: [
          {
            id: 1025,
            storeId: 'st_1',
            storeName: 'مطبخ أم فيصل',
            customerName: 'عبدالله الدوسري',
            customerPhone: '0551234567',
            address: 'الدمام - حي الشاطئ، شارع الخليج، فيلا 18',
            payment: 'مدى / بطاقة ائتمانية',
            paymentStatus: 'مدفوع',
            deliveryTimeType: 'توصيل فوري',
            status: ORDER_STAGES[2],
            stageIndex: 2,
            driverId: 'drv_1',
            driverName: 'سالم الزهراني',
            items: [
              { id: 'p_101', name: 'كبسة لحم حاشي بالزبيب', qty: 1, unitPrice: 68, option: 'نصف صحن (فردي)', addons: [], note: '' }
            ],
            subtotal: 68,
            deliveryFee: 12,
            vat: 10.2,
            discount: 0,
            coupon: '',
            total: 90.2,
            createdAt: 'اليوم • 06:35 م',
            rated: '',
            logs: [
              { status: 'تم استلام الطلب', time: '06:35 م' },
              { status: 'تم تأكيد طلبك من الأسرة المنتجة', time: '06:38 م' },
              { status: 'جاري التجهيز', time: '06:42 م' }
            ]
          }
        ],
        drivers: [
          { id: 'drv_1', name: 'سالم الزهراني', phone: '0562223344', city: 'الدمام', available: true, approved: true, earned: 45 }
        ],
        tickets: [
          { id: 'TCK-301', orderId: '1025', subject: 'الوقت المتوقع للوصول', message: 'هل التوصيل خلال 30 دقيقة؟', status: 'مفتوحة', reply: '' }
        ],
        notifications: [
          { id: 'n1', audience: 'customer', title: 'جاري تجهيز طلبك #1025', body: 'مطبخ أم فيصل يقوم الآن بتحضير كبسة لحم حاشي.', time: 'الآن', read: false },
          { id: 'n2', audience: 'merchant', title: 'طلب نشط #1025', body: 'بانتظار إتمام التجهيز وتجهيزه للمندوب.', time: 'قبل 5 دقائق', read: false },
          { id: 'n3', audience: 'admin', title: 'مرحبًا بك في لوحة الإدارة', body: 'جميع الأنظمة والأقسام جاهزة للمتابعة.', time: 'اليوم', read: false }
        ],
        cart: []
      };
    }

    let state = null;
    let currentRole = 'customer';
    let currentCustomerSub = 'home';
    let activeStoreId = null;
    let activeProductId = null;
    let selectedTrackingOrderId = null;
    let activeMerchantStoreId = 'st_1';
    let activeMerchantTab = 'orders';
    let activeAdminTab = 'overview';
    let pendingCardPayment = null;
    let uploadedReceiptName = '';

    function loadStateSafely() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createDefaultState();
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.stores) || parsed.stores.length === 0) {
          return createDefaultState();
        }
        const def = createDefaultState();
        return {
          ...def,
          ...parsed,
          user: { ...def.user, ...(parsed.user || {}) },
          bankInfo: { ...def.bankInfo, ...(parsed.bankInfo || {}) },
          platformSettings: { ...def.platformSettings, ...(parsed.platformSettings || {}) },
          favorites: { ...def.favorites, ...(parsed.favorites || {}) }
        };
      } catch (err) {
        console.warn('Recovering default state after parse error:', err);
        return createDefaultState();
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.warn('Could not persist state to localStorage:', err);
      }
    }

    function resetLocalDataAndReload() {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      window.location.reload();
    }

    function showFatalError(message) {
      const box = document.getElementById('fatalErrorBox');
      const msg = document.getElementById('fatalErrorMsg');
      if (msg && message) msg.textContent = message;
      if (box) box.classList.remove('hidden');
    }

    function esc(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function toast(message) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = message;
      el.classList.remove('hidden');
      clearTimeout(toast._t);
      toast._t = setTimeout(() => {
        el.classList.add('hidden');
      }, 2400);
    }

    function playAlertSound() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(740, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      } catch (_) {}
    }

    function addNotification(audience, title, body) {
      state.notifications.unshift({
        id: 'n_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        audience,
        title,
        body,
        time: 'الآن',
        read: false
      });
      renderNotificationsBadge();
    }

    function renderNotificationsBadge() {
      const badge = document.getElementById('notifCountBadge');
      if (!badge) return;
      const unread = state.notifications.filter(n => !n.read).length;
      badge.textContent = unread;
      badge.classList.toggle('hidden', unread === 0);
    }

    function toggleNotificationsPanel(forceOpen) {
      const panel = document.getElementById('notifPanel');
      const backdrop = document.getElementById('notifBackdrop');
      const willOpen = typeof forceOpen === 'boolean' ? forceOpen : panel.classList.contains('hidden');
      panel.classList.toggle('hidden', !willOpen);
      backdrop.classList.toggle('hidden', !willOpen);
      if (willOpen) renderNotificationsList();
    }

    function renderNotificationsList() {
      const wrap = document.getElementById('notifListBody');
      if (!wrap) return;
      if (!state.notifications.length) {
        wrap.innerHTML = `<p class="text-center text-gray-400 py-6 font-bold">لا توجد إشعارات حالية</p>`;
        return;
      }
      wrap.innerHTML = state.notifications.slice(0, 20).map(n => `
        <div class="p-3 rounded-2xl border ${n.read ? 'bg-white border-gray-100' : 'bg-brand-light/70 border-brand/40'} space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-black text-ink">${esc(n.title)}</span>
            <span class="text-[10px] text-gray-400 font-bold">${esc(n.time)}</span>
          </div>
          <p class="text-gray-600 font-semibold leading-relaxed">${esc(n.body)}</p>
        </div>
      `).join('');
    }

    function markAllNotifsRead() {
      state.notifications.forEach(n => { n.read = true; });
      saveState();
      renderNotificationsBadge();
      renderNotificationsList();
    }

    // ==================== ROLE & NAVIGATION ====================
    function switchRole(role) {
      currentRole = role;
      document.querySelectorAll('.role-pill').forEach(btn => {
        const active = btn.dataset.roleBtn === role;
        btn.className = active
          ? 'role-pill px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition bg-brand text-ink'
          : 'role-pill px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition bg-gray-100 text-gray-700 hover:bg-gray-200';
      });
      document.querySelectorAll('.role-view').forEach(sec => {
        sec.classList.toggle('hidden', sec.id !== 'role-' + role);
      });
      document.getElementById('bottomNav').classList.toggle('hidden', role !== 'customer');
      renderActiveRoleView();
    }

    function navigateCustomerSub(subPage) {
      currentCustomerSub = subPage;
      switchRole('customer');
      document.querySelectorAll('.cpage').forEach(el => {
        el.classList.toggle('hidden', el.id !== 'cpage-' + subPage);
      });
      updateBottomNavActive(subPage);
      if (subPage === 'home') renderCustomerHome();
      if (subPage === 'store') renderStoreDetailView();
      if (subPage === 'product') renderProductDetailView();
      if (subPage === 'orders') renderCustomerOrdersView();
      if (subPage === 'favorites') renderFavoritesView();
      if (subPage === 'account') renderCustomerAccountView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateBottomNavActive(key) {
      document.querySelectorAll('.bnav-btn').forEach(btn => {
        const active = btn.dataset.nav === key;
        btn.className = active
          ? 'bnav-btn flex flex-col items-center justify-center gap-0.5 text-ink font-black'
          : 'bnav-btn flex flex-col items-center justify-center gap-0.5 text-gray-500 font-bold';
      });
    }

    function mobileNavClick(target) {
      if (target === 'search') {
        navigateCustomerSub('home');
        updateBottomNavActive('search');
        setTimeout(() => {
          const inp = document.getElementById('customerSearchInput');
          if (inp) {
            inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
            inp.focus();
          }
        }, 120);
        return;
      }
      navigateCustomerSub(target);
    }

    function scrollToSection(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ==================== SEARCH, CATEGORIES & FILTERS ====================
    function handleLocationChange(val) {
      state.selectedLocation = val;
      saveState();
      renderCustomerHome();
      toast('تم تحديث موقع التوصيل إلى ' + val);
    }

    function handleSearchInput(val) {
      state.searchQuery = val.trim();
      document.getElementById('clearSearchBtn').classList.toggle('hidden', !state.searchQuery);
      renderCustomerHome();
    }

    function clearSearch() {
      state.searchQuery = '';
      const inp = document.getElementById('customerSearchInput');
      if (inp) inp.value = '';
      document.getElementById('clearSearchBtn').classList.add('hidden');
      renderCustomerHome();
    }

    function selectCategory(catId) {
      state.selectedCategory = catId;
      renderCategoriesBar();
      renderCustomerHome();
    }

    function toggleQuickFilter(filterId) {
      if (filterId === 'friday') {
        scrollToSection('fridaySection');
        return;
      }
      const idx = state.activeFilters.indexOf(filterId);
      if (idx >= 0) state.activeFilters.splice(idx, 1);
      else state.activeFilters.push(filterId);
      renderFilterChipsBar();
      renderCustomerHome();
    }

    function applyQuickFilter(filterId) {
      if (filterId === 'friday') {
        scrollToSection('fridaySection');
        return;
      }
      if (!state.activeFilters.includes(filterId)) {
        state.activeFilters.push(filterId);
      }
      renderFilterChipsBar();
      renderCustomerHome();
      scrollToSection('allStoresSection');
    }

    function renderCategoriesBar() {
      const wrap = document.getElementById('categoriesBar');
      if (!wrap) return;
      wrap.innerHTML = CATEGORIES.map(c => {
        const active = state.selectedCategory === c.id;
        return `
          <button
            type="button"
            onclick="selectCategory('${esc(c.id)}')"
            class="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition border ${
              active
                ? 'bg-brand text-ink border-brand shadow-sm'
                : 'bg-white text-gray-700 border-gray-200 hover:border-brand/60'
            }"
          >
            <span class="text-sm">${c.icon}</span>
            <span>${esc(c.label)}</span>
          </button>
        `;
      }).join('');
    }

    function renderFilterChipsBar() {
      const wrap = document.getElementById('filterChipsBar');
      if (!wrap) return;
      wrap.innerHTML = FILTER_CHIPS.map(f => {
        const active = state.activeFilters.includes(f.id);
        return `
          <button
            type="button"
            onclick="toggleQuickFilter('${esc(f.id)}')"
            class="px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition border ${
              active
                ? 'bg-ink text-brand border-ink'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100'
            }"
          >
            ${active ? '✓ ' : ''}${esc(f.label)}
          </button>
        `;
      }).join('');
    }

    function getFilteredStores() {
      const q = (state.searchQuery || '').toLowerCase();
      const cat = state.selectedCategory;
      const filters = state.activeFilters;
      const locPrefix = state.selectedLocation.split(' - ')[0];

      let list = state.stores.filter(st => {
        if (!st.approved) return false;
        if (cat !== 'all' && st.category !== cat && !st.products.some(p => p.category === cat)) {
          return false;
        }
        if (q) {
          const matchStore =
            st.name.toLowerCase().includes(q) ||
            st.category.toLowerCase().includes(q) ||
            st.city.toLowerCase().includes(q) ||
            st.desc.toLowerCase().includes(q);
          const matchProduct = st.products.some(p =>
            p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
          );
          if (!matchStore && !matchProduct) return false;
        }
        if (filters.includes('free_delivery') && st.deliveryFee > 0) return false;
        if (filters.includes('open_now') && !st.isOpen) return false;
        if (filters.includes('nearby') && !st.city.includes(locPrefix) && st.distanceKm > 4) return false;
        if (filters.includes('top_rated') && st.rating < 4.7) return false;
        if (filters.includes('offers')) {
          const hasOffer = st.products.some(p => p.isOffer || p.oldPrice > 0) || st.isFridaySpecial;
          if (!hasOffer) return false;
        }
        return true;
      });

      if (filters.includes('lowest_price')) {
        list = [...list].sort((a, b) => {
          const minA = Math.min(...a.products.map(p => p.price), 9999);
          const minB = Math.min(...b.products.map(p => p.price), 9999);
          return minA - minB;
        });
      } else if (filters.includes('fastest')) {
        list = [...list].sort((a, b) => a.deliveryMinutes - b.deliveryMinutes);
      } else if (filters.includes('top_rated')) {
        list = [...list].sort((a, b) => b.rating - a.rating);
      }

      return list;
    }

    // ==================== CARDS & CUSTOMER HOME ====================
    function isStoreFav(id) {
      return state.favorites.stores.includes(id);
    }
    function isProductFav(id) {
      return state.favorites.products.includes(id);
    }

    function toggleFavoriteStore(storeId, ev) {
      if (ev) ev.stopPropagation();
      const idx = state.favorites.stores.indexOf(storeId);
      if (idx >= 0) {
        state.favorites.stores.splice(idx, 1);
        toast('تمت الإزالة من المفضلة');
      } else {
        state.favorites.stores.push(storeId);
        toast('تمت الإضافة إلى المفضلة ❤️');
      }
      saveState();
      if (currentCustomerSub === 'home') renderCustomerHome();
      if (currentCustomerSub === 'store') renderStoreDetailView();
      if (currentCustomerSub === 'favorites') renderFavoritesView();
    }

    function toggleFavoriteProduct(prodId, ev) {
      if (ev) ev.stopPropagation();
      const idx = state.favorites.products.indexOf(prodId);
      if (idx >= 0) {
        state.favorites.products.splice(idx, 1);
        toast('تمت إزالة الطبق من المفضلة');
      } else {
        state.favorites.products.push(prodId);
        toast('تم حفظ الطبق في المفضلة ❤️');
      }
      saveState();
      if (currentCustomerSub === 'product') renderProductDetailView();
      if (currentCustomerSub === 'favorites') renderFavoritesView();
    }

    function shareItemText(text, msg = 'تم نسخ النص للمشاركة ✓') {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        toast(msg);
      } catch (_) {
        toast('يمكنك نسخ النص يدويًا');
      }
    }

    function miniProductCard(store, product) {
      const hasDiscount = product.oldPrice && product.oldPrice > product.price;
      return `
        <div onclick="openProductDetail('${esc(store.id)}', '${esc(product.id)}')" class="w-60 shrink-0 bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden cursor-pointer hover:border-brand transition flex flex-col justify-between">
          <div>
            <div class="h-28 w-full media-fallback relative overflow-hidden">
              <img src="${esc(product.image || store.cover)}" alt="${esc(product.name)}" onerror="this.style.display='none'" class="w-full h-full object-cover" />
              <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-white/95 text-ink shadow-sm">${esc(store.name)}</span>
              ${hasDiscount ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-err text-white">خصم</span>` : ''}
            </div>
            <div class="p-3 space-y-1">
              <h3 class="text-xs font-black text-ink line-clamp-1">${esc(product.name)}</h3>
              <p class="text-[11px] text-gray-500 font-semibold line-clamp-1">${esc(product.desc)}</p>
            </div>
          </div>
          <div class="px-3 pb-3 pt-1 flex items-center justify-between border-t border-gray-50">
            <div class="flex items-baseline gap-1.5">
              <span class="text-xs font-black text-ink">${product.price} ر.س</span>
              ${hasDiscount ? `<span class="text-[10px] text-gray-400 line-through font-bold">${product.oldPrice}</span>` : ''}
            </div>
            <button type="button" onclick="event.stopPropagation(); quickAddProduct('${esc(store.id)}', '${esc(product.id)}')" class="px-2.5 py-1 rounded-xl bg-brand hover:bg-brand-dark text-ink text-[11px] font-black">+ أضف</button>
          </div>
        </div>
      `;
    }

    function storeCardHTML(st) {
      const fav = isStoreFav(st.id);
      return `
        <article onclick="openStoreDetail('${esc(st.id)}')" class="bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden cursor-pointer hover:border-brand transition flex flex-col justify-between">
          <div>
            <div class="h-36 w-full media-fallback relative overflow-hidden">
              <img src="${esc(st.cover)}" alt="${esc(st.name)}" onerror="this.style.display='none'" class="w-full h-full object-cover" />
              <div class="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black text-white ${st.isOpen ? 'bg-ok' : 'bg-err'}">${st.isOpen ? 'مفتوح الآن' : 'مغلق'}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-white/95 text-ink shadow-sm">${esc(st.category)}</span>
              </div>
              <button type="button" onclick="toggleFavoriteStore('${esc(st.id)}', event)" class="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-white/95 shadow flex items-center justify-center text-sm" aria-label="المفضلة">
                ${fav ? '❤️' : '🤍'}
              </button>
            </div>
            <div class="p-4 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm sm:text-base font-black text-ink truncate">${esc(st.name)}</h3>
                <span class="text-xs font-black text-amber-600 shrink-0">★ ${st.rating} <span class="text-gray-400 font-bold">(${st.reviewsCount})</span></span>
              </div>
              <p class="text-xs text-gray-500 font-semibold line-clamp-2">${esc(st.desc)}</p>
              <p class="text-[11px] text-gray-400 font-bold">📍 ${esc(st.city)} • ${st.distanceKm} كم</p>
            </div>
          </div>
          <div class="px-4 py-2.5 bg-surface border-t border-gray-100 flex items-center justify-between text-[11px] font-extrabold text-gray-600">
            <span>⏱️ ${st.deliveryMinutes} د</span>
            <span>🚴 ${st.deliveryFee === 0 ? '<strong class="text-ok">توصيل مجاني</strong>' : st.deliveryFee + ' ر.س'}</span>
            <span class="text-amber-700 font-black">دخول المتجر ←</span>
          </div>
        </article>
      `;
    }

    function renderCustomerHome() {
      const stores = getFilteredStores();
      const locLabel = document.getElementById('nearbyLocationLabel');
      if (locLabel) locLabel.textContent = state.selectedLocation;

      const allProducts = [];
      stores.forEach(st => {
        st.products.forEach(p => {
          if (p.available) allProducts.push({ store: st, product: p });
        });
      });

      const offersList = allProducts.filter(x => x.product.isOffer || x.product.isFridayPreorder || x.product.oldPrice > 0);
      document.getElementById('offersAndFridayRow').innerHTML = offersList.length
        ? offersList.map(x => miniProductCard(x.store, x.product)).join('')
        : `<p class="text-xs text-gray-400 font-bold py-2">لا توجد عروض مطابقة للفلاتر الحالية.</p>`;

      const popularList = allProducts.filter(x => x.product.isPopular);
      document.getElementById('mostPopularRow').innerHTML = (popularList.length ? popularList : allProducts).slice(0, 6).map(x => miniProductCard(x.store, x.product)).join('');

      const newList = allProducts.filter(x => x.product.isNew);
      document.getElementById('newArrivalsRow').innerHTML = (newList.length ? newList : allProducts).slice(0, 6).map(x => miniProductCard(x.store, x.product)).join('');

      const nearbySorted = [...stores].sort((a, b) => a.distanceKm - b.distanceKm);
      document.getElementById('nearbyStoresRow').innerHTML = nearbySorted.length
        ? nearbySorted.map(st => `<div class="w-72 shrink-0">${storeCardHTML(st)}</div>`).join('')
        : `<p class="text-xs text-gray-400 font-bold py-2">لا توجد أسر قريبة مطابقة.</p>`;

      const topRatedSorted = [...stores].sort((a, b) => b.rating - a.rating);
      document.getElementById('topRatedStoresRow').innerHTML = topRatedSorted.length
        ? topRatedSorted.map(st => `<div class="w-72 shrink-0">${storeCardHTML(st)}</div>`).join('')
        : `<p class="text-xs text-gray-400 font-bold py-2">لا توجد نتائج مطابقة.</p>`;

      const countLbl = document.getElementById('storesCountLabel');
      if (countLbl) countLbl.textContent = `${stores.length} أسرة`;

      document.getElementById('allStoresGrid').innerHTML = stores.length
        ? stores.map(storeCardHTML).join('')
        : `
          <div class="col-span-full bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-card space-y-3">
            <p class="text-sm font-black text-ink">لا توجد أسر أو منتجات مطابقة للبحث أو الفلاتر الحالية</p>
            <button type="button" onclick="resetCustomerFilters()" class="px-4 py-2 rounded-2xl bg-brand text-ink text-xs font-black">إعادة ضبط الفلاتر</button>
          </div>
        `;
    }

    function resetCustomerFilters() {
      state.searchQuery = '';
      state.selectedCategory = 'all';
      state.activeFilters = [];
      const inp = document.getElementById('customerSearchInput');
      if (inp) inp.value = '';
      document.getElementById('clearSearchBtn').classList.add('hidden');
      renderCategoriesBar();
      renderFilterChipsBar();
      renderCustomerHome();
    }

    // ==================== STORE DETAIL VIEW ====================
    function openStoreDetail(storeId) {
      activeStoreId = storeId;
      navigateCustomerSub('store');
    }

    function renderStoreDetailView() {
      const wrap = document.getElementById('cpage-store');
      const st = state.stores.find(s => s.id === activeStoreId);
      if (!st) {
        wrap.innerHTML = `
          <div class="bg-white rounded-3xl p-6 text-center shadow-card space-y-3">
            <p class="text-sm font-black text-ink">لم يتم العثور على المتجر</p>
            <button type="button" onclick="navigateCustomerSub('home')" class="px-4 py-2 rounded-2xl bg-brand text-ink text-xs font-black">العودة للرئيسية</button>
          </div>
        `;
        return;
      }

      const fav = isStoreFav(st.id);
      wrap.innerHTML = `
        <div class="bg-white rounded-3xl overflow-hidden shadow-card border border-gray-100">
          <div class="h-48 sm:h-56 media-fallback relative overflow-hidden">
            <img src="${esc(st.cover)}" alt="${esc(st.name)}" onerror="this.style.display='none'" class="w-full h-full object-cover" />
            <button type="button" onclick="navigateCustomerSub('home')" class="absolute top-3 right-3 px-3.5 py-2 rounded-2xl bg-white/95 text-ink text-xs font-black shadow">← رجوع للأسر</button>
            <div class="absolute top-3 left-3 flex items-center gap-2">
              <button type="button" onclick="shareItemText('جرب ${esc(st.name)} على سفرة بيت - ${esc(st.city)} (التقييم ★ ${st.rating})')" class="px-3 h-9 rounded-2xl bg-white/95 text-ink text-xs font-black shadow">📤 مشاركة</button>
              <button type="button" onclick="toggleFavoriteStore('${esc(st.id)}', event)" class="w-9 h-9 rounded-2xl bg-white/95 shadow flex items-center justify-center text-base">${fav ? '❤️' : '🤍'}</button>
            </div>
          </div>

          <div class="p-4 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="w-14 h-14 rounded-2xl bg-brand text-ink font-black text-base flex items-center justify-center shadow-sm shrink-0">${esc(st.name.slice(0, 2))}</div>
                <div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <h2 class="text-lg sm:text-2xl font-black text-ink">${esc(st.name)}</h2>
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black text-white ${st.isOpen ? 'bg-ok' : 'bg-err'}">${st.isOpen ? 'مفتوح الآن' : 'مغلق'}</span>
                  </div>
                  <p class="text-xs text-gray-500 font-bold">بإشراف: ${esc(st.owner)} • ${esc(st.category)} • 📍 ${esc(st.city)}</p>
                </div>
              </div>
              <div class="bg-brand-light px-3.5 py-2 rounded-2xl border border-brand/40 text-right">
                <div class="text-sm font-black text-ink">★ ${st.rating} / 5</div>
                <div class="text-[11px] font-bold text-gray-500">(${st.reviewsCount} تقييم)</div>
              </div>
            </div>

            <p class="text-xs sm:text-sm text-gray-600 font-semibold leading-relaxed">${esc(st.desc)}</p>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div class="p-3 rounded-2xl bg-surface border border-gray-100">
                <div class="text-gray-400 font-bold">أوقات العمل</div>
                <div class="font-black text-ink mt-0.5">${esc(st.hours)}</div>
              </div>
              <div class="p-3 rounded-2xl bg-surface border border-gray-100">
                <div class="text-gray-400 font-bold">مدة التوصيل</div>
                <div class="font-black text-ink mt-0.5">${st.deliveryMinutes} دقيقة</div>
              </div>
              <div class="p-3 rounded-2xl bg-surface border border-gray-100">
                <div class="text-gray-400 font-bold">رسوم التوصيل</div>
                <div class="font-black ${st.deliveryFee === 0 ? 'text-ok' : 'text-ink'} mt-0.5">${st.deliveryFee === 0 ? 'مجاني' : st.deliveryFee + ' ريال'}</div>
              </div>
              <div class="p-3 rounded-2xl bg-surface border border-gray-100">
                <div class="text-gray-400 font-bold">الحد الأدنى للطلب</div>
                <div class="font-black text-ink mt-0.5">${st.minOrder} ريال</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Store Products -->
        <div class="bg-white rounded-3xl p-4 sm:p-6 shadow-card border border-gray-100 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base sm:text-lg font-black text-ink">قائمة المنتجات (${st.products.length})</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            ${st.products.map(p => {
              const hasDiscount = p.oldPrice && p.oldPrice > p.price;
              return `
                <div onclick="openProductDetail('${esc(st.id)}', '${esc(p.id)}')" class="p-3.5 rounded-2xl border border-gray-100 hover:border-brand bg-surface transition cursor-pointer flex items-center justify-between gap-3">
                  <div class="space-y-1 min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <h4 class="text-sm font-black text-ink truncate">${esc(p.name)}</h4>
                      ${!p.available ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-err">غير متوفر</span>` : ''}
                      ${p.isFridayPreorder ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-brand-light text-amber-800">طلب مسبق</span>` : ''}
                    </div>
                    <p class="text-xs text-gray-500 font-semibold line-clamp-2">${esc(p.desc)}</p>
                    <p class="text-[11px] text-amber-800 font-bold">⚠️ ${esc(p.allergens || 'راجع المكونات داخل المنتج')}</p>
                    <div class="flex items-center gap-2 pt-1">
                      <span class="text-sm font-black text-ink">${p.price} ريال</span>
                      ${hasDiscount ? `<span class="text-xs text-gray-400 line-through font-bold">${p.oldPrice} ريال</span>` : ''}
                    </div>
                  </div>
                  <button type="button" onclick="event.stopPropagation(); openProductDetail('${esc(st.id)}', '${esc(p.id)}')" class="px-3.5 py-2 rounded-2xl bg-brand hover:bg-brand-dark text-ink text-xs font-black shrink-0">اختيار</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Store Reviews -->
        <div class="bg-white rounded-3xl p-4 sm:p-6 shadow-card border border-gray-100 space-y-3">
          <h3 class="text-base font-black text-ink">آراء وتقييمات العملاء</h3>
          ${st.reviews.length ? st.reviews.map(r => `
            <div class="p-3 rounded-2xl bg-surface border border-gray-100 flex items-start justify-between gap-2">
              <div>
                <div class="text-xs font-black text-ink">${esc(r.author)}</div>
                <p class="text-xs text-gray-600 font-semibold mt-0.5">${esc(r.comment)}</p>
              </div>
              <span class="text-xs font-black text-amber-600 shrink-0">★ ${r.rating}</span>
            </div>
          `).join('') : `<p class="text-xs text-gray-400 font-bold">لا توجد تقييمات منشورة بعد.</p>`}
        </div>
      `;
    }

    // ==================== PRODUCT DETAIL VIEW ====================
    function openProductDetail(storeId, productId) {
      activeStoreId = storeId;
      activeProductId = productId;
      navigateCustomerSub('product');
    }

    function renderProductDetailView() {
      const wrap = document.getElementById('cpage-product');
      const st = state.stores.find(s => s.id === activeStoreId);
      const p = st?.products.find(x => x.id === activeProductId);
      if (!st || !p) {
        wrap.innerHTML = `
          <div class="bg-white rounded-3xl p-6 text-center shadow-card space-y-3">
            <p class="text-sm font-black text-ink">المنتج غير متاح</p>
            <button type="button" onclick="navigateCustomerSub('home')" class="px-4 py-2 rounded-2xl bg-brand text-ink text-xs font-black">العودة للرئيسية</button>
          </div>
        `;
        return;
      }

      const fav = isProductFav(p.id);
      const hasDiscount = p.oldPrice && p.oldPrice > p.price;
      const similar = st.products.filter(x => x.id !== p.id);

      wrap.innerHTML = `
        <div class="bg-white rounded-3xl overflow-hidden shadow-card border border-gray-100">
          <div class="h-52 sm:h-64 media-fallback relative overflow-hidden">
            <img src="${esc(p.image || st.cover)}" alt="${esc(p.name)}" onerror="this.style.display='none'" class="w-full h-full object-cover" />
            <button type="button" onclick="openStoreDetail('${esc(st.id)}')" class="absolute top-3 right-3 px-3.5 py-2 rounded-2xl bg-white/95 text-ink text-xs font-black shadow">← رجوع إلى ${esc(st.name)}</button>
            <div class="absolute top-3 left-3 flex items-center gap-2">
              <button type="button" onclick="shareItemText('جرب ${esc(p.name)} من ${esc(st.name)} بسعر ${p.price} ريال على سفرة بيت')" class="px-3 h-9 rounded-2xl bg-white/95 text-ink text-xs font-black shadow">📤 مشاركة</button>
              <button type="button" onclick="toggleFavoriteProduct('${esc(p.id)}', event)" class="w-9 h-9 rounded-2xl bg-white/95 shadow flex items-center justify-center text-base">${fav ? '❤️' : '🤍'}</button>
            </div>
          </div>

          <div class="p-4 sm:p-6 space-y-5">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="space-y-1">
                <span class="text-xs font-extrabold text-amber-700">${esc(st.name)} • ${esc(p.category)}</span>
                <h2 class="text-xl sm:text-2xl font-black text-ink">${esc(p.name)}</h2>
                <p class="text-xs sm:text-sm text-gray-600 font-semibold">${esc(p.desc)}</p>
              </div>
              <div class="text-left">
                <div class="text-xl font-black text-ink">${p.price} ريال</div>
                ${hasDiscount ? `<div class="text-xs text-gray-400 line-through font-bold">قبل الخصم: ${p.oldPrice} ريال</div>` : ''}
                <span class="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-black ${p.available && st.isOpen ? 'bg-emerald-100 text-ok' : 'bg-red-100 text-err'}">
                  ${p.available && st.isOpen ? 'متوفر للطلب (' + p.stock + ')' : 'غير متوفر حاليًا'}
                </span>
              </div>
            </div>

            <!-- Ingredients & Allergens -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3.5 rounded-2xl bg-surface border border-gray-100">
                <div class="font-black text-ink mb-1">🥗 المكونات</div>
                <p class="text-gray-600 font-semibold">${esc(p.ingredients || 'مكونات منزلية طازجة.')}</p>
              </div>
              <div class="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70">
                <div class="font-black text-ink mb-1">⚠️ تنبيه الحساسية</div>
                <p class="text-amber-900 font-bold">${esc(p.allergens || 'يرجى التأكد من المكونات قبل الطلب.')}</p>
              </div>
            </div>

            <!-- Required Option -->
            ${p.options?.length ? `
              <div class="space-y-2">
                <label class="block text-xs font-black text-ink">اختر الحجم أو النوع <span class="text-err">* (إلزامي)</span></label>
                <div id="prodOptionsGroup" class="flex flex-wrap gap-2">
                  ${p.options.map((opt, idx) => `
                    <button type="button" data-opt="${esc(opt)}" onclick="selectProductOption(this)" class="prod-opt-btn px-3.5 py-2 rounded-2xl text-xs font-black border transition ${idx === 0 ? 'bg-brand text-ink border-brand' : 'bg-white text-gray-700 border-gray-200'}">${esc(opt)}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Optional Addons -->
            ${p.addons?.length ? `
              <div class="space-y-2">
                <label class="block text-xs font-black text-ink">إضافات اختيارية</label>
                <div class="space-y-2">
                  ${p.addons.map(ad => `
                    <label class="flex items-center justify-between p-3 rounded-2xl bg-surface border border-gray-100 cursor-pointer text-xs font-bold">
                      <span class="flex items-center gap-2">
                        <input type="checkbox" data-addon-name="${esc(ad.name)}" data-addon-price="${ad.price}" onchange="recalcProductDetailPrice(${p.price})" class="prod-addon-chk rounded accent-amber-500 w-4 h-4" />
                        <span class="text-ink">${esc(ad.name)}</span>
                      </span>
                      <span class="font-black text-amber-700">+${ad.price} ريال</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Customer Notes -->
            <div class="space-y-1.5">
              <label for="prodCustomerNote" class="block text-xs font-black text-ink">ملاحظات خاصة للأسرة المنتجة</label>
              <input id="prodCustomerNote" type="text" placeholder="مثال: تقليل البهارات أو بدون فلفل حار..." class="w-full px-3.5 py-2.5 rounded-2xl bg-surface border border-gray-200 text-xs font-bold focus:outline-none focus:border-brand" />
            </div>

            <!-- Quantity + Add to Cart -->
            <div class="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100">
              <div class="flex items-center gap-2 bg-surface p-1.5 rounded-2xl border border-gray-200">
                <button type="button" onclick="stepProductQty(-1, ${p.price})" class="w-9 h-9 rounded-xl bg-white shadow-sm font-black text-base">-</button>
                <span id="prodDetailQty" class="w-8 text-center text-sm font-black">1</span>
                <button type="button" onclick="stepProductQty(1, ${p.price})" class="w-9 h-9 rounded-xl bg-white shadow-sm font-black text-base">+</button>
              </div>

              <button
                type="button"
                ${p.available && st.isOpen ? '' : 'disabled'}
                onclick="addConfiguredProductToCart('${esc(st.id)}', '${esc(p.id)}')"
                class="flex-1 min-w-[210px] py-3.5 px-5 rounded-2xl bg-brand hover:bg-brand-dark disabled:bg-gray-200 disabled:text-gray-400 text-ink text-xs sm:text-sm font-black shadow-sm transition"
              >
                إضافة إلى السلة • <span id="prodDetailTotalPrice">${p.price}</span> ريال
              </button>
            </div>
          </div>
        </div>

        <!-- Similar Products -->
        ${similar.length ? `
          <div class="bg-white rounded-3xl p-4 sm:p-6 shadow-card border border-gray-100 space-y-3">
            <h3 class="text-base font-black text-ink">منتجات أخرى من ${esc(st.name)}</h3>
            <div class="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              ${similar.map(sp => miniProductCard(st, sp)).join('')}
            </div>
          </div>
        ` : ''}
      `;
    }

    function selectProductOption(btn) {
      document.querySelectorAll('.prod-opt-btn').forEach(b => {
        b.className = 'prod-opt-btn px-3.5 py-2 rounded-2xl text-xs font-black border transition bg-white text-gray-700 border-gray-200';
      });
      btn.className = 'prod-opt-btn px-3.5 py-2 rounded-2xl text-xs font-black border transition bg-brand text-ink border-brand';
    }

    function recalcProductDetailPrice(basePrice) {
      const qty = Number(document.getElementById('prodDetailQty')?.textContent || 1);
      let addonsSum = 0;
      document.querySelectorAll('.prod-addon-chk:checked').forEach(chk => {
        addonsSum += Number(chk.dataset.addonPrice || 0);
      });
      const el = document.getElementById('prodDetailTotalPrice');
      if (el) el.textContent = (basePrice + addonsSum) * qty;
    }

    function stepProductQty(delta, basePrice) {
      const el = document.getElementById('prodDetailQty');
      if (!el) return;
      const next = Math.max(1, Number(el.textContent || 1) + delta);
      el.textContent = next;
      recalcProductDetailPrice(basePrice);
    }

    function quickAddProduct(storeId, productId) {
      const st = state.stores.find(s => s.id === storeId);
      const p = st?.products.find(x => x.id === productId);
      if (!st || !p) return;
      if (!st.isOpen || !p.available) {
        toast('هذا المنتج أو المتجر غير متاح حاليًا');
        return;
      }
      pushItemToCart(st, p, p.options?.[0] || 'قياسي', [], '', 1);
    }

    function addConfiguredProductToCart(storeId, productId) {
      const st = state.stores.find(s => s.id === storeId);
      const p = st?.products.find(x => x.id === productId);
      if (!st || !p) return;
      const activeOptBtn = document.querySelector('.prod-opt-btn.bg-brand');
      const option = activeOptBtn ? activeOptBtn.dataset.opt : (p.options?.[0] || 'قياسي');
      const addons = [];
      document.querySelectorAll('.prod-addon-chk:checked').forEach(chk => {
        addons.push({ name: chk.dataset.addonName, price: Number(chk.dataset.addonPrice || 0) });
      });
      const note = (document.getElementById('prodCustomerNote')?.value || '').trim();
      const qty = Math.max(1, Number(document.getElementById('prodDetailQty')?.textContent || 1));
      pushItemToCart(st, p, option, addons, note, qty);
    }

    function pushItemToCart(store, product, option, addons, note, qty) {
      if (state.cart.length > 0 && state.cart[0].storeId !== store.id) {
        state.cart = [];
        state.appliedCoupon = '';
        toast('تم تفريغ السلة السابقة للطلب من ' + store.name);
      }
      const addonsCost = addons.reduce((sum, a) => sum + a.price, 0);
      const unitPrice = product.price + addonsCost;
      const signature = `${product.id}|${option}|${addons.map(a => a.name).join(',')}|${note}`;
      const existing = state.cart.find(item => item.signature === signature);
      if (existing) {
        existing.qty += qty;
      } else {
        state.cart.push({
          signature,
          id: product.id,
          storeId: store.id,
          storeName: store.name,
          name: product.name,
          unitPrice,
          option,
          addons,
          note,
          qty
        });
      }
      saveState();
      renderCartBadge();
      toast('تمت إضافة "' + product.name + '" إلى السلة ✓');
    }

    // ==================== CART & REALISTIC CHECKOUT ====================
    function openCartDrawer() {
      document.getElementById('cartBackdrop').classList.remove('hidden');
      document.getElementById('cartDrawer').classList.remove('hidden');
      renderCartDrawer();
    }

    function closeCartDrawer() {
      document.getElementById('cartBackdrop').classList.add('hidden');
      document.getElementById('cartDrawer').classList.add('hidden');
    }

    function renderCartBadge() {
      const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
      const el = document.getElementById('headerCartCount');
      if (el) el.textContent = totalQty;
    }

    function updateCartItemQty(idx, delta) {
      const item = state.cart[idx];
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) state.cart.splice(idx, 1);
      saveState();
      renderCartBadge();
      renderCartDrawer();
    }

    function removeCartItem(idx) {
      state.cart.splice(idx, 1);
      saveState();
      renderCartBadge();
      renderCartDrawer();
    }

    function updateCartItemNote(idx, note) {
      if (!state.cart[idx]) return;
      state.cart[idx].note = note;
      saveState();
    }

    function applyCouponCode() {
      const input = document.getElementById('couponInput');
      const code = (input?.value || '').trim().toUpperCase();
      if (!code) {
        state.appliedCoupon = '';
        saveState();
        renderCartDrawer();
        return;
      }
      const found = state.coupons.find(c => c.code === code && c.active);
      if (!found) {
        toast('رمز الخصم غير صالح أو منتهي');
        return;
      }
      const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
      if (subtotal < found.minOrder) {
        toast(`الحد الأدنى لتطبيق الكود هو ${found.minOrder} ريال`);
        return;
      }
      state.appliedCoupon = found.code;
      saveState();
      renderCartDrawer();
      toast('تم تطبيق الكوبون ' + found.code + ' بنجاح ✓');
    }

    function calculateOrderBreakdown() {
      const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
      const store = state.cart.length ? state.stores.find(s => s.id === state.cart[0].storeId) : null;
      let deliveryFee = store ? Number(store.deliveryFee || 0) : 0;
      let discount = 0;

      const cp = state.coupons.find(c => c.code === state.appliedCoupon && c.active);
      if (cp && subtotal >= cp.minOrder) {
        if (cp.type === 'percent') discount = Math.round(subtotal * (cp.value / 100) * 100) / 100;
        else if (cp.type === 'fixed') discount = Math.min(subtotal, Number(cp.value || 0));
        else if (cp.type === 'free_delivery') deliveryFee = 0;
      }

      const vatRate = Number(state.platformSettings.vatRate ?? 0.15);
      const vat = Math.round(subtotal * vatRate * 100) / 100;
      const total = Math.max(0, Math.round((subtotal + deliveryFee + vat - discount) * 100) / 100);
      return { subtotal, deliveryFee, vat, discount, total, store };
    }

    function renderCartDrawer() {
      const body = document.getElementById('cartDrawerBody');
      const footer = document.getElementById('cartDrawerFooter');

      if (!state.cart.length) {
        body.innerHTML = `
          <div class="text-center py-12 space-y-3">
            <div class="text-4xl">🧺</div>
            <p class="text-sm font-black text-ink">سلتك فارغة حاليًا</p>
            <p class="text-xs text-gray-500 font-semibold">اختر أسرة منتجة وأضف أطباقك المفضلة للبدء.</p>
            <button type="button" onclick="closeCartDrawer(); navigateCustomerSub('home');" class="px-4 py-2 rounded-2xl bg-brand text-ink text-xs font-black">تصفح الأسر</button>
          </div>
        `;
        footer.innerHTML = '';
        return;
      }

      body.innerHTML = `
        <div class="px-3 py-2 rounded-2xl bg-brand-light border border-brand/40 text-xs font-black text-ink flex items-center justify-between">
          <span>الطلب من: ${esc(state.cart[0].storeName)}</span>
          <button type="button" onclick="shareItemText(state.cart.map(i=>i.name+' ×'+i.qty).join('، '),'تم نسخ قائمة السلة لمشاركتها ✓')" class="text-amber-800 underline">مشاركة السلة</button>
        </div>
        ${state.cart.map((item, idx) => `
          <div class="p-3 rounded-2xl bg-surface border border-gray-100 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h4 class="text-xs font-black text-ink">${esc(item.name)}</h4>
                <p class="text-[11px] text-gray-500 font-bold">${esc(item.option)}${item.addons?.length ? ' • ' + item.addons.map(a => '+' + a.name).join('، ') : ''}</p>
              </div>
              <button type="button" onclick="removeCartItem(${idx})" class="text-xs font-black text-err hover:underline">حذف</button>
            </div>
            <input type="text" value="${esc(item.note || '')}" onchange="updateCartItemNote(${idx}, this.value)" placeholder="ملاحظة على الصنف..." class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-gray-200 text-[11px] font-semibold" />
            <div class="flex items-center justify-between pt-1">
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="updateCartItemQty(${idx}, -1)" class="w-7 h-7 rounded-lg bg-white border border-gray-200 font-black text-xs">-</button>
                <span class="w-6 text-center text-xs font-black">${item.qty}</span>
                <button type="button" onclick="updateCartItemQty(${idx}, 1)" class="w-7 h-7 rounded-lg bg-white border border-gray-200 font-black text-xs">+</button>
              </div>
              <span class="text-xs font-black text-ink">${Math.round(item.unitPrice * item.qty * 100) / 100} ريال</span>
            </div>
          </div>
        `).join('')}
      `;

      const { subtotal, deliveryFee, vat, discount, total } = calculateOrderBreakdown();
      footer.innerHTML = `
        <div class="flex gap-2">
          <input id="couponInput" type="text" value="${esc(state.appliedCoupon)}" placeholder="كود الخصم (SUFRA20 / FREE / FIRST10)" class="flex-1 px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-black uppercase focus:outline-none focus:border-brand" />
          <button type="button" onclick="applyCouponCode()" class="px-3.5 py-2 rounded-xl bg-ink text-brand text-xs font-black">تطبيق</button>
        </div>

        <div class="space-y-1 text-xs font-bold text-gray-600 bg-white p-3 rounded-2xl border border-gray-100">
          <div class="flex justify-between"><span>قيمة المنتجات</span><span>${subtotal} ريال</span></div>
          <div class="flex justify-between"><span>رسوم التوصيل</span><span class="${deliveryFee === 0 ? 'text-ok font-black' : ''}">${deliveryFee === 0 ? 'مجاني' : deliveryFee + ' ريال'}</span></div>
          <div class="flex justify-between"><span>ضريبة القيمة المضافة (${Math.round((state.platformSettings.vatRate ?? 0.15) * 100)}%)</span><span>${vat} ريال</span></div>
          ${discount > 0 ? `<div class="flex justify-between text-ok font-black"><span>الخصم (${esc(state.appliedCoupon)})</span><span>-${discount} ريال</span></div>` : ''}
          <div class="flex justify-between text-sm font-black text-ink pt-1.5 border-t border-gray-100"><span>الإجمالي النهائي</span><span>${total} ريال</span></div>
        </div>

        <select id="checkoutAddressSelect" class="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold">
          ${state.user.addresses.map(a => `<option value="${esc(a.city + '، ' + a.details)}" ${a.isDefault ? 'selected' : ''}>${esc(a.label)}: ${esc(a.city)} - ${esc(a.details)}</option>`).join('')}
        </select>

        <div class="grid grid-cols-2 gap-2">
          <select id="checkoutPaymentSelect" onchange="togglePaymentPanel()" class="px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold">
            <option value="مدى / بطاقة ائتمانية">مدى / بطاقة ائتمانية</option>
            <option value="Apple Pay">Apple Pay</option>
            <option value="تحويل بنكي">تحويل بنكي</option>
            <option value="دفع عند الاستلام">دفع عند الاستلام</option>
          </select>
          <select id="checkoutSlotSelect" class="px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold">
            <option value="توصيل فوري">توصيل فوري</option>
            <option value="سفرة الجمعة (طلب مسبق)">سفرة الجمعة (طلب مسبق)</option>
            <option value="موعد مسائي (8 - 10 م)">موعد مسائي (8 - 10 م)</option>
          </select>
        </div>

        <!-- Card Input Panel (Card number/CVV never persisted to storage) -->
        <div id="paymentCardPanel" class="p-3 rounded-2xl bg-white border border-gray-200 space-y-2 text-xs">
          <div class="flex items-center justify-between font-black text-gray-700">
            <span>بيانات البطاقة (3D Secure)</span>
            <span class="text-[10px] px-2 py-0.5 rounded bg-surface border">مدى • Visa • MC</span>
          </div>
          <input id="payHolderName" type="text" placeholder="اسم حامل البطاقة" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-semibold" />
          <input id="payCardNumber" type="text" inputmode="numeric" oninput="formatCardInput(this)" placeholder="0000 0000 0000 0000" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-mono text-left" dir="ltr" />
          <div class="grid grid-cols-2 gap-2">
            <input id="payCardExpiry" type="text" inputmode="numeric" oninput="formatExpiryInput(this)" placeholder="MM/YY" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 font-mono text-center" />
            <input id="payCardCvv" type="password" maxlength="4" inputmode="numeric" placeholder="CVV" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 font-mono text-center" />
          </div>
        </div>

        <!-- Apple Pay Panel -->
        <div id="paymentApplePanel" class="hidden p-3 rounded-2xl bg-ink text-white text-xs font-black text-center">
           جاهز للدفع الفوري عبر Apple Pay
        </div>

        <!-- Bank Transfer Panel -->
        <div id="paymentBankPanel" class="hidden p-3 rounded-2xl bg-brand-light border border-brand/40 space-y-2 text-xs">
          <div class="font-black text-ink">${esc(state.bankInfo.bankName)} — ${esc(state.bankInfo.accountName)}</div>
          <div class="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-xl border font-mono text-[11px]">
            <span>${esc(state.bankInfo.iban)}</span>
            <button type="button" onclick="shareItemText('${esc(state.bankInfo.iban)}','تم نسخ الآيبان ✓')" class="font-sans font-black text-amber-700">نسخ</button>
          </div>
          <label class="block cursor-pointer text-center py-2 rounded-xl bg-white border border-dashed border-amber-400 font-bold text-gray-700">
            📎 إرفاق صورة إيصال التحويل
            <input type="file" accept="image/*" onchange="onReceiptSelected(this)" class="hidden" />
          </label>
          <div id="receiptSelectedLabel" class="text-[11px] font-bold text-ok text-center">${uploadedReceiptName ? 'مرفق: ' + esc(uploadedReceiptName) : ''}</div>
        </div>

        <button type="button" onclick="submitCheckoutOrder()" class="w-full py-3 rounded-2xl bg-brand hover:bg-brand-dark text-ink text-xs sm:text-sm font-black shadow-sm transition">
          إتمام الطلب • ${total} ريال
        </button>
      `;
    }

    function togglePaymentPanel() {
      const method = document.getElementById('checkoutPaymentSelect')?.value || 'مدى / بطاقة ائتمانية';
      document.getElementById('paymentCardPanel')?.classList.toggle('hidden', method !== 'مدى / بطاقة ائتمانية');
      document.getElementById('paymentApplePanel')?.classList.toggle('hidden', method !== 'Apple Pay');
      document.getElementById('paymentBankPanel')?.classList.toggle('hidden', method !== 'تحويل بنكي');
    }

    function formatCardInput(el) {
      const digits = el.value.replace(/\D/g, '').slice(0, 16);
      el.value = digits.replace(/(.{4})/g, '$1 ').trim();
    }

    function formatExpiryInput(el) {
      const digits = el.value.replace(/\D/g, '').slice(0, 4);
      el.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
    }

    function onReceiptSelected(input) {
      const f = input.files?.[0];
      uploadedReceiptName = f ? f.name : '';
      const lbl = document.getElementById('receiptSelectedLabel');
      if (lbl) lbl.textContent = uploadedReceiptName ? 'مرفق: ' + uploadedReceiptName : '';
    }

    function submitCheckoutOrder() {
      if (!state.cart.length) return;
      const method = document.getElementById('checkoutPaymentSelect')?.value || 'مدى / بطاقة ائتمانية';
      const { total } = calculateOrderBreakdown();

      if (method === 'مدى / بطاقة ائتمانية') {
        const cardNum = (document.getElementById('payCardNumber')?.value || '').replace(/\s/g, '');
        const exp = document.getElementById('payCardExpiry')?.value || '';
        const cvv = document.getElementById('payCardCvv')?.value || '';
        if (cardNum.length < 16 || exp.length < 5 || cvv.length < 3) {
          toast('يرجى إدخال بيانات البطاقة كاملة');
          return;
        }
        pendingCardPayment = { method };
        document.getElementById('threeDSAmountText').textContent = total + ' ريال';
        document.getElementById('threeDSModal').classList.remove('hidden');
        return;
      }

      if (method === 'تحويل بنكي') {
        if (!uploadedReceiptName) {
          toast('يرجى إرفاق صورة إيصال التحويل أولًا');
          return;
        }
        completeOrderCreation(method, 'بانتظار تأكيد الدفع', uploadedReceiptName);
        return;
      }

      if (method === 'Apple Pay') {
        completeOrderCreation(method, 'مدفوع', '');
        return;
      }

      completeOrderCreation('دفع عند الاستلام', 'عند الاستلام', '');
    }

    function confirmThreeDSPayment() {
      const code = (document.getElementById('threeDSOtpInput')?.value || '').trim();
      if (code.length < 4) {
        toast('أدخل رمز التحقق المكون من 4 أرقام');
        return;
      }
      document.getElementById('threeDSModal').classList.add('hidden');
      completeOrderCreation(pendingCardPayment?.method || 'مدى / بطاقة ائتمانية', 'مدفوع', '');
      pendingCardPayment = null;
    }

    function cancelThreeDSPayment() {
      document.getElementById('threeDSModal').classList.add('hidden');
      pendingCardPayment = null;
      toast('تم إلغاء عملية الدفع');
    }

    function completeOrderCreation(paymentMethod, paymentStatus, receiptName) {
      const { subtotal, deliveryFee, vat, discount, total } = calculateOrderBreakdown();
      const maxId = state.orders.reduce((m, o) => Math.max(m, Number(o.id) || 1025), 1025);
      const orderId = maxId + 1;
      const nowTime = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

      const order = {
        id: orderId,
        storeId: state.cart[0].storeId,
        storeName: state.cart[0].storeName,
        customerName: state.user.name,
        customerPhone: state.user.phone,
        address: document.getElementById('checkoutAddressSelect')?.value || state.selectedLocation,
        payment: paymentMethod,
        paymentStatus,
        receiptName,
        deliveryTimeType: document.getElementById('checkoutSlotSelect')?.value || 'توصيل فوري',
        status: ORDER_STAGES[0],
        stageIndex: 0,
        driverId: null,
        driverName: '',
        items: state.cart.map(i => ({
          id: i.id,
          name: i.name,
          qty: i.qty,
          unitPrice: i.unitPrice,
          option: i.option,
          addons: i.addons,
          note: i.note
        })),
        subtotal,
        deliveryFee,
        vat,
        discount,
        coupon: state.appliedCoupon,
        total,
        createdAt: 'اليوم • ' + nowTime,
        rated: '',
        logs: [{ status: ORDER_STAGES[0], time: nowTime }]
      };

      state.orders.unshift(order);
      state.cart = [];
      state.appliedCoupon = '';
      uploadedReceiptName = '';
      selectedTrackingOrderId = orderId;

      addNotification('customer', `تم استلام طلبك #${orderId}`, `من ${order.storeName} • حالة الدفع: ${paymentStatus}`);
      addNotification('merchant', `طلب جديد #${orderId}`, `قيمة الطلب ${total} ريال من ${order.customerName}`);
      addNotification('admin', `طلب جديد #${orderId}`, `طريقة الدفع: ${paymentMethod} (${paymentStatus})`);

      saveState();
      playAlertSound();
      renderCartBadge();
      closeCartDrawer();

      document.getElementById('orderSuccessCard').innerHTML = `
        <div class="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-ok flex items-center justify-center text-3xl font-black">✓</div>
        <h3 class="text-xl font-black text-ink">تم تأكيد طلبك بنجاح!</h3>
        <p class="text-xs text-gray-600 font-bold">رقم الطلب: <strong class="text-ink">#${orderId}</strong> • ${esc(order.storeName)}</p>
        <p class="text-sm font-black text-ink">الإجمالي: ${total} ريال (${esc(paymentStatus)})</p>
        <div class="flex flex-col sm:flex-row gap-2 pt-2">
          <button type="button" onclick="closeSuccessModalAndTrack(${orderId})" class="flex-1 py-3 rounded-2xl bg-brand hover:bg-brand-dark text-ink text-xs font-black">تتبع الطلب</button>
          <button type="button" onclick="closeSuccessModal()" class="flex-1 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-black">متابعة التصفح</button>
        </div>
      `;
      document.getElementById('orderSuccessModal').classList.remove('hidden');
    }

    function closeSuccessModal() {
      document.getElementById('orderSuccessModal').classList.add('hidden');
    }

    function closeSuccessModalAndTrack(orderId) {
      closeSuccessModal();
      selectedTrackingOrderId = orderId;
      navigateCustomerSub('orders');
    }

    // ==================== ORDER TRACKING ('طلباتي' - 8 STAGES) ====================
    function advanceOrderStage(orderId, targetIndex, driverInfo = null) {
      const o = state.orders.find(x => x.id === orderId);
      if (!o) return;
      const safeIdx = Math.max(0, Math.min(ORDER_STAGES.length - 1, targetIndex));
      o.stageIndex = safeIdx;
      o.status = ORDER_STAGES[safeIdx];
      if (driverInfo) {
        o.driverId = driverInfo.id;
        o.driverName = driverInfo.name;
      }
      const nowTime = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
      o.logs.push({ status: o.status, time: nowTime });

      addNotification('customer', `تحديث الطلب #${o.id}`, `الحالة الحالية: ${o.status}`);
      addNotification('merchant', `تحديث الطلب #${o.id}`, `الحالة: ${o.status}`);
      saveState();
      renderActiveRoleView();
      toast('تم تحديث حالة الطلب #' + o.id + ' إلى: ' + o.status);
    }

    function cancelCustomerOrder(orderId) {
      const o = state.orders.find(x => x.id === orderId);
      if (!o || o.stageIndex >= 6) return;
      o.stageIndex = 7;
      o.status = ORDER_STAGES[7];
      const nowTime = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
      o.logs.push({ status: o.status, time: nowTime });
      addNotification('customer', `تم إلغاء الطلب #${o.id}`, 'تم تسجيل إلغاء الطلب بنجاح.');
      addNotification('merchant', `إلغاء الطلب #${o.id}`, 'تم إلغاء الطلب.');
      saveState();
      renderCustomerOrdersView();
      toast('تم إلغاء الطلب #' + orderId);
    }

    function reorderPastOrder(orderId) {
      const o = state.orders.find(x => x.id === orderId);
      const st = state.stores.find(s => s.id === o?.storeId);
      if (!o || !st) return;
      state.cart = o.items.map(i => ({
        signature: `${i.id}|${i.option || 'قياسي'}|${(i.addons || []).map(a => a.name).join(',')}|${i.note || ''}`,
        id: i.id,
        storeId: st.id,
        storeName: st.name,
        name: i.name,
        unitPrice: i.unitPrice,
        option: i.option || 'قياسي',
        addons: i.addons || [],
        note: i.note || '',
        qty: i.qty
      }));
      saveState();
      renderCartBadge();
      openCartDrawer();
      toast('تمت إضافة منتجات الطلب السابق إلى السلة ✓');
    }

    function rateDeliveredOrder(orderId, label) {
      const o = state.orders.find(x => x.id === orderId);
      if (!o) return;
      o.rated = label;
      saveState();
      renderCustomerOrdersView();
      toast('شكرًا لتقييمك ✓');
    }

    function renderCustomerOrdersView() {
      const wrap = document.getElementById('cpage-orders');
      if (!state.orders.length) {
        wrap.innerHTML = `
          <div class="bg-white rounded-3xl p-8 text-center shadow-card border border-gray-100 space-y-3">
            <p class="text-sm font-black text-ink">لا توجد طلبات حتى الآن</p>
            <button type="button" onclick="navigateCustomerSub('home')" class="px-4 py-2 rounded-2xl bg-brand text-ink text-xs font-black">اطلب الآن</button>
          </div>
        `;
        return;
      }

      const activeOrd = state.orders.find(o => o.id === selectedTrackingOrderId) || state.orders[0];
      selectedTrackingOrderId = activeOrd.id;

      wrap.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- Orders List -->
          <div class="lg:col-span-5 space-y-3">
            <h2 class="text-base sm:text-lg font-black text-ink">طلباتي (${state.orders.length})</h2>
            ${state.orders.map(o => {
              const isSelected = o.id === activeOrd.id;
              const isCancelled = o.stageIndex === 7;
              const isDone = o.stageIndex === 6;
              const statusColor = isCancelled ? 'bg-red-100 text-err' : isDone ? 'bg-emerald-100 text-ok' : 'bg-brand-light text-amber-800';
              return `
                <div onclick="selectedTrackingOrderId=${o.id}; renderCustomerOrdersView();" class="p-4 rounded-2xl border cursor-pointer transition ${isSelected ? 'bg-white border-brand shadow-card' : 'bg-white/90 border-gray-100 hover:border-gray-300'}">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-sm font-black text-ink">طلب سفرة بيت #${o.id}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black ${statusColor}">${esc(o.status)}</span>
                  </div>
                  <p class="text-xs text-gray-600 font-bold mt-1">${esc(o.storeName)} • ${o.total} ريال</p>
                  <p class="text-[11px] text-gray-400 font-semibold mt-0.5">${esc(o.createdAt)}</p>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Selected Order Tracking Timeline -->
          <div class="lg:col-span-7 bg-white rounded-3xl p-4 sm:p-6 shadow-card border border-gray-100 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div>
                <h3 class="text-base sm:text-lg font-black text-ink">تتبع طلب سفرة بيت #${activeOrd.id}</h3>
                <p class="text-xs text-gray-500 font-bold">${esc(activeOrd.storeName)} • ${esc(activeOrd.deliveryTimeType)}</p>
              </div>
              <span class="px-3 py-1 rounded-full text-xs font-black ${activeOrd.stageIndex === 7 ? 'bg-red-100 text-err' : 'bg-brand text-ink'}">${esc(activeOrd.status)}</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs bg-surface p-3.5 rounded-2xl border border-gray-100">
              <div><span class="text-gray-400 font-bold">العنوان:</span> <strong class="text-ink">${esc(activeOrd.address)}</strong></div>
              <div><span class="text-gray-400 font-bold">الإجمالي:</span> <strong class="text-ink">${activeOrd.total} ريال</strong> (${esc(activeOrd.paymentStatus || activeOrd.payment)})</div>
              <div><span class="text-gray-400 font-bold">المندوب:</span> <strong class="text-ink">${esc(activeOrd.driverName || 'سيتم التعيين قريبًا')}</strong></div>
              <div><span class="text-gray-400 font-bold">الوقت المتوقع:</span> <strong class="text-ok">25 - 35 دقيقة</strong></div>
            </div>

            <!-- 8-Stage Timeline -->
            <div class="space-y-2">
              <div class="text-xs font-black text-ink">مراحل الطلب</div>
              ${ORDER_STAGES.slice(0, 7).map((stageName, idx) => {
                const isCancelled = activeOrd.stageIndex === 7;
                const reached = !isCancelled && activeOrd.stageIndex >= idx;
                return `
                  <div class="flex items-center gap-3 p-2.5 rounded-2xl ${reached ? 'bg-brand-light/70 border border-brand/40' : 'bg-surface border border-gray-100'}">
                    <span class="w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 ${reached ? 'bg-ok text-white' : 'bg-gray-200 text-gray-500'}">${idx + 1}</span>
                    <span class="text-xs font-extrabold ${reached ? 'text-ink' : 'text-gray-400'}">${esc(stageName)}</span>
                  </div>
                `;
              }).join('')}
              ${activeOrd.stageIndex === 7 ? `
                <div class="flex items-center gap-3 p-2.5 rounded-2xl bg-red-50 border border-red-200">
                  <span class="w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center bg-err text-white">✕</span>
                  <span class="text-xs font-black text-err">8. تم إلغاء الطلب</span>
                </div>
              ` : ''}
            </div>

            <!-- Order Items & Logs -->
            <div class="space-y-1.5 text-xs">
              <div class="font-black text-ink">تفاصيل المنتجات</div>
              ${activeOrd.items.map(i => `
                <div class="flex justify-between py-1.5 px-3 rounded-xl bg-surface font-bold">
                  <span>${esc(i.name)} × ${i.qty} <span class="text-gray-400">(${esc(i.option)})</span></span>
                  <span>${Math.round(i.unitPrice * i.qty * 100) / 100} ريال</span>
                </div>
              `).join('')}
            </div>

            <div class="space-y-1 text-[11px]">
              <div class="font-black text-ink">سجل التحديثات</div>
              ${activeOrd.logs.map(l => `<div class="text-gray-600 font-semibold">• ${esc(l.status)} — <span class="text-gray-400">${esc(l.time)}</span></div>`).join('')}
            </div>

            ${activeOrd.stageIndex === 6 ? `
              <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs">
                <div class="font-black text-ok">تقييم الطلب بعد التوصيل</div>
                ${activeOrd.rated ? `<div class="font-bold text-ink">✓ تقييمك: ${esc(activeOrd.rated)}</div>` : `
                  <div class="flex flex-wrap gap-2">
                    <button type="button" onclick="rateDeliveredOrder(${activeOrd.id}, 'ممتاز وساخن')" class="px-3 py-1.5 rounded-xl bg-white border border-emerald-300 font-black text-ink">😍 ممتاز وساخن</button>
                    <button type="button" onclick="rateDeliveredOrder(${activeOrd.id}, 'تغليف مرتب')" class="px-3 py-1.5 rounded-xl bg-white border border-emerald-300 font-black text-ink">📦 تغليف مرتب</button>
                    <button type="button" onclick="rateDeliveredOrder(${activeOrd.id}, 'توصيل سريع')" class="px-3 py-1.5 rounded-xl bg-white border border-emerald-300 font-black text-ink">⚡ توصيل سريع</button>
                  </div>
                `}
              </div>
            ` : ''}

            <div class="flex flex-wrap gap-2 pt-2">
              <button type="button" onclick="reorderPastOrder(${activeOrd.id})" class="px-4 py-2.5 rounded-2xl bg-brand hover:bg-brand-dark text-ink text-xs font-black">إعادة الطلب</button>
              <button type="button" onclick="navigateCustomerSub('account')" class="px-4 py-2.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-ink text-xs font-black">الدعم والمساعدة</button>
              ${activeOrd.stageIndex < 6 ? `<button type="button" onclick="cancelCustomerOrder(${activeOrd.id})" class="px-4 py-2.5 rounded-2xl bg-red-50 hover:bg-red-100 text-err text-xs font-black">إلغاء الطلب</button>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    // ==================== FAVORITES & CUSTOMER ACCOUNT ====================
    function renderFavoritesView() {
      const wrap = document.getElementById('cpage-favorites');
      const favStores = state.stores.filter(s => state.favorites.stores.includes(s.id));
      const favProds = [];
      state.stores.forEach(s => s.products.forEach(p => {
        if (state.favorites.products.includes(p.id)) favProds.push({ store: s, product: p });
      }));

      wrap.innerHTML = `
        <div class="space-y-5">
          <div class="flex items-center justify-between">
            <h2 class="text-base sm:text-lg font-black text-ink">❤️ المفضلة</h2>
            <button type="button" onclick="navigateCustomerSub('home')" class="text-xs font-black text-amber-700 hover:underline">العودة للرئيسية</button>
          </div>

          <div class="space-y-3">
            <h3 class="text-sm font-black text-ink">الأسر المفضلة (${favStores.length})</h3>
            ${favStores.length
              ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">${favStores.map(storeCardHTML).join('')}</div>`
              : `<div class="bg-white rounded-2xl p-6 text-center text-xs font-bold text-gray-400 border border-gray-100">لم تقم بإضافة أسر إلى المفضلة بعد.</div>`
            }
          </div>

          <div class="space-y-3">
            <h3 class="text-sm font-black text-ink">الأطباق المفضلة (${favProds.length})</h3>
            ${favProds.length
              ? `<div class="flex gap-3 overflow-x-auto no-scrollbar pb-1">${favProds.map(x => miniProductCard(x.store, x.product)).join('')}</div>`
              : `<div class="bg-white rounded-2xl p-6 text-center text-xs font-bold text-gray-400 border border-gray-100">لم تقم بحفظ أطباق في المفضلة بعد.</div>`
            }
          </div>
        </div>
      `;
    }

    function renderCustomerAccountView() {
      const wrap = document.getElementById('cpage-account');
      wrap.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <!-- Profile & Addresses -->
          <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-4">
            <h2 class="text-base font-black text-ink">👤 بيانات حساب العميل</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <label class="block font-bold text-gray-500 mb-1">الاسم الكامل</label>
                <input id="accName" type="text" value="${esc(state.user.name)}" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              </div>
              <div>
                <label class="block font-bold text-gray-500 mb-1">رقم الجوال</label>
                <input id="accPhone" type="tel" value="${esc(state.user.phone)}" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              </div>
            </div>
            <button type="button" onclick="saveAccountProfile()" class="px-4 py-2 rounded-xl bg-brand hover:bg-brand-dark text-ink text-xs font-black">حفظ التعديلات</button>

            <div class="pt-3 border-t border-gray-100 space-y-2.5">
              <h3 class="text-xs font-black text-ink">عناوين التوصيل</h3>
              ${state.user.addresses.map(a => `
                <div class="p-3 rounded-2xl bg-surface border border-gray-100 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <strong class="text-ink">${esc(a.label)}</strong>
                    ${a.isDefault ? '<span class="mr-1 px-2 py-0.5 rounded-full bg-brand text-ink text-[10px] font-black">افتراضي</span>' : ''}
                    <div class="text-gray-500 font-semibold">${esc(a.city)} — ${esc(a.details)}</div>
                  </div>
                  ${!a.isDefault ? `<button type="button" onclick="setDefaultAddress('${esc(a.id)}')" class="text-[11px] font-black text-amber-700 hover:underline">تعيين افتراضي</button>` : ''}
                </div>
              `).join('')}

              <div class="flex flex-col sm:flex-row gap-2 pt-1">
                <input id="newAddrLabel" type="text" placeholder="اسم العنوان (مثال: استراحة)" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-bold sm:w-32" />
                <input id="newAddrDetails" type="text" placeholder="تفاصيل الحي والشارع" class="flex-1 px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-bold" />
                <button type="button" onclick="addUserAddress()" class="px-3.5 py-2 rounded-xl bg-ink text-white text-xs font-black">+ إضافة</button>
              </div>
            </div>
          </div>

          <!-- Coupons, Referral & Support Tickets -->
          <div class="space-y-5">
            <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3">
              <h3 class="text-sm font-black text-ink">🎟️ الكوبونات المتاحة ودعوة صديق</h3>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                ${state.coupons.filter(c => c.active).map(c => `
                  <div class="p-3 rounded-2xl bg-brand-light border border-brand/40 text-xs space-y-1">
                    <div class="font-black text-ink">${esc(c.code)}</div>
                    <div class="text-gray-600 font-semibold">${esc(c.desc)}</div>
                  </div>
                `).join('')}
              </div>
              <div class="p-3 rounded-2xl bg-ink text-white flex items-center justify-between gap-2 text-xs">
                <div>
                  <div class="font-black text-brand">كود الدعوة: ${esc(state.user.referralCode)}</div>
                  <div class="text-gray-300 font-semibold">شارك الكود مع أصدقائك</div>
                </div>
                <button type="button" onclick="shareItemText('انضم إلى سفرة بيت بكود الدعوة ${esc(state.user.referralCode)}','تم نسخ كود الدعوة ✓')" class="px-3 py-1.5 rounded-xl bg-brand text-ink font-black">نسخ</button>
              </div>
            </div>

            <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3">
              <h3 class="text-sm font-black text-ink">🎧 الدعم الفني والتذاكر</h3>
              <div class="space-y-2 text-xs">
                <input id="ticketOrderRef" type="text" placeholder="رقم الطلب (اختياري)" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
                <input id="ticketSubjectInp" type="text" placeholder="عنوان التذكرة" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
                <textarea id="ticketMsgInp" rows="2" placeholder="اكتب تفاصيل استفسارك أو ملاحظتك..." class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-semibold"></textarea>
                <button type="button" onclick="submitSupportTicket()" class="px-4 py-2 rounded-xl bg-brand hover:bg-brand-dark text-ink font-black">إرسال التذكرة</button>
              </div>

              <div class="space-y-2 pt-2">
                ${state.tickets.map(t => `
                  <div class="p-3 rounded-2xl bg-surface border border-gray-100 text-xs space-y-1">
                    <div class="flex items-center justify-between">
                      <strong class="text-ink">#${esc(t.id)} — ${esc(t.subject)}</strong>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${t.status === 'تم الحل' ? 'bg-emerald-100 text-ok' : 'bg-brand-light text-amber-800'}">${esc(t.status)}</span>
                    </div>
                    <p class="text-gray-600 font-semibold">${esc(t.message)}</p>
                    ${t.reply ? `<div class="p-2 rounded-xl bg-white border border-gray-200 text-ink font-bold">رد الإدارة: ${esc(t.reply)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function saveAccountProfile() {
      const n = (document.getElementById('accName')?.value || '').trim();
      const ph = (document.getElementById('accPhone')?.value || '').trim();
      if (!n || !ph) { toast('يرجى إدخال الاسم ورقم الجوال'); return; }
      state.user.name = n;
      state.user.phone = ph;
      saveState();
      toast('تم حفظ بيانات الحساب ✓');
    }

    function addUserAddress() {
      const lbl = (document.getElementById('newAddrLabel')?.value || '').trim() || 'عنوان إضافي';
      const det = (document.getElementById('newAddrDetails')?.value || '').trim();
      if (!det) { toast('يرجى إدخال تفاصيل العنوان'); return; }
      state.user.addresses.push({
        id: 'addr_' + Date.now(),
        label: lbl,
        city: state.selectedLocation,
        details: det,
        isDefault: false
      });
      saveState();
      renderCustomerAccountView();
      toast('تمت إضافة العنوان ✓');
    }

    function setDefaultAddress(addrId) {
      state.user.addresses.forEach(a => { a.isDefault = a.id === addrId; });
      saveState();
      renderCustomerAccountView();
      toast('تم تعيين العنوان الافتراضي ✓');
    }

    function submitSupportTicket() {
      const subj = (document.getElementById('ticketSubjectInp')?.value || '').trim();
      const msg = (document.getElementById('ticketMsgInp')?.value || '').trim();
      const ord = (document.getElementById('ticketOrderRef')?.value || '').trim() || 'عام';
      if (!subj || !msg) { toast('يرجى إدخال عنوان التذكرة والتفاصيل'); return; }
      state.tickets.unshift({
        id: 'TCK-' + (300 + state.tickets.length + 1),
        orderId: ord,
        subject: subj,
        message: msg,
        status: 'مفتوحة',
        reply: ''
      });
      addNotification('admin', 'تذكرة دعم جديدة', `${subj} — ${state.user.name}`);
      saveState();
      renderCustomerAccountView();
      toast('تم إرسال التذكرة بنجاح ✓');
    }

    // ==================== MERCHANT ROLE VIEW ('الأسرة المنتجة') ====================
    function renderMerchantView() {
      const wrap = document.getElementById('role-merchant');
      const st = state.stores.find(s => s.id === activeMerchantStoreId) || state.stores[0];
      if (!st) return;
      activeMerchantStoreId = st.id;

      const storeOrders = state.orders.filter(o => o.storeId === st.id);
      const grossSales = storeOrders.reduce((s, o) => s + o.subtotal, 0);
      const commRate = Number(state.platformSettings.commissionRate ?? 12);
      const commissionAmt = Math.round(grossSales * (commRate / 100) * 100) / 100;
      const netDue = Math.max(0, Math.round((grossSales - commissionAmt) * 100) / 100);

      wrap.innerHTML = `
        <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg sm:text-xl font-black text-ink">لوحة تحكم الأسرة المنتجة</h2>
            <p class="text-xs text-gray-500 font-bold">إدارة المتجر، المنتجات، الطلبات، والأرباح المستحقة</p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <select onchange="activeMerchantStoreId=this.value; renderMerchantView();" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-black">
              ${state.stores.map(s => `<option value="${esc(s.id)}" ${s.id === st.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
            <button type="button" onclick="toggleMerchantOpenStatus('${esc(st.id)}')" class="px-3.5 py-2 rounded-xl text-xs font-black text-white ${st.isOpen ? 'bg-err hover:bg-red-700' : 'bg-ok hover:bg-green-700'}">
              ${st.isOpen ? 'إغلاق المتجر مؤقتًا' : 'فتح المتجر الآن'}
            </button>
          </div>
        </div>

        <!-- KPIs -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">عدد الطلبات</div>
            <div class="text-xl font-black text-ink mt-1">${storeOrders.length}</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">إجمالي المبيعات</div>
            <div class="text-xl font-black text-ink mt-1">${grossSales} ر.س</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">عمولة المنصة (${commRate}%)</div>
            <div class="text-xl font-black text-err mt-1">${commissionAmt} ر.س</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">صافي المستحقات</div>
            <div class="text-xl font-black text-ok mt-1">${netDue} ر.س</div>
          </div>
        </div>

        <!-- Merchant Tabs -->
        <div class="flex gap-2 overflow-x-auto no-scrollbar">
          <button type="button" onclick="activeMerchantTab='orders'; renderMerchantView();" class="px-4 py-2 rounded-2xl text-xs font-black ${activeMerchantTab === 'orders' ? 'bg-brand text-ink' : 'bg-white text-gray-600 border border-gray-200'}">الطلبات الواردة (${storeOrders.length})</button>
          <button type="button" onclick="activeMerchantTab='products'; renderMerchantView();" class="px-4 py-2 rounded-2xl text-xs font-black ${activeMerchantTab === 'products' ? 'bg-brand text-ink' : 'bg-white text-gray-600 border border-gray-200'}">المنتجات (${st.products.length})</button>
          <button type="button" onclick="activeMerchantTab='store'; renderMerchantView();" class="px-4 py-2 rounded-2xl text-xs font-black ${activeMerchantTab === 'store' ? 'bg-brand text-ink' : 'bg-white text-gray-600 border border-gray-200'}">إعدادات المتجر</button>
        </div>

        ${activeMerchantTab === 'orders' ? `
          <div class="space-y-3">
            ${storeOrders.length ? storeOrders.map(o => `
              <div class="bg-white rounded-3xl p-4 shadow-card border border-gray-100 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <strong class="text-sm font-black text-ink">طلب #${o.id} — ${esc(o.customerName)}</strong>
                    <span class="text-xs text-gray-500 font-bold mr-2">(${esc(o.deliveryTimeType)})</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-black bg-brand-light text-amber-800">${esc(o.status)}</span>
                </div>
                <div class="text-xs text-gray-600 font-bold">${o.items.map(i => `${esc(i.name)} × ${i.qty}`).join('، ')} • الإجمالي: <strong class="text-ink">${o.total} ريال</strong></div>
                <div class="flex flex-wrap gap-2 pt-1">
                  ${o.stageIndex === 0 ? `<button type="button" onclick="advanceOrderStage(${o.id}, 1)" class="px-3 py-1.5 rounded-xl bg-ok text-white text-xs font-black">قبول الطلب</button>` : ''}
                  ${o.stageIndex < 2 && o.stageIndex !== 7 ? `<button type="button" onclick="advanceOrderStage(${o.id}, 2)" class="px-3 py-1.5 rounded-xl bg-brand text-ink text-xs font-black">بدء التجهيز</button>` : ''}
                  ${o.stageIndex < 3 && o.stageIndex !== 7 ? `<button type="button" onclick="advanceOrderStage(${o.id}, 3)" class="px-3 py-1.5 rounded-xl bg-ink text-white text-xs font-black">جاهز للمندوب</button>` : ''}
                  ${o.stageIndex < 6 && o.stageIndex !== 7 ? `<button type="button" onclick="cancelCustomerOrder(${o.id})" class="px-3 py-1.5 rounded-xl bg-red-50 text-err text-xs font-black">رفض / إلغاء</button>` : ''}
                </div>
              </div>
            `).join('') : `<div class="bg-white rounded-3xl p-6 text-center text-xs font-bold text-gray-400">لا توجد طلبات لهذا المتجر حاليًا.</div>`}
          </div>
        ` : ''}

        ${activeMerchantTab === 'products' ? `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-5 bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3">
              <h3 class="text-sm font-black text-ink">إضافة منتج جديد</h3>
              <input id="mProdName" type="text" placeholder="اسم المنتج" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-bold" />
              <div class="grid grid-cols-2 gap-2">
                <input id="mProdPrice" type="number" min="1" placeholder="السعر (ريال)" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-bold" />
                <select id="mProdCat" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-bold">
                  <option value="شعبي">شعبي</option>
                  <option value="حلويات">حلويات</option>
                  <option value="معجنات">معجنات</option>
                  <option value="مشاوي">مشاوي</option>
                  <option value="ضيافة">ضيافة</option>
                </select>
              </div>
              <input id="mProdDesc" type="text" placeholder="وصف مختصر للمنتج" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-semibold" />
              <input id="mProdAllergens" type="text" placeholder="معلومات الحساسية (مثال: يحتوي على مكسرات)" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 text-xs font-semibold" />
              <label class="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                <input id="mProdFriday" type="checkbox" class="rounded accent-amber-500 w-4 h-4" />
                <span>متاح ضمن طلبات سفرة الجمعة المسبقة</span>
              </label>
              <button type="button" onclick="merchantAddProduct('${esc(st.id)}')" class="w-full py-2.5 rounded-2xl bg-brand hover:bg-brand-dark text-ink text-xs font-black">إضافة المنتج</button>
            </div>

            <div class="lg:col-span-7 bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3">
              <h3 class="text-sm font-black text-ink">منتجات المتجر (${st.products.length})</h3>
              ${st.products.map(p => `
                <div class="p-3 rounded-2xl bg-surface border border-gray-100 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <strong class="text-ink">${esc(p.name)}</strong>
                    <span class="text-amber-700 font-black mr-2">${p.price} ريال</span>
                    <div class="text-gray-500 font-semibold">${esc(p.category)} • ${p.available ? 'متاح' : 'موقوف'}</div>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <button type="button" onclick="merchantToggleProd('${esc(st.id)}', '${esc(p.id)}')" class="px-2.5 py-1 rounded-xl bg-white border border-gray-200 font-bold">${p.available ? 'إيقاف' : 'تفعيل'}</button>
                    <button type="button" onclick="merchantDeleteProd('${esc(st.id)}', '${esc(p.id)}')" class="px-2.5 py-1 rounded-xl bg-red-50 text-err font-black">حذف</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${activeMerchantTab === 'store' ? `
          <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3 max-w-2xl text-xs">
            <h3 class="text-sm font-black text-ink">تعديل بيانات المتجر</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-gray-500 mb-1">اسم المتجر</label>
                <input id="mStoreName" type="text" value="${esc(st.name)}" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              </div>
              <div>
                <label class="block font-bold text-gray-500 mb-1">أوقات العمل</label>
                <input id="mStoreHours" type="text" value="${esc(st.hours)}" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              </div>
              <div>
                <label class="block font-bold text-gray-500 mb-1">رسوم التوصيل (ريال)</label>
                <input id="mStoreFee" type="number" min="0" value="${st.deliveryFee}" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              </div>
              <div>
                <label class="block font-bold text-gray-500 mb-1">مدة التوصيل (دقيقة)</label>
                <input id="mStoreMins" type="number" min="5" value="${st.deliveryMinutes}" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              </div>
            </div>
            <div>
              <label class="block font-bold text-gray-500 mb-1">وصف المتجر</label>
              <textarea id="mStoreDesc" rows="2" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-semibold">${esc(st.desc)}</textarea>
            </div>
            <button type="button" onclick="saveMerchantStoreSettings('${esc(st.id)}')" class="px-4 py-2.5 rounded-2xl bg-brand hover:bg-brand-dark text-ink font-black">حفظ إعدادات المتجر</button>
          </div>
        ` : ''}
      `;
    }

    function toggleMerchantOpenStatus(storeId) {
      const st = state.stores.find(s => s.id === storeId);
      if (!st) return;
      st.isOpen = !st.isOpen;
      saveState();
      renderMerchantView();
      toast(st.isOpen ? 'تم فتح المتجر للطلبات ✓' : 'تم إغلاق المتجر مؤقتًا');
    }

    function merchantAddProduct(storeId) {
      const st = state.stores.find(s => s.id === storeId);
      if (!st) return;
      const name = (document.getElementById('mProdName')?.value || '').trim();
      const price = Number(document.getElementById('mProdPrice')?.value || 0);
      const category = document.getElementById('mProdCat')?.value || 'شعبي';
      const desc = (document.getElementById('mProdDesc')?.value || '').trim() || 'طبق بيتي طازج محضر بعناية.';
      const allergens = (document.getElementById('mProdAllergens')?.value || '').trim() || 'راجع المكونات عند الطلب.';
      const friday = Boolean(document.getElementById('mProdFriday')?.checked);
      if (!name || price <= 0) {
        toast('أدخل اسم المنتج وسعرًا صحيحًا');
        return;
      }
      st.products.unshift({
        id: 'p_' + Date.now(),
        name,
        category,
        price,
        oldPrice: 0,
        isOffer: false,
        isPopular: false,
        isNew: true,
        isFridayPreorder: friday,
        available: true,
        stock: 15,
        rating: 4.8,
        desc,
        ingredients: desc,
        allergens,
        options: ['حجم قياسي', 'صينية عائلية'],
        addons: [{ name: 'صوص إضافي', price: 4 }],
        reviews: []
      });
      saveState();
      renderMerchantView();
      toast('تمت إضافة المنتج "' + name + '" ✓');
    }

    function merchantToggleProd(storeId, prodId) {
      const st = state.stores.find(s => s.id === storeId);
      const p = st?.products.find(x => x.id === prodId);
      if (!p) return;
      p.available = !p.available;
      saveState();
      renderMerchantView();
    }

    function merchantDeleteProd(storeId, prodId) {
      const st = state.stores.find(s => s.id === storeId);
      if (!st) return;
      st.products = st.products.filter(x => x.id !== prodId);
      saveState();
      renderMerchantView();
      toast('تم حذف المنتج');
    }

    function saveMerchantStoreSettings(storeId) {
      const st = state.stores.find(s => s.id === storeId);
      if (!st) return;
      st.name = (document.getElementById('mStoreName')?.value || st.name).trim();
      st.hours = (document.getElementById('mStoreHours')?.value || st.hours).trim();
      st.deliveryFee = Math.max(0, Number(document.getElementById('mStoreFee')?.value ?? st.deliveryFee));
      st.deliveryMinutes = Math.max(5, Number(document.getElementById('mStoreMins')?.value ?? st.deliveryMinutes));
      st.desc = (document.getElementById('mStoreDesc')?.value || st.desc).trim();
      saveState();
      renderMerchantView();
      toast('تم حفظ إعدادات المتجر ✓');
    }

    // ==================== DRIVER ROLE VIEW ('المندوب') ====================
    function renderDriverView() {
      const wrap = document.getElementById('role-driver');
      const drv = state.drivers[0] || { id: 'drv_1', name: 'سالم الزهراني', available: true, earned: 45 };
      const availableOrders = state.orders.filter(o => o.stageIndex >= 2 && o.stageIndex < 5 && !o.driverId);
      const myOrders = state.orders.filter(o => o.driverId === drv.id);
      const completedCount = myOrders.filter(o => o.stageIndex === 6).length;
      const feePerOrder = Number(state.platformSettings.driverFee ?? 15);

      wrap.innerHTML = `
        <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg sm:text-xl font-black text-ink">لوحة المندوب — ${esc(drv.name)}</h2>
            <p class="text-xs text-gray-500 font-bold">استلام الطلبات، تحديث حالة التوصيل، ومتابعة الأرباح</p>
          </div>
          <button type="button" onclick="toggleDriverAvailability()" class="px-4 py-2 rounded-xl text-xs font-black ${drv.available ? 'bg-ok text-white' : 'bg-gray-200 text-gray-700'}">
            ${drv.available ? '● متاح للتوصيل' : '○ غير متاح'}
          </button>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">طلبات متاحة</div>
            <div class="text-xl font-black text-ink mt-1">${availableOrders.length}</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">طلباتي المسندة</div>
            <div class="text-xl font-black text-ink mt-1">${myOrders.length}</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">توصيلات مكتملة</div>
            <div class="text-xl font-black text-ok mt-1">${completedCount}</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">أرباح التوصيل</div>
            <div class="text-xl font-black text-ink mt-1">${drv.earned + completedCount * feePerOrder} ر.س</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3">
            <h3 class="text-sm font-black text-ink">طلبات جاهزة للاستلام</h3>
            ${availableOrders.length ? availableOrders.map(o => `
              <div class="p-3.5 rounded-2xl bg-surface border border-gray-100 space-y-2 text-xs">
                <div class="flex justify-between font-black text-ink">
                  <span>طلب #${o.id} — ${esc(o.storeName)}</span>
                  <span class="text-ok">+${feePerOrder} ر.س</span>
                </div>
                <div class="text-gray-600 font-semibold">العميل: ${esc(o.customerName)} • ${esc(o.address)}</div>
                <button type="button" onclick="advanceOrderStage(${o.id}, 4, { id: '${esc(drv.id)}', name: '${esc(drv.name)}' })" class="px-3.5 py-2 rounded-xl bg-brand hover:bg-brand-dark text-ink font-black">قبول واستلام الطلب</button>
              </div>
            `).join('') : `<p class="text-xs text-gray-400 font-bold py-4 text-center">لا توجد طلبات جديدة متاحة حاليًا.</p>`}
          </div>

          <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3">
            <h3 class="text-sm font-black text-ink">طلباتي الحالية والسابقة</h3>
            ${myOrders.length ? myOrders.map(o => `
              <div class="p-3.5 rounded-2xl bg-surface border border-gray-100 space-y-2 text-xs">
                <div class="flex justify-between items-center">
                  <strong class="text-ink">طلب #${o.id} — ${esc(o.customerName)}</strong>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-brand-light text-amber-800">${esc(o.status)}</span>
                </div>
                <div class="text-gray-600 font-semibold">العنوان: ${esc(o.address)} • الجوال: ${esc(o.customerPhone)}</div>
                <div class="flex flex-wrap gap-2 pt-1">
                  ${o.stageIndex < 5 ? `<button type="button" onclick="advanceOrderStage(${o.id}, 5, { id: '${esc(drv.id)}', name: '${esc(drv.name)}' })" class="px-3 py-1.5 rounded-xl bg-ink text-white font-black">خرج للتوصيل</button>` : ''}
                  ${o.stageIndex < 6 ? `<button type="button" onclick="advanceOrderStage(${o.id}, 6, { id: '${esc(drv.id)}', name: '${esc(drv.name)}' })" class="px-3 py-1.5 rounded-xl bg-ok text-white font-black">تأكيد التسليم للعميل</button>` : ''}
                </div>
              </div>
            `).join('') : `<p class="text-xs text-gray-400 font-bold py-4 text-center">لم تستلم أي طلبات بعد.</p>`}
          </div>
        </div>
      `;
    }

    function toggleDriverAvailability() {
      if (!state.drivers[0]) return;
      state.drivers[0].available = !state.drivers[0].available;
      saveState();
      renderDriverView();
      toast(state.drivers[0].available ? 'أنت الآن متاح لاستقبال الطلبات ✓' : 'تم تعيين حالتك كغير متاح');
    }

    // ==================== ADMIN ROLE VIEW ('الإدارة') ====================
    function renderAdminView() {
      const wrap = document.getElementById('role-admin');
      const totalSales = state.orders.filter(o => o.stageIndex !== 7).reduce((s, o) => s + o.total, 0);
      const commRate = Number(state.platformSettings.commissionRate ?? 12);
      const platformProfit = Math.round(totalSales * (commRate / 100) * 100) / 100;
      const completedOrders = state.orders.filter(o => o.stageIndex === 6).length;

      wrap.innerHTML = `
        <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg sm:text-xl font-black text-ink">لوحة الإدارة الشاملة — سفرة بيت</h2>
            <p class="text-xs text-gray-500 font-bold">إدارة الطلبات، الأسر، الكوبونات، المدفوعات، والدعم الفني</p>
          </div>
          <button type="button" onclick="resetLocalDataAndReload()" class="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-err text-xs font-black">إعادة ضبط البيانات التجريبية</button>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">إجمالي المبيعات</div>
            <div class="text-xl font-black text-ink mt-1">${totalSales} ر.س</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">أرباح المنصة التقديرية</div>
            <div class="text-xl font-black text-ok mt-1">${platformProfit} ر.س</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">الطلبات المكتملة</div>
            <div class="text-xl font-black text-ink mt-1">${completedOrders} / ${state.orders.length}</div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-card border border-gray-100">
            <div class="text-xs text-gray-500 font-bold">الأسر المسجلة</div>
            <div class="text-xl font-black text-ink mt-1">${state.stores.length}</div>
          </div>
        </div>

        <!-- Admin Sub-Tabs -->
        <div class="flex gap-2 overflow-x-auto no-scrollbar">
          <button type="button" onclick="activeAdminTab='overview'; renderAdminView();" class="px-4 py-2 rounded-2xl text-xs font-black ${activeAdminTab === 'overview' ? 'bg-brand text-ink' : 'bg-white text-gray-600 border border-gray-200'}">الطلبات والمدفوعات</button>
          <button type="button" onclick="activeAdminTab='stores'; renderAdminView();" class="px-4 py-2 rounded-2xl text-xs font-black ${activeAdminTab === 'stores' ? 'bg-brand text-ink' : 'bg-white text-gray-600 border border-gray-200'}">الأسر المنتجة</button>
          <button type="button" onclick="activeAdminTab='coupons'; renderAdminView();" class="px-4 py-2 rounded-2xl text-xs font-black ${activeAdminTab === 'coupons' ? 'bg-brand text-ink' : 'bg-white text-gray-600 border border-gray-200'}">الكوبونات والعمولات</button>
          <button type="button" onclick="activeAdminTab='tickets'; renderAdminView();" class="px-4 py-2 rounded-2xl text-xs font-black ${activeAdminTab === 'tickets' ? 'bg-brand text-ink' : 'bg-white text-gray-600 border border-gray-200'}">الدعم والتذاكر (${state.tickets.length})</button>
        </div>

        ${activeAdminTab === 'overview' ? `
          <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-gray-100 overflow-x-auto">
            <h3 class="text-sm font-black text-ink mb-3">جميع الطلبات</h3>
            <table class="w-full text-right text-xs">
              <thead>
                <tr class="bg-surface text-gray-500 border-b border-gray-200">
                  <th class="p-2.5">الطلب</th>
                  <th class="p-2.5">الأسرة</th>
                  <th class="p-2.5">العميل</th>
                  <th class="p-2.5">الإجمالي والدفع</th>
                  <th class="p-2.5">الحالة</th>
                  <th class="p-2.5">إجراءات</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100 font-bold">
                ${state.orders.map(o => `
                  <tr>
                    <td class="p-2.5 font-black">#${o.id}</td>
                    <td class="p-2.5">${esc(o.storeName)}</td>
                    <td class="p-2.5">${esc(o.customerName)}</td>
                    <td class="p-2.5">${o.total} ر.س <div class="text-[10px] text-gray-500">${esc(o.paymentStatus || o.payment)}</div></td>
                    <td class="p-2.5">${esc(o.status)}</td>
                    <td class="p-2.5 flex flex-wrap gap-1">
                      ${o.paymentStatus === 'بانتظار تأكيد الدفع' ? `
                        <button type="button" onclick="adminVerifyBankTransfer(${o.id}, true)" class="px-2 py-1 rounded bg-ok text-white text-[10px] font-black">تأكيد الدفع</button>
                        <button type="button" onclick="adminVerifyBankTransfer(${o.id}, false)" class="px-2 py-1 rounded bg-red-50 text-err text-[10px] font-black">رفض</button>
                      ` : ''}
                      ${o.stageIndex < 6 && o.stageIndex !== 7 ? `
                        <button type="button" onclick="advanceOrderStage(${o.id}, ${o.stageIndex + 1})" class="px-2 py-1 rounded bg-brand text-ink text-[10px] font-black">المرحلة التالية</button>
                      ` : ''}
                      ${o.stageIndex !== 7 ? `
                        <button type="button" onclick="cancelCustomerOrder(${o.id})" class="px-2 py-1 rounded bg-red-50 text-err text-[10px] font-black">إلغاء</button>
                      ` : ''}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${activeAdminTab === 'stores' ? `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-5 bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3 text-xs">
              <h3 class="text-sm font-black text-ink">إضافة أسرة منتجة</h3>
              <input id="admStoreName" type="text" placeholder="اسم الأسرة" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              <input id="admStoreOwner" type="text" placeholder="اسم صاحبة المتجر" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              <select id="admStoreCat" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold">
                <option value="شعبي">شعبي</option>
                <option value="حلويات">حلويات</option>
                <option value="معجنات">معجنات</option>
                <option value="مشاوي">مشاوي</option>
                <option value="ضيافة">ضيافة</option>
              </select>
              <input id="admStoreCity" type="text" value="الدمام - حي الشاطئ" placeholder="المدينة والحي" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              <button type="button" onclick="adminAddStore()" class="w-full py-2.5 rounded-2xl bg-brand hover:bg-brand-dark text-ink font-black">إضافة الأسرة</button>
            </div>

            <div class="lg:col-span-7 bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3 text-xs">
              <h3 class="text-sm font-black text-ink">الأسر المسجلة (${state.stores.length})</h3>
              ${state.stores.map(s => `
                <div class="p-3.5 rounded-2xl bg-surface border border-gray-100 flex items-center justify-between gap-2">
                  <div>
                    <strong class="text-ink">${esc(s.name)}</strong>
                    <span class="mr-2 px-2 py-0.5 rounded-full text-[10px] font-black ${s.isOpen ? 'bg-emerald-100 text-ok' : 'bg-red-100 text-err'}">${s.isOpen ? 'مفتوح' : 'مغلق'}</span>
                    <div class="text-gray-500 font-semibold">${esc(s.owner)} • ${esc(s.city)}</div>
                  </div>
                  <button type="button" onclick="toggleMerchantOpenStatus('${esc(s.id)}'); renderAdminView();" class="px-3 py-1.5 rounded-xl bg-white border border-gray-200 font-black">${s.isOpen ? 'إيقاف' : 'تفعيل'}</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${activeAdminTab === 'coupons' ? `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
            <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3">
              <h3 class="text-sm font-black text-ink">إنشاء كوبون خصم جديد</h3>
              <input id="admCouponCode" type="text" placeholder="رمز الكوبون (مثال: SUFRA50)" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-black uppercase" />
              <div class="grid grid-cols-2 gap-2">
                <select id="admCouponType" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold">
                  <option value="percent">نسبة مئوية (%)</option>
                  <option value="fixed">مبلغ ثابت (ريال)</option>
                  <option value="free_delivery">توصيل مجاني</option>
                </select>
                <input id="admCouponVal" type="number" min="0" value="15" placeholder="القيمة" class="px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              </div>
              <input id="admCouponMin" type="number" min="0" value="40" placeholder="الحد الأدنى للطلب" class="w-full px-3 py-2 rounded-xl bg-surface border border-gray-200 font-bold" />
              <button type="button" onclick="adminCreateCoupon()" class="px-4 py-2.5 rounded-2xl bg-brand hover:bg-brand-dark text-ink font-black">حفظ الكوبون</button>
            </div>

            <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-2.5">
              <h3 class="text-sm font-black text-ink">الكوبونات الحالية</h3>
              ${state.coupons.map(c => `
                <div class="p-3 rounded-2xl bg-surface border border-gray-100 flex items-center justify-between">
                  <div>
                    <strong class="text-ink">${esc(c.code)}</strong>
                    <div class="text-gray-500 font-semibold">${esc(c.desc)}</div>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-ok">نشط</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${activeAdminTab === 'tickets' ? `
          <div class="bg-white rounded-3xl p-5 shadow-card border border-gray-100 space-y-3 text-xs">
            <h3 class="text-sm font-black text-ink">تذاكر الدعم والشكاوى</h3>
            ${state.tickets.length ? state.tickets.map(t => `
              <div class="p-3.5 rounded-2xl bg-surface border border-gray-100 space-y-2">
                <div class="flex justify-between items-center">
                  <strong class="text-ink">#${esc(t.id)} — ${esc(t.subject)}</strong>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${t.status === 'تم الحل' ? 'bg-emerald-100 text-ok' : 'bg-brand-light text-amber-800'}">${esc(t.status)}</span>
                </div>
                <p class="text-gray-600 font-semibold">${esc(t.message)}</p>
                <div class="flex gap-2">
                  <input id="repInp_${esc(t.id)}" type="text" value="${esc(t.reply || '')}" placeholder="اكتب الرد على التذكرة..." class="flex-1 px-3 py-1.5 rounded-xl bg-white border border-gray-200 font-bold" />
                  <button type="button" onclick="adminReplyTicket('${esc(t.id)}')" class="px-3.5 py-1.5 rounded-xl bg-ok text-white font-black">رد وإغلاق</button>
                </div>
              </div>
            `).join('') : `<p class="text-gray-400 font-bold">لا توجد تذاكر.</p>`}
          </div>
        ` : ''}
      `;
    }

    function adminVerifyBankTransfer(orderId, approved) {
      const o = state.orders.find(x => x.id === orderId);
      if (!o) return;
      o.paymentStatus = approved ? 'مدفوع' : 'فاشل';
      addNotification('customer', approved ? `تم تأكيد التحويل للطلب #${o.id}` : `تم رفض إيصال التحويل للطلب #${o.id}`, approved ? 'تم اعتماد دفعتك بنجاح.' : 'يرجى مراجعة الدعم.');
      saveState();
      renderAdminView();
      toast(approved ? 'تم تأكيد الدفع ✓' : 'تم رفض الإيصال');
    }

    function adminAddStore() {
      const name = (document.getElementById('admStoreName')?.value || '').trim();
      const owner = (document.getElementById('admStoreOwner')?.value || '').trim() || 'أسرة منتجة';
      const category = document.getElementById('admStoreCat')?.value || 'شعبي';
      const city = (document.getElementById('admStoreCity')?.value || '').trim() || 'الدمام - حي الشاطئ';
      if (!name) { toast('أدخل اسم الأسرة'); return; }
      state.stores.push({
        id: 'st_' + Date.now(),
        name,
        owner,
        phone: '0500000000',
        category,
        city,
        distanceKm: 2.5,
        deliveryMinutes: 25,
        deliveryFee: 10,
        minOrder: 25,
        hours: '12:00 م - 11:00 م',
        isOpen: true,
        approved: true,
        rating: 4.8,
        reviewsCount: 1,
        isFridaySpecial: false,
        createdAtRank: 99,
        desc: 'أسرة منتجة جديدة تقدم أطباقًا منزلية طازجة.',
        cover: makeFoodSvgDataUri(name, '#FEF3C7', '#FCD34D', '🍽️'),
        reviews: [],
        products: [
          {
            id: 'p_' + Date.now(),
            name: 'طبق اليوم المميز',
            category,
            price: 45,
            oldPrice: 0,
            isOffer: false,
            isPopular: true,
            isNew: true,
            isFridayPreorder: false,
            available: true,
            stock: 10,
            rating: 4.8,
            desc: 'طبق بيتي طازج محضر يوميًا.',
            ingredients: 'مكونات طازجة مختارة.',
            allergens: 'راجع المكونات عند الطلب.',
            options: ['حجم قياسي'],
            addons: [],
            reviews: []
          }
        ]
      });
      saveState();
      renderAdminView();
      toast('تمت إضافة الأسرة "' + name + '" ✓');
    }

    function adminCreateCoupon() {
      const code = (document.getElementById('admCouponCode')?.value || '').trim().toUpperCase();
      const type = document.getElementById('admCouponType')?.value || 'percent';
      const value = Number(document.getElementById('admCouponVal')?.value || 0);
      const minOrder = Number(document.getElementById('admCouponMin')?.value || 0);
      if (!code) { toast('أدخل رمز الكوبون'); return; }
      const desc = type === 'percent' ? `خصم ${value}% للطلبات من ${minOrder} ريال`
        : type === 'free_delivery' ? `توصيل مجاني للطلبات من ${minOrder} ريال`
        : `خصم ${value} ريال للطلبات من ${minOrder} ريال`;
      state.coupons.unshift({ code, type, value, minOrder, desc, active: true });
      saveState();
      renderAdminView();
      toast('تم إنشاء الكوبون ' + code + ' ✓');
    }

    function adminReplyTicket(ticketId) {
      const t = state.tickets.find(x => x.id === ticketId);
      if (!t) return;
      const inp = document.getElementById('repInp_' + ticketId);
      t.reply = (inp?.value || '').trim() || 'تمت مراجعة التذكرة ومعالجتها.';
      t.status = 'تم الحل';
      addNotification('customer', `تم الرد على التذكرة #${t.id}`, t.reply);
      saveState();
      renderAdminView();
      toast('تم الرد وإغلاق التذكرة ✓');
    }

    function renderActiveRoleView() {
      if (currentRole === 'customer') {
        if (currentCustomerSub === 'home') renderCustomerHome();
        else if (currentCustomerSub === 'store') renderStoreDetailView();
        else if (currentCustomerSub === 'product') renderProductDetailView();
        else if (currentCustomerSub === 'orders') renderCustomerOrdersView();
        else if (currentCustomerSub === 'favorites') renderFavoritesView();
        else if (currentCustomerSub === 'account') renderCustomerAccountView();
      } else if (currentRole === 'merchant') {
        renderMerchantView();
      } else if (currentRole === 'driver') {
        renderDriverView();
      } else if (currentRole === 'admin') {
        renderAdminView();
      }
    }

    // ==================== INITIALIZATION ====================
    document.addEventListener('DOMContentLoaded', () => {
      try {
        state = loadStateSafely();
        const locSel = document.getElementById('locationSelect');
        if (locSel) locSel.value = state.selectedLocation;
        renderCategoriesBar();
        renderFilterChipsBar();
        renderCartBadge();
        renderNotificationsBadge();
        renderCustomerHome();
      } catch (err) {
        console.error('Initialization failed:', err);
        showFatalError('حدث خطأ أثناء تهيئة التطبيق. اضغط لإعادة الضبط والتشغيل.');
      }
    });
  