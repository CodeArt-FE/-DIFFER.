// ==========================================================================
// 1. قاموس الترجمة الكامل للصفحة (بدون تغيير اتجاه الصفحة RTL)
// ==========================================================================
const translations = {
    ar: {
        searchPlaceholder: "ابحث عن بناطيل، هودي، كرونيك أو لون...",
        navAll: "الكل",
        navSummer: "الصيفي",
        navWinter: "الشتوي",
        navPants: "البناطيل",
        navPulloverHoodie: "هودي بولوفر",
        navZipHoodie: "هودي سحاب",
        navPoloCrewneck: "كرونيك بولو",
        navCrewneckSweatshirt: "كرونيك سويت شيرت",
        heroYear: "WINTER 27",
        heroTitle: "THE DROP",
        heroSubtitle: "New season. New layers.",
        shopDropBtn: "Shop The drop.",
        aboutHeading: "عن DIFFER",
        headingAll: "DROP",
        headingWinter: "الشتوي",
        headingPants: "البناطيل",
        headingPulloverHoodie: "هودي بولوفر",
        headingZipHoodie: "هودي سحاب",
        headingPoloCrewneck: "كرونيك بولو",
        headingCrewneckSweatshirt: "كرونيك سويت شيرت",
        headingSummer: "الصيفي",
        winterComingSoonMsg: "تشكيلة الشتاء قيد التحضير بأعلى معايير الجودة من DIFFER.",
        addToCart: "إضافة للسلة",
        modalColors: "اختر اللون:",
        modalSize: "اختر المقاس:",
        modalQty: "الكمية المطلوبة:",
        labelHeight: "الطول:",
        labelWeight: "الوزن:",
        labelSuggestedSize: "المقاس المقترح:",
        sizeChartCaption: "جدول المقاسات",
        cartTitle: "سلة المشتريات",
        emptyCart: "السلة فارغة حالياً.",
        emptySearch: "لا توجد نتائج مطابقة.",
        emptyCartAlert: "سلة المشتريات فارغة!",
        fillClientAlert: "يرجى إدخال الاسم ورقم الهاتف والعنوان لتأكيد الطلب.",
        summerMsg: "تشكيلة صيف 2027 قيد التحضير بأعلى معايير الجودة من DIFFER.",
        clientForm: "فورم العميل :-",
        clientName: "الاسم :-",
        clientPhone: "الرقم :-",
        clientAddress: "العنوان :-",
        totalLabel: "الإجمالي:",
        confirmOrder: "تأكيد الطلب",
        policyShippingTitle: "الشحن",
        policyShippingText: "شحن سريع لجميع المحافظات خلال أيام عمل محددة مع إمكانية متابعة الطلب.",
        policyExchangeTitle: "الاستبدال",
        policyExchangeText: "إمكانية الاستبدال بشرط بقاء المنتج بحالته الأصلية.",
        policyReturnTitle: "الاسترجاع",
        policyReturnText: "استرجاع المنتجات وفق شروط الفحص والملصقات الأصلية دون استخدام.",
        footerLinks: "روابط",
        footerDesigner: "Design",
        footerContact: "تواصل معنا",
        fLinkAll: "DROP",
        fLinkWinter: "الشتوي",
        fLinkSummer: "الصيفي",
        copyright: "© 2026 DIFFER. جميع الحقوق محفوظة."
    },
    en: {
        searchPlaceholder: "Search for pants, hoodie, crewneck or color...",
        navAll: "All",
        navSummer: "Summer",
        navWinter: "Winter",
        navPants: "Pants",
        navPulloverHoodie: "Pullover Hoodie",
        navZipHoodie: "Zip-Up Hoodie",
        navPoloCrewneck: "Polo Crewneck",
        navCrewneckSweatshirt: "Crewneck Sweatshirt",
        heroYear: "WINTER 27",
        heroTitle: "THE DROP",
        heroSubtitle: "New season. New layers.",
        shopDropBtn: "Shop The drop.",
        aboutHeading: "About DIFFER",
        headingAll: "DROP",
        headingWinter: "Winter",
        headingPants: "Pants",
        headingPulloverHoodie: "Pullover Hoodie",
        headingZipHoodie: "Zip-Up Hoodie",
        headingPoloCrewneck: "Polo Crewneck",
        headingCrewneckSweatshirt: "Crewneck Sweatshirt",
        headingSummer: "Summer",
        winterComingSoonMsg: "Winter collection is being prepared with DIFFER premium quality.",
        addToCart: "Add to Cart",
        modalColors: "Select Color:",
        modalSize: "Select Size:",
        modalQty: "Quantity:",
        labelHeight: "Height:",
        labelWeight: "Weight:",
        labelSuggestedSize: "Suggested Size:",
        sizeChartCaption: "Size Chart",
        cartTitle: "Shopping Cart",
        emptyCart: "Your cart is currently empty.",
        emptySearch: "No matching results found.",
        emptyCartAlert: "Your shopping cart is empty!",
        fillClientAlert: "Please fill in your name, phone, and address.",
        summerMsg: "Summer 2027 collection is coming soon with DIFFER premium quality.",
        clientForm: "Customer Form :-",
        clientName: "Name :-",
        clientPhone: "Phone :-",
        clientAddress: "Address :-",
        totalLabel: "Total:",
        confirmOrder: "Confirm Order",
        policyShippingTitle: "Shipping",
        policyShippingText: "Fast delivery across governorates within set business days with order tracking.",
        policyExchangeTitle: "Exchange",
        policyExchangeText: "Exchange is possible provided the item remains in its original condition.",
        policyReturnTitle: "Return",
        policyReturnText: "Returns accepted under inspection terms with original tags and unused condition.",
        footerLinks: "Links",
        footerDesigner: "Design",
        footerContact: "Contact Us",
        fLinkAll: "DROP",
        fLinkWinter: "Winter",
        fLinkSummer: "Summer",
        copyright: "© 2026 DIFFER. All rights reserved."
    }
};

let currentLang = 'ar';
const DISCOUNT_AMOUNT = 100;

function formatNum(num) {
    return Number((Number(num) || 0).toFixed(2));
}

function getPriceInfo(afterDiscountPrice) {
    const after = formatNum(afterDiscountPrice);
    const before = formatNum(after + DISCOUNT_AMOUNT);
    const percent = before > 0 ? Math.round((DISCOUNT_AMOUNT / before) * 100) : 0;
    return { after, before, percent };
}

// ==========================================================================
// 2. قاعدة بيانات الكروت (5 كروت في DROP)
// - صورة الواجهة: ضعي مسار صورة الواجهة الخارجية في coverImage
// - صورة المقاس: ضعي مسار صورة المقاس في sizeChartImage وفي slides حيث isSizeChart: true
// - تأكدي من مطابقة امتداد وحروف كل صورة (.jpg / .jpeg / .PNG) مع اسم الملف الفعلي
// ==========================================================================
const productsData = [
    // ==================== الكارت 1: البناطيل ====================
    {
        id: 1,
        category: "pants",
        season: "winter",
        coverImage: "t-front.jpeg",
        name: { ar: "البناطيل", en: "Pants" },
        slides: [
            { isSizeChart: false, colorIndex: 0, image: "t2.jpg" },
            { isSizeChart: false, colorIndex: 1, image: "t1.jpg" }
        ],
        variants: [
            {
                colorName: { ar: "رصاصي", en: "Grey" },
                keywords: ["رصاصي", "جراي", "grey", "gray"],
                price: 799.99,
                description: {
                    ar: "heather gray sweatpants with an elasticated waisband",
                    en: "heather gray sweatpants with an elasticated waisband"
                },
                hex: "#d3d3d3",
                image: "t2.jpg"
            },
            {
                colorName: { ar: "أسود", en: "Black" },
                keywords: ["اسود", "أسود", "black"],
                price: 799.99,
                description: {
                    ar: "Black sweatpants with an elasticated waistband",
                    en: "Black sweatpants with an elasticated waistband"
                },
                hex: "#111111",
                image: "t1.jpg"
            }
        ]
    },

    // ==================== الكارت 2: كرونيك بولو ====================
    {
        id: 2,
        category: "polo crewneck",
        season: "winter",
        coverImage: "p_c_front.jpeg",
        sizeChartImage: "",
        name: { ar: "كرونيك بولو", en: "Polo Crewneck" },
        slides: [
            { isSizeChart: false, colorIndex: 0, image: "c1.jpg" },
            { isSizeChart: false, colorIndex: 1, image: "c2.jpg" },
            { isSizeChart: false, colorIndex: 2, image: "c3.jpg" },
            { isSizeChart: false, colorIndex: 3, image: "c4.jpg" }
        ],
        variants: [
            {
                colorName: { ar: "برغندي", en: "Burgundy" },
                keywords: ["برغندي", "burgundy", "نبيتي"],
                price: 799.99,
                description: {
                    ar: "Be Rare, white on heather burgundy Boxy fit polo crewneck",
                    en: "Be Rare, white on heather burgundy Boxy fit polo crewneck"
                },
                hex: "#6d1b2b",
                image: "c1.jpg"
            },
            {
                colorName: { ar: "أسود", en: "Black" },
                keywords: ["اسود", "أسود", "black"],
                price: 799.99,
                description: {
                    ar: "Be Rare, white on heather black Boxy fit polo crewneck",
                    en: "Be Rare, white on heather black Boxy fit polo crewneck"
                },
                hex: "#111111",
                image: "c2.jpg"
            },
            {
                colorName: { ar: "رصاصي", en: "Grey" },
                keywords: ["رصاصي", "جراي", "grey", "gray"],
                price: 799.99,
                description: {
                    ar: "Be Rare, white on heather gray Boxy fit polo crewneck",
                    en: "Be Rare, white on heather gray Boxy fit polo crewneck"
                },
                hex: "#9e9e9e",
                image: "c3.jpg"
            },
            {
                colorName: { ar: "رصاصي غامق", en: "Dark Grey" },
                keywords: ["رصاصي غامق", "كحلي", "dark grey", "navy"],
                price: 799.99,
                description: {
                    ar: "Be Rare, white on heather dark gray Boxy fit polo crewneck",
                    en: "Be Rare, white on heather dark gray Boxy fit polo crewneck"
                },
                hex: "#1F2A44",
                image: "c4.jpg"
            }
        ]
    },

    // ==================== الكارت 3: كرونيك سويت شيرت ====================
    {
        id: 3,
        category: "crewneck sweatshirt",
        season: "winter",
        coverImage: "c_front.jpeg",
        sizeChartImage: "",
        name: { ar: "كرونيك سويت شيرت", en: "Sweatshirt Crewneck" },
        slides: [
            { isSizeChart: false, colorIndex: 0, image: "c11.jpeg" },
            { isSizeChart: false, colorIndex: 1, image: "c12.jpg" },
            { isSizeChart: false, colorIndex: 2, image: "c13.jpg" },
            { isSizeChart: false, colorIndex: 3, image: "c14.jpg" }
        ],
        variants: [
            {
                colorName: { ar: "برغندي", en: "Burgundy" },
                keywords: ["برغندي", "burgundy", "نبيتي"],
                price: 699.99,
                description: {
                    ar: "Burgundy Boxy fit crewneck",
                    en: "Burgundy Boxy fit crewneck"
                },
                hex: "#6d1b2b",
                image: "c11.jpeg"
            },
            {
                colorName: { ar: "أسود", en: "Black" },
                keywords: ["اسود", "أسود", "black"],
                price: 699.99,
                description: {
                    ar: "Differ gray on black Boxy fit crewneck",
                    en: "Differ gray on black Boxy fit crewneck"
                },
                hex: "#111111",
                image: "c12.jpg"
            },
            {
                colorName: { ar: "رصاصي", en: "Grey" },
                keywords: ["رصاصي", "جراي", "grey", "gray"],
                price: 699.99,
                description: {
                    ar: "Differ dark gray on heather gray Boxy fit crewneck",
                    en: "Differ dark gray on heather gray Boxy fit crewneck"
                },
                hex: "#9e9e9e",
                image: "c13.jpg"
            },
            {
                colorName: { ar: "رصاصي غامق", en: "Dark Grey" },
                keywords: ["رصاصي غامق", "كحلي", "dark grey", "navy"],
                price: 699.99,
                description: {
                    ar: "Differ dark gray on heather dark gray Boxy fit crewneck",
                    en: "Differ dark gray on heather dark gray Boxy fit crewneck"
                },
                hex: "#1F2A44",
                image: "c14.jpg"
            }
        ]
    },

    // ==================== الكارت 4: هودي كابيتشو ====================
    {
        id: 4,
        category: "pullover hoodie",
        season: "winter",
        coverImage: "hoodi.jpg",
        name: { ar: "هودي كابيشو", en: "Pullover Hoodie" },
        slides: [
            { isSizeChart: false, colorIndex: 0, image: "h2.jpeg" },
            { isSizeChart: false, colorIndex: 1, image: "h1.PNG" },
            { isSizeChart: false, colorIndex: 2, image: "h3.jpeg" },
            { isSizeChart: false, colorIndex: 3, image: "h4.PNG" },
            { isSizeChart: false, colorIndex: 4, image: "h5.jpeg" },
            { isSizeChart: false, colorIndex: 5, image: "h6.PNG" },
            { isSizeChart: false, colorIndex: 6, image: "h7.jpeg" },
            { isSizeChart: false, colorIndex: 7, image: "h8.jpeg" }
        ],
        variants: [
            {
                colorName: { ar: "برغندي", en: "Burgundy" },
                keywords: ["برغندي", "burgundy", "نبيتي"],
                price: 799.99,
                description: {
                    ar: "Burgundy Boxy fit Hoodie",
                    en: "Burgundy Boxy fit Hoodie"
                },
                hex: "#6d1b2b",
                image: "h2.jpeg"
            },
            {
                colorName: { ar: "برغندي", en: "Burgundy" },
                keywords: ["برغندي", "burgundy", "نبيتي"],
                price: 799.99,
                description: {
                    ar: "Be Rare, Be Differ white and dark gray on heather burgundy Boxy fit Hoodie with a plain front",
                    en: "Be Rare, Be Differ white and dark gray on heather burgundy Boxy fit Hoodie with a plain front"
                },
                hex: "#6d1b2b",
                image: "h1.PNG"
            },
            {
                colorName: { ar: "أسود", en: "Black" },
                keywords: ["اسود", "أسود", "black"],
                price: 799.99,
                description: {
                    ar: "Black Boxy fit Hoodie",
                    en: "Black Boxy fit Hoodie"
                },
                hex: "#111111",
                image: "h3.jpeg"
            },
            {
                colorName: { ar: "أسود", en: "Black" },
                keywords: ["اسود", "أسود", "black"],
                price: 799.99,
                description: {
                    ar: "Be Rare, Be Differ white and dark gray on heather black Boxy fit Hoodie with a plain front",
                    en: "Be Rare, Be Differ white and dark gray on heather black Boxy fit Hoodie with a plain front"
                },
                hex: "#111111",
                image: "h4.PNG"
            },
            {
                colorName: { ar: "رصاصي", en: "Grey" },
                keywords: ["رصاصي", "جراي", "grey", "gray"],
                price: 799.99,
                description: {
                    ar: "Heather gray Boxy fit Hoodie",
                    en: "Heather gray Boxy fit Hoodie"
                },
                hex: "#9e9e9e",
                image: "h5.jpeg"
            },
            {
                colorName: { ar: "رصاصي", en: "Grey" },
                keywords: ["رصاصي", "جراي", "grey", "gray"],
                price: 799.99,
                description: {
                    ar: "Be Rare, Be Differ white and dark gray on heather gray Boxy fit Hoodie with a plain front",
                    en: "Be Rare, Be Differ white and dark gray on heather gray Boxy fit Hoodie with a plain front"
                },
                hex: "#9e9e9e",
                image: "h6.PNG"
            },
            {
                colorName: { ar: "رصاصي غامق", en: "Dark Grey" },
                keywords: ["رصاصي غامق", "كحلي", "dark grey", "navy"],
                price: 799.99,
                description: {
                    ar: "Heather dark gray Boxy fit Hoodie",
                    en: "Heather dark gray Boxy fit Hoodie"
                },
                hex: "#1F2A44",
                image: "h7.jpeg"
            },
            {
                colorName: { ar: "رصاصي غامق", en: "Dark Grey" },
                keywords: ["رصاصي غامق", "كحلي", "dark grey", "navy"],
                price: 799.99,
                description: {
                    ar: "Be Rare, Be Differ white and dark gray on heather dark gray Boxy fit Hoodie with a plain front",
                    en: "Be Rare, Be Differ white and dark gray on heather dark gray Boxy fit Hoodie with a plain front"
                },
                hex: "#1F2A44",
                image: "h8.jpeg"
            }
        ]
    },

    // ==================== الكارت 5: هودي بسوستة ====================
    {
        id: 5,
        category: "zip_up hoodie",
        season: "winter",
        coverImage: "h_z_front.jpeg",
        sizeChartImage: "",
        name: { ar: "هودي سحاب", en: "Zip-Up Hoodie" },
        slides: [
            { isSizeChart: false, colorIndex: 0, image: "h11 (2).jpg" },
            { isSizeChart: false, colorIndex: 1, image: "h12.jpeg" },
            { isSizeChart: false, colorIndex: 2, image: "h13 (2).jpg" },
            { isSizeChart: false, colorIndex: 3, image: "h14 (2).jpg" }
        ],
        variants: [
            {
                colorName: { ar: "برغندي", en: "Burgundy" },
                keywords: ["برغندي", "burgundy", "نبيتي"],
                price: 899.99,
                description: {
                    ar: "Differ gray on burgundy Boxy fit Zipup jacket",
                    en: "Differ gray on burgundy Boxy fit Zipup jacket"
                },
                hex: "#6d1b2b",
                image: "h11 (2).jpg"
            },
            {
                colorName: { ar: "أسود", en: "Black" },
                keywords: ["اسود", "أسود", "black"],
                price: 899.99,
                description: {
                    ar: "Differ gray on black Boxy fit Zipup jacket",
                    en: "Differ gray on black Boxy fit Zipup jacket"
                },
                hex: "#111111",
                image: "h12.jpeg"
            },
            {
                colorName: { ar: "رصاصي", en: "Grey" },
                keywords: ["رصاصي", "جراي", "grey", "gray"],
                price: 899.99,
                description: {
                    ar: "Differ dark gray on heather gray Boxy fit Zipup jacket",
                    en: "Differ dark gray on heather gray Boxy fit Zipup jacket"
                },
                hex: "#9e9e9e",
                image: "h13 (2).jpg"
            },
            {
                colorName: { ar: "رصاصي غامق", en: "Dark Grey" },
                keywords: ["رصاصي غامق", "كحلي", "dark grey", "navy"],
                price: 899.99,
                description: {
                    ar: "Differ gray on dark gray Boxy fit Zipup jacket",
                    en: "Differ gray on dark gray Boxy fit Zipup jacket"
                },
                hex: "#1F2A44",
                image: "h14 (2).jpg"
            }
        ]
    }
];

let cart = [];
let activeFilter = 'all';
let currentModalProduct = null;
let currentSlideIndex = 0;
let currentVariantIndex = 0;
let activeModalSize = "M";
let modalQty = 1;

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

document.addEventListener('DOMContentLoaded', () => {
    setText('aboutText', "Be Rare, Be Differ");
    renderProducts(productsData);
    setupEventListeners();
    updateCartUI();
});

// ==========================================================================
// 3. عرض الكروت في قسم DROP (بدون أسعار في الكروت الخارجية)
// ==========================================================================
function renderProducts(list) {
    const track = document.getElementById('productsTrack');
    const prevBtn = document.getElementById('homePrevBtn');
    const nextBtn = document.getElementById('homeNextBtn');
    if (!track) return;

    track.innerHTML = '';

    if (list.length === 0) {
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        track.innerHTML = `<p style="width:100%; text-align:center; padding:40px; color:var(--gray-muted);">${translations[currentLang].emptySearch}</p>`;
        return;
    }

    if (prevBtn) prevBtn.style.display = 'flex';
    if (nextBtn) nextBtn.style.display = 'flex';

    list.forEach(prod => {
        const prodTitle = prod.name[currentLang];
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProductModal(prod.id, 0, false);

        card.innerHTML = `
            <div class="card-img-area">
                <img src="${prod.coverImage || ''}" alt="${prodTitle}">
            </div>
            <div class="card-title-footer">
                <h3 class="card-product-name">${prodTitle}</h3>
            </div>
        `;
        track.appendChild(card);
    });
}

// ==========================================================================
// 4. فلترة الأقسام
// ==========================================================================
function filterProductsByCategory(filterType) {
    activeFilter = filterType;
    const t = translations[currentLang];
    const track = document.getElementById('productsTrack');
    const prevBtn = document.getElementById('homePrevBtn');
    const nextBtn = document.getElementById('homeNextBtn');

    document.querySelectorAll('.drawer-link, .drawer-sublink').forEach(el => el.classList.remove('active'));
    const activeLink = document.querySelector(`[data-filter="${filterType}"]`);
    if (activeLink) activeLink.classList.add('active');

    if (filterType === 'summer') {
        setText('sectionCategoryHeading', t.headingSummer);
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        if (track) {
            track.innerHTML = `
                <div class="summer-banner-msg">
                    <h3>Stay tuned for the summer collection 2027…</h3>
                    <p>${t.summerMsg}</p>
                </div>
            `;
        }
        return;
    }

    if (filterType === 'all') {
        setText('sectionCategoryHeading', t.headingAll);
        renderProducts(productsData);
    } else if (filterType === 'winter') {
        setText('sectionCategoryHeading', t.headingWinter);
        renderProducts(productsData.filter(p => p.season === 'winter'));
    } else if (filterType === 'pants') {
        setText('sectionCategoryHeading', t.headingPants);
        renderProducts(productsData.filter(p => p.category === 'pants'));
    } else if (filterType === 'pullover hoodie') {
        setText('sectionCategoryHeading', t.headingPulloverHoodie);
        renderProducts(productsData.filter(p => p.category === 'pullover hoodie'));
    } else if (filterType === 'zip_up hoodie') {
        setText('sectionCategoryHeading', t.headingZipHoodie);
        renderProducts(productsData.filter(p => p.category === 'zip_up hoodie'));
    } else if (filterType === 'polo crewneck') {
        setText('sectionCategoryHeading', t.headingPoloCrewneck);
        renderProducts(productsData.filter(p => p.category === 'polo crewneck'));
    } else if (filterType === 'crewneck sweatshirt') {
        setText('sectionCategoryHeading', t.headingCrewneckSweatshirt);
        renderProducts(productsData.filter(p => p.category === 'crewneck sweatshirt'));
    }
}

function resetToAllProducts() {
    filterProductsByCategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================================================
// 5. حساب المقاس المقترح تلقائياً بناءً على الوزن والطول (S .. XXL)
// ==========================================================================
function calculateSuggestedSize() {
    const weightInput = document.getElementById('modalWeightInput');
    const heightInput = document.getElementById('modalHeightInput');
    const outputEl = document.getElementById('modalSuggestedSizeInput');
    if (!outputEl) return;

    const weightVal = parseFloat(weightInput ? weightInput.value : '');
    const heightVal = parseFloat(heightInput ? heightInput.value : '');

    if (!weightVal && !heightVal) {
        outputEl.value = '-';
        return;
    }

    const w = weightVal || 0;
    const h = heightVal || 0;

    let size = 'M';
    if (w >= 105 || h >= 188) {
        size = 'XXL';
    } else if (w >= 92 || h >= 182) {
        size = 'XL';
    } else if (w >= 78 || h >= 175) {
        size = 'L';
    } else if (w >= 62 || h >= 165) {
        size = 'M';
    } else {
        size = 'S';
    }

    outputEl.value = size;
    activeModalSize = size;
    document.querySelectorAll('#modalSizeOptions .size-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.trim() === size);
    });
}

// ==========================================================================
// 6. نافذة تفاصيل المنتج (Modal)
// ==========================================================================
function openProductModal(prodId, variantIdx = 0, startOnFirstSlide = false) {
    currentModalProduct = productsData.find(p => p.id === prodId);
    if (!currentModalProduct) return;

    modalQty = 1;
    const qtyInput = document.getElementById('modalQtyInput');
    if (qtyInput) qtyInput.value = modalQty;

    if (startOnFirstSlide) {
        currentSlideIndex = 0;
        currentVariantIndex = 0;
    } else {
        currentVariantIndex = variantIdx;
        const foundSlideIdx = currentModalProduct.slides.findIndex(s => !s.isSizeChart && s.colorIndex === variantIdx);
        currentSlideIndex = foundSlideIdx !== -1 ? foundSlideIdx : 0;
    }

    syncModalSlideDisplay();
    const modalEl = document.getElementById('productModal');
    if (modalEl) modalEl.classList.add('active');
}

function syncModalSlideDisplay() {
    if (!currentModalProduct) return;
    const slides = currentModalProduct.slides || [];
    const slide = slides[currentSlideIndex] || {
        isSizeChart: false,
        colorIndex: 0,
        image: currentModalProduct.sizeChartImage || ""
    };

    currentVariantIndex = typeof slide.colorIndex === 'number' ? slide.colorIndex : 0;
    const variant = currentModalProduct.variants[currentVariantIndex] || currentModalProduct.variants[0];
    const currency = currentLang === 'ar' ? 'ج.م' : 'EGP';
    const t = translations[currentLang];

    const mainImg = document.getElementById('modalMainImg');
    if (mainImg) mainImg.src = slide.image || currentModalProduct.sizeChartImage || "";
    setText('modalSlideCaption', slide.isSizeChart ? t.sizeChartCaption : "");

    if (slide.isSizeChart || typeof variant?.price !== 'number') {
        setText('modalPriceCurrent', '');
        setText('modalPriceBefore', '');
        setText('modalDiscountBadge', '');
        setText('modalDescription', '');
    } else {
        const pInfo = getPriceInfo(variant.price);
        setText('modalPriceCurrent', `${pInfo.after} ${currency}`);
        setText('modalPriceBefore', `${pInfo.before} ${currency}`);
        setText('modalDescription', variant.description?.[currentLang] || '');
    }

    const colorContainer = document.getElementById('modalColorOptions');
    if (!colorContainer) return;
    colorContainer.innerHTML = '';

    currentModalProduct.variants.forEach((v, idx) => {
        const circleBtn = document.createElement('button');
        circleBtn.type = 'button';
        circleBtn.className = `small-color-circle-btn ${idx === currentVariantIndex && !slide.isSizeChart ? 'active' : ''}`;
        circleBtn.style.backgroundColor = v.hex;
        circleBtn.setAttribute('aria-label', v.colorName[currentLang]);
        circleBtn.onclick = () => {
            currentVariantIndex = idx;
            const targetSlide = slides.findIndex(s => !s.isSizeChart && s.colorIndex === idx);
            if (targetSlide !== -1) {
                currentSlideIndex = targetSlide;
            }
            syncModalSlideDisplay();
        };
        colorContainer.appendChild(circleBtn);
    });
}

function selectModalSize(btn, size) {
    document.querySelectorAll('#modalSizeOptions .size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeModalSize = size;
}

// ==========================================================================
// 7. سلة المشتريات وإرسال الطلب عبر الواتساب
// ==========================================================================
function addItemToCart(prod, variant, size, qty, weight, height, suggestedSize) {
    cart.push({
        id: prod.id,
        categoryName: prod.name[currentLang],
        color: variant.colorName[currentLang],
        price: typeof variant.price === 'number' ? formatNum(variant.price) : 0,
        size: size,
        image: variant.image,
        quantity: qty,
        weight: weight || '-',
        height: height || '-',
        suggestedSize: suggestedSize || size
    });
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cartItemsContainer');
    const countBadge = document.getElementById('cartCount');
    const totalEl = document.getElementById('cartTotalPrice');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const rawTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalSum = formatNum(rawTotal);
    const currency = currentLang === 'ar' ? 'ج.م' : 'EGP';

    if (countBadge) countBadge.textContent = totalItems;
    setText('cartHeaderCount', totalItems);
    if (totalEl) totalEl.textContent = `${totalSum} ${currency}`;

    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:var(--gray-muted); padding:20px 0;">${translations[currentLang].emptyCart}</p>`;
        return;
    }

    container.innerHTML = '';
    cart.forEach((item, idx) => {
        const itemAfterTotal = formatNum(item.price * item.quantity);

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image || ''}" alt="">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.categoryName} - ${item.color}</div>
                    <div class="cart-item-specs">${currentLang === 'ar' ? 'المقاس' : 'Size'}: ${item.size} | ${currentLang === 'ar' ? 'الكمية' : 'Qty'}: ${item.quantity}</div>
                    <div class="cart-item-price">${itemAfterTotal} ${currency}</div>
                </div>
                <button type="button" class="remove-cart-item" onclick="removeCartItem(${idx})" aria-label="حذف"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
    });
}

function removeCartItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function sendOrderViaWhatsApp() {
    if (cart.length === 0) {
        alert(translations[currentLang].emptyCartAlert);
        return;
    }

    const name = (document.getElementById('clientName')?.value || '').trim();
    const phone = (document.getElementById('clientPhone')?.value || '').trim();
    const address = (document.getElementById('clientAddress')?.value || '').trim();

    if (!name || !phone || !address) {
        alert(translations[currentLang].fillClientAlert);
        return;
    }

    const currency = currentLang === 'ar' ? 'ج.م' : 'EGP';
    let grandTotal = 0;
    let itemsDetailsMsg = "";

    cart.forEach((item, index) => {
        const itemPrice = formatNum(item.price);
        const sub = formatNum(itemPrice * item.quantity);
        grandTotal = formatNum(grandTotal + sub);

        if (currentLang === 'ar') {
            itemsDetailsMsg +=
`${index + 1}- المنتج:- ${item.categoryName}
   اللون:- ${item.color}
   الكمية:- ${item.quantity}
   المقاس:- ${item.size} | الوزن / الطول:- ${item.weight} / ${item.height}
   السعر:- ${sub} ${currency}
\n`;
        } else {
            itemsDetailsMsg +=
`${index + 1}- Item:- ${item.categoryName}
   Color:- ${item.color}
   Qty:- ${item.quantity}
   Size:- ${item.size} | Weight / Height:- ${item.weight} / ${item.height}
   Subtotal:- ${sub} ${currency}
\n`;
        }
    });

    const fullMsg = currentLang === 'ar'
        ? `مرحباً بكم
اوردر جديد منDIFFER:-

بيانات العميل:-
• الاسم:- ${name}
• رقم التلفون:- ${phone}
• العنوان:- ${address}

تفاصيل الأوردر:-
${itemsDetailsMsg.trim()}

الإجمالي للمبلغ:- ${grandTotal} ${currency}
هل الطلب متاح حالياً؟`
        : `Welcome
New Order from Brand DIFFER

Customer Details:-
• Name:- ${name}
• Phone:- ${phone}
• Address:- ${address}

Order Details:-
${itemsDetailsMsg.trim()}

Total Amount:- ${grandTotal} ${currency}
Is the order currently available?`;

    const brandPhone = "201554601703";
    window.open(`https://wa.me/${brandPhone}?text=${encodeURIComponent(fullMsg)}`, '_blank');

    cart = [];
    const form = document.getElementById('whatsappOrderForm');
    if (form) form.reset();
    updateCartUI();
    closeAllDrawers();
}

function closeAllPolicyCards() {
    document.querySelectorAll('.policy-card.expanded').forEach(openCard => {
        openCard.classList.remove('expanded');
    });
}

function togglePolicyCard(cardEl) {
    if (!cardEl) return;
    const isAlreadyExpanded = cardEl.classList.contains('expanded');

    closeAllPolicyCards();
    cardEl.classList.toggle('expanded', !isAlreadyExpanded);
}

function initPolicyCardsEvents() {
    document.querySelectorAll('.policy-card').forEach(card => {
        card.addEventListener('mouseleave', () => {
            card.classList.remove('expanded');
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.policy-card')) {
            closeAllPolicyCards();
        }
    });
}// ==========================================================================
// 8. تفعيل الترجمة الفورية على الصفحة بالكامل، البحث الذكي، والأحداث
// ==========================================================================
function applyLanguageTexts() {
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', 'rtl');
    document.body.setAttribute('dir', 'rtl');

    const t = translations[currentLang];
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    setText('navAllText', t.navAll);
    setText('navSummerText', t.navSummer);
    setText('navWinterText', t.navWinter);
    setText('navPantsText', t.navPants);
    setText('navPulloverHoodieText', t.navPulloverHoodie);
    setText('navZipHoodieText', t.navZipHoodie);
    setText('navPoloCrewneckText', t.navPoloCrewneck);
    setText('navCrewneckSweatshirtText', t.navCrewneckSweatshirt);

    setText('heroYear', t.heroYear);
    setText('heroTitle', t.heroTitle);
    setText('heroSubtitle', t.heroSubtitle);
    setText('shopDropBtn', t.shopDropBtn);

    setText('aboutHeading', t.aboutHeading);
    setText('aboutText', "Be Rare, Be Differ");

    setText('modalColorLabel', t.modalColors);
    setText('modalSizeLabel', t.modalSize);
    setText('modalQtyLabel', t.modalQty);
    setText('labelHeight', t.labelHeight);
    setText('labelWeight', t.labelWeight);
    setText('labelSuggestedSize', t.labelSuggestedSize);
    setText('modalAddBtnText', t.addToCart);

    const cartTitleEl = document.getElementById('cartHeaderTitle');
    if (cartTitleEl) {
        const countNow = cart.reduce((s, i) => s + i.quantity, 0);
        cartTitleEl.innerHTML = `${t.cartTitle} (<span id="cartHeaderCount">${countNow}</span>)`;
    }

    setText('clientFormHeading', t.clientForm);
    setText('labelClientName', t.clientName);
    setText('labelClientPhone', t.clientPhone);
    setText('labelClientAddress', t.clientAddress);
    setText('totalTextLabel', t.totalLabel);
    setText('confirmOrderBtnText', t.confirmOrder);

    setText('policyShippingTitle', t.policyShippingTitle);
    setText('policyShippingText', t.policyShippingText);
    setText('policyExchangeTitle', t.policyExchangeTitle);
    setText('policyExchangeText', t.policyExchangeText);
    setText('policyReturnTitle', t.policyReturnTitle);
    setText('policyReturnText', t.policyReturnText);

    setText('footerLinksTitle', t.footerLinks);
    setText('footerDesignerTitle', t.footerDesigner);
    setText('footerContactText', t.footerContact);
    setText('fLinkAll', t.fLinkAll);
    setText('fLinkWinter', t.fLinkWinter);
    setText('fLinkSummer', t.fLinkSummer);
    setText('copyrightText', t.copyright);

    filterProductsByCategory(activeFilter);
    syncModalSlideDisplay();
    updateCartUI();
}

function setupEventListeners() {
    const sideDrawer = document.getElementById('sideDrawer');
    const cartDrawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('overlay');

    const openMenuBtn = document.getElementById('openMenuBtn');
    if (openMenuBtn) {
        openMenuBtn.onclick = () => {
            if (sideDrawer) sideDrawer.classList.add('active');
            if (overlay) overlay.classList.add('active');
        };
    }

    const closeMenuBtn = document.getElementById('closeMenuBtn');
    if (closeMenuBtn) closeMenuBtn.onclick = closeAllDrawers;

    const winterArrow = document.getElementById('winterArrowIcon');
    const winterSub = document.getElementById('winterSubmenu');
    if (winterArrow && winterSub) {
        winterArrow.onclick = (e) => {
            e.stopPropagation();
            winterSub.classList.toggle('open');
            winterArrow.classList.toggle('rotated');
        };
    }

    document.querySelectorAll('.drawer-link, .drawer-sublink').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            const filter = link.getAttribute('data-filter');
            filterProductsByCategory(filter);
            closeAllDrawers();
            const prodSec = document.getElementById('productsSection');
            if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
        };
    });

    const track = document.getElementById('productsTrack');
    const homePrevBtn = document.getElementById('homePrevBtn');
    const homeNextBtn = document.getElementById('homeNextBtn');
    if (homePrevBtn && track) {
        homePrevBtn.onclick = () => {
            track.scrollBy({ left: 280, behavior: 'smooth' });
        };
    }
    if (homeNextBtn && track) {
        homeNextBtn.onclick = () => {
            track.scrollBy({ left: -280, behavior: 'smooth' });
        };
    }

    const modalPrevBtn = document.getElementById('modalPrevSlideBtn');
    const modalNextBtn = document.getElementById('modalNextSlideBtn');
    if (modalPrevBtn) {
        modalPrevBtn.onclick = () => {
            if (!currentModalProduct || !currentModalProduct.slides.length) return;
            currentSlideIndex = (currentSlideIndex - 1 + currentModalProduct.slides.length) % currentModalProduct.slides.length;
            syncModalSlideDisplay();
        };
    }
    if (modalNextBtn) {
        modalNextBtn.onclick = () => {
            if (!currentModalProduct || !currentModalProduct.slides.length) return;
            currentSlideIndex = (currentSlideIndex + 1) % currentModalProduct.slides.length;
            syncModalSlideDisplay();
        };
    }

    const weightInput = document.getElementById('modalWeightInput');
    const heightInput = document.getElementById('modalHeightInput');
    if (weightInput) weightInput.addEventListener('input', calculateSuggestedSize);
    if (heightInput) heightInput.addEventListener('input', calculateSuggestedSize);

    const qtyPlusBtn = document.getElementById('qtyPlusBtn');
    const qtyMinusBtn = document.getElementById('qtyMinusBtn');
    if (qtyPlusBtn) {
        qtyPlusBtn.onclick = () => {
            modalQty++;
            const qtyInput = document.getElementById('modalQtyInput');
            if (qtyInput) qtyInput.value = modalQty;
        };
    }
    if (qtyMinusBtn) {
        qtyMinusBtn.onclick = () => {
            if (modalQty > 1) {
                modalQty--;
                const qtyInput = document.getElementById('modalQtyInput');
                if (qtyInput) qtyInput.value = modalQty;
            }
        };
    }

    const modalAddBtn = document.getElementById('modalAddToCartBtn');
    if (modalAddBtn) {
        modalAddBtn.onclick = () => {
            if (!currentModalProduct) return;
            const chosenVariant = currentModalProduct.variants[currentVariantIndex] || currentModalProduct.variants[0];
            const height = (document.getElementById('modalHeightInput')?.value || '').trim();
            const weight = (document.getElementById('modalWeightInput')?.value || '').trim();
            const suggestedSize = (document.getElementById('modalSuggestedSizeInput')?.value || '').trim();

            addItemToCart(currentModalProduct, chosenVariant, activeModalSize, modalQty, weight, height, suggestedSize);
            const modalEl = document.getElementById('productModal');
            if (modalEl) modalEl.classList.remove('active');
        };
    }

    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn) {
        closeModalBtn.onclick = () => {
            const modalEl = document.getElementById('productModal');
            if (modalEl) modalEl.classList.remove('active');
        };
    }

    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    if (openCartBtn) openCartBtn.onclick = openCartDrawer;
    if (closeCartBtn) closeCartBtn.onclick = closeAllDrawers;
    if (overlay) overlay.onclick = closeAllDrawers;

    const sendWaBtn = document.getElementById('sendWhatsappOrderBtn');
    if (sendWaBtn) sendWaBtn.onclick = sendOrderViaWhatsApp;

    const searchContainer = document.getElementById('searchBarContainer');
    const searchInput = document.getElementById('searchInput');
    const toggleSearchBtn = document.getElementById('toggleSearchBtn');
    if (toggleSearchBtn && searchContainer && searchInput) {
        toggleSearchBtn.onclick = () => {
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) searchInput.focus();
        };
    }

    let searchTimeout;
    if (searchInput) {
        searchInput.oninput = (e) => {
            const q = e.target.value.toLowerCase().trim();
            clearTimeout(searchTimeout);
            if (!q) return;

            searchTimeout = setTimeout(() => {
                for (const prod of productsData) {
                    const prodMatch =
                        prod.name.ar.toLowerCase().includes(q) ||
                        prod.name.en.toLowerCase().includes(q) ||
                        prod.category.toLowerCase().includes(q);

                    const varIdx = prod.variants.findIndex(v =>
                        v.colorName.ar.toLowerCase().includes(q) ||
                        v.colorName.en.toLowerCase().includes(q) ||
                        (v.keywords && v.keywords.some(k => q.includes(k.toLowerCase()) || k.toLowerCase().includes(q)))
                    );

                    if (varIdx !== -1 || prodMatch) {
                        const targetIdx = varIdx !== -1 ? varIdx : 0;
                        searchInput.value = '';
                        if (searchContainer) searchContainer.classList.remove('active');
                        openProductModal(prod.id, targetIdx, false);
                        break;
                    }
                }
            }, 450);
        };
    }

    const clearSearchBtn = document.getElementById('clearSearchBtn');
    if (clearSearchBtn && searchInput && searchContainer) {
        clearSearchBtn.onclick = () => {
            searchInput.value = '';
            searchContainer.classList.remove('active');
        };
    }

    const toggleLangBtn = document.getElementById('toggleLangBtn');
    if (toggleLangBtn) {
        toggleLangBtn.onclick = () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            setText('langText', currentLang === 'ar' ? 'EN' : 'AR');
            applyLanguageTexts();
        };
    }
}

function openCartDrawer() {
    const cartDrawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('overlay');
    if (cartDrawer) cartDrawer.classList.add('active');
    if (overlay) overlay.classList.add('active');
}

function closeAllDrawers() {
    const sideDrawer = document.getElementById('sideDrawer');
    const cartDrawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('overlay');
    if (sideDrawer) sideDrawer.classList.remove('active');
    if (cartDrawer) cartDrawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}