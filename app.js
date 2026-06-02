/**
 * Pilipizza Aigues-Mortes
 * Logique Javascript - Menu interactif, Panier style Ticket de caisse, et Horaires dynamiques
 */

// Base de données du menu
const MENU_ITEMS = [
  // Classiques
  {
    id: 'margherita',
    name: 'Margherita',
    category: 'classiques',
    price: 10.00,
    description: 'Sauce tomate maison, mozzarella fior di latte, basilic frais du jardin, huile d\'olive vierge extra.',
    ingredients: 'Tomate, Mozzarella, Basilic, Huile d\'olive',
    tag: 'veggie',
    image: 'images/pizza_hero.png' // Fallback sur l\'image générée
  },
  {
    id: 'regina',
    name: 'Regina',
    category: 'classiques',
    price: 12.50,
    description: 'Sauce tomate maison, mozzarella fior di latte, jambon cuit supérieur, champignons frais de Paris sautés.',
    ingredients: 'Tomate, Mozzarella, Jambon, Champignons',
    tag: '',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'calzone',
    name: 'Calzone Classique',
    category: 'classiques',
    price: 13.00,
    description: 'Pizza soufflée traditionnelle : sauce tomate maison, mozzarella fior di latte, jambon cuit, œuf bio et champignons.',
    ingredients: 'Tomate, Mozzarella, Jambon, Champignons, Œuf',
    tag: '',
    image: 'https://images.unsplash.com/photo-1628824851008-b4b6ba55b576?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'four-cheese',
    name: '4 Fromages',
    category: 'classiques',
    price: 13.50,
    description: 'Sauce tomate maison, mozzarella fior di latte, gorgonzola AOP crémeux, taleggio fondant et copeaux de parmesan.',
    ingredients: 'Tomate, Mozzarella, Gorgonzola, Taleggio, Parmesan',
    tag: 'veggie',
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'diavola',
    name: 'Diavola',
    category: 'classiques',
    price: 13.00,
    description: 'Sauce tomate maison, mozzarella fior di latte, salame piccante italien (salami piquant) de Calabre, basilic frais.',
    ingredients: 'Tomate, Mozzarella, Salame Piccante, Basilic',
    tag: 'spicy',
    image: 'images/pizza_diavola.png'
  },

  // Spéciales
  {
    id: 'camarguaise',
    name: 'La Camarguaise',
    category: 'speciales',
    price: 15.00,
    description: 'Clin d\'œil local : sauce tomate maison, mozzarella, fines tranches de taureau séché de Camargue, olives Picholines de Nîmes, persillade maison.',
    ingredients: 'Tomate, Mozzarella, Taureau de Camargue, Olives Picholines, Persillade',
    tag: 'local',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'fruits-de-mer',
    name: 'Fruits de Mer',
    category: 'speciales',
    price: 14.50,
    description: 'Sauce tomate maison, mozzarella fior di latte, moules, crevettes, calamars, pulpe de crabe et persillade fraîche.',
    ingredients: 'Tomate, Mozzarella, Moules, Crevettes, Calamars, Persillade',
    tag: '',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'raclette',
    name: 'La Raclette',
    category: 'speciales',
    price: 13.50,
    description: 'Base crème fraîche légère, mozzarella, pommes de terre cuites au four, lardons fumés et tranches généreuses de fromage à raclette fondu.',
    ingredients: 'Crème fraîche, Mozzarella, Pommes de terre, Lardons, Raclette',
    tag: '',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'pili-pili',
    name: 'La Pili-Pili',
    category: 'speciales',
    price: 14.50,
    description: 'Sauce tomate maison, mozzarella, chorizo artisanal de pays, poivrons rouges doux marinés, piments jalapenos et huile piquante.',
    ingredients: 'Tomate, Mozzarella, Chorizo, Poivrons, Jalapenos, Huile Piquante',
    tag: 'spicy',
    image: 'https://images.unsplash.com/photo-1620374643809-b69c725d0b48?auto=format&fit=crop&q=80&w=400'
  },

  // Pâtes & Plats
  {
    id: 'lasagne',
    name: 'Lasagne Bolognese',
    category: 'pates',
    price: 14.00,
    description: 'Lasagnes artisanales fraîches gratinées au four à bois, sauce bolognaise au bœuf de pays mijotée 4h au vin rouge, béchamel crémeuse.',
    ingredients: 'Pâtes fraîches, Bolognaise maison, Béchamel, Parmesan',
    tag: '',
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'pesto-pasta',
    name: 'Pennes au Pesto',
    category: 'pates',
    price: 12.50,
    description: 'Pennes artisanales fraîches, pesto maison au basilic de pays, ail, pignons de pin torréfiés et généreux parmesan râpé AOP.',
    ingredients: 'Pennes, Pesto maison, Pignons de pin, Parmesan',
    tag: 'veggie',
    image: 'https://images.unsplash.com/photo-1621996346565-e3bb64e0be5e?auto=format&fit=crop&q=80&w=400'
  },

  // Desserts
  {
    id: 'tiramisu',
    name: 'Tiramisu Classico',
    category: 'desserts',
    price: 6.50,
    description: 'Le traditionnel dessert italien fait maison : mascarpone ultra crémeux, biscuits cuillères imbibés d\'expresso robuste et saupoudrés de cacao amer.',
    ingredients: 'Mascarpone, Biscuits, Café expresso, Cacao',
    tag: 'veggie',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'chausson-nutella',
    name: 'Chausson Nutella',
    category: 'desserts',
    price: 7.00,
    description: 'Mini-calzone sucré cuit au four à bois, fourré au Nutella coulant, saupoudré de sucre glace et d\'amandes effilées croustillantes.',
    ingredients: 'Pâte à pizza, Nutella, Amandes, Sucre glace',
    tag: 'veggie',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400'
  },

  // Boissons
  {
    id: 'biere-camargue',
    name: 'Bière de Camargue blonde',
    category: 'boissons',
    price: 4.50,
    description: 'Bière artisanale locale, brassée en Camargue à partir de riz de Camargue. Légère et rafraîchissante. (33cl)',
    ingredients: 'Alcool: 5%, Artisanale & Locale',
    tag: 'local',
    image: 'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'lambrusco',
    name: 'Lambrusco Rosso AOP',
    category: 'boissons',
    price: 16.00,
    description: 'Vin rouge pétillant italien originaire d\'Émilie-Romagne, très fruité et servi bien frais. (75cl)',
    ingredients: 'Bouteille 75cl, Pétillant rouge',
    tag: '',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'san-pellegrino',
    name: 'San Pellegrino (75cl)',
    category: 'boissons',
    price: 3.50,
    description: 'L\'eau minérale naturelle gazeuse emblématique d\'Italie, idéale pour accompagner votre pizza.',
    ingredients: 'Eau gazeuse italienne',
    tag: '',
    image: 'https://images.unsplash.com/photo-1608885898957-a599fb1698d6?auto=format&fit=crop&q=80&w=400'
  }
];

// État de l'application (Panier)
let cart = [];

// Chargement du panier depuis localStorage au démarrage
function initCart() {
  const savedCart = localStorage.getItem('pilipizza_cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      cart = [];
    }
  }
  updateCartUI();
}

// Sauvegarde du panier dans localStorage
function saveCart() {
  localStorage.setItem('pilipizza_cart', JSON.stringify(cart));
}

// Ajouter un article au panier
function addToCart(itemId) {
  const menuItem = MENU_ITEMS.find(item => item.id === itemId);
  if (!menuItem) return;

  const existingItem = cart.find(item => item.id === itemId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  
  // Animation de secousse sur l'icône du panier
  const cartBtn = document.getElementById('btn-open-cart');
  cartBtn.classList.add('shake');
  setTimeout(() => cartBtn.classList.remove('shake'), 500);

  // Optionnel : Ouvrir le panier automatiquement au premier ajout
  if (cart.length === 1 && cart[0].quantity === 1) {
    openCartDrawer();
  }
}

// Retirer/Diminuer un article du panier
function decreaseQuantity(itemId) {
  const existingItem = cart.find(item => item.id === itemId);
  if (!existingItem) return;

  if (existingItem.quantity > 1) {
    existingItem.quantity -= 1;
  } else {
    cart = cart.filter(item => item.id !== itemId);
  }

  saveCart();
  updateCartUI();
}

// Supprimer complètement un article du panier
function removeItemFromCart(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  saveCart();
  updateCartUI();
}

// Mettre à jour l'interface du panier
function updateCartUI() {
  const badge = document.getElementById('cart-count-badge');
  const receiptList = document.getElementById('receipt-items-list');
  const totalsBox = document.getElementById('receipt-totals-box');
  const subtotalEl = document.getElementById('receipt-subtotal');
  const taxEl = document.getElementById('receipt-tax');
  const totalEl = document.getElementById('receipt-total');
  
  // Nombre total d'articles
  const totalQuantity = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  badge.textContent = totalQuantity;
  badge.style.display = totalQuantity > 0 ? 'flex' : 'none';

  // Si le panier est vide
  if (cart.length === 0) {
    receiptList.innerHTML = `<div class="receipt-empty-msg">Votre panier est vide pour l'instant.<br>Parcourez notre carte et ajoutez de délicieuses pizzas !</div>`;
    totalsBox.style.display = 'none';
    return;
  }

  // Si le panier contient des articles, on construit le ticket
  totalsBox.style.display = 'flex';
  receiptList.innerHTML = '';

  let totalHT = 0;
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalHT += itemTotal;

    const itemRow = document.createElement('div');
    itemRow.className = 'receipt-item';
    itemRow.innerHTML = `
      <div class="receipt-item-row1">
        <span class="receipt-item-name">${item.name}</span>
        <span>${itemTotal.toFixed(2)} €</span>
      </div>
      <div class="receipt-item-row2">
        <span>${item.quantity} x ${item.price.toFixed(2)} €</span>
      </div>
      <div class="receipt-item-actions">
        <button class="receipt-action-btn" onclick="addToCart('${item.id}')" aria-label="Ajouter un">+ Plus</button>
        <button class="receipt-action-btn" onclick="decreaseQuantity('${item.id}')" aria-label="Retirer un">- Moins</button>
        <button class="receipt-action-btn" onclick="removeItemFromCart('${item.id}')" style="color:var(--text-muted);" aria-label="Supprimer">Supprimer</button>
      </div>
    `;
    receiptList.appendChild(itemRow);
  });

  // Calcul des taxes (TVA 10% incluse pour la restauration en France)
  const grandTotal = totalHT;
  const tax = grandTotal * 0.0909; // Formule pour extraire 10% de TVA incluse : Total * (10 / 110)
  const subtotal = grandTotal - tax;

  subtotalEl.textContent = `${subtotal.toFixed(2)} €`;
  taxEl.textContent = `${tax.toFixed(2)} €`;
  totalEl.textContent = `${grandTotal.toFixed(2)} €`;

  // Mettre à jour la date/heure sur le ticket de caisse
  updateReceiptDateTime();
}

// Mettre à jour l'horodatage sur le ticket
function updateReceiptDateTime() {
  const dateEl = document.getElementById('receipt-date-time');
  const now = new Date();
  const dateStr = now.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  if (dateEl) {
    dateEl.textContent = `Le ${dateStr} à ${timeStr}`;
  }
}

// Ouvrir/Fermer le tiroir du panier
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');

function openCartDrawer() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden'; // Empêche le défilement arrière
  updateReceiptDateTime();
}

function closeCartDrawer() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Liaison des événements pour le panier
document.getElementById('btn-open-cart').addEventListener('click', openCartDrawer);
document.getElementById('btn-close-cart').addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

// Rendu des plats de la carte
function renderMenu(categoryFilter = 'all') {
  const grid = document.getElementById('pizza-menu-grid');
  grid.innerHTML = '';

  const filteredItems = categoryFilter === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === categoryFilter);

  filteredItems.forEach(item => {
    const card = document.createElement('article');
    card.className = 'pizza-card';
    card.id = `pizza-item-${item.id}`;

    // Tag (veggie, spicy, local)
    let tagBadge = '';
    if (item.tag === 'veggie') tagBadge = '<span class="pizza-badge veggie">Végétarien</span>';
    else if (item.tag === 'spicy') tagBadge = '<span class="pizza-badge spicy">Piquant 🌶️</span>';
    else if (item.tag === 'local') tagBadge = '<span class="pizza-badge">Local de Camargue 🐂</span>';

    card.innerHTML = `
      <div class="pizza-card-img-wrapper">
        <img src="${item.image}" alt="${item.name} - Pizza artisanale à Aigues-Mortes" class="pizza-card-img" loading="lazy">
        ${tagBadge}
      </div>
      <div class="pizza-card-body">
        <div class="pizza-card-header">
          <h3 class="pizza-card-title">${item.name}</h3>
          <span class="pizza-card-price">${item.price.toFixed(2)} €</span>
        </div>
        <p class="pizza-card-desc">${item.description}</p>
        <div class="pizza-card-footer">
          <span class="pizza-ingredients-summary">${item.ingredients}</span>
          <button class="btn-add-cart" onclick="addToCart('${item.id}')" title="Ajouter au panier" aria-label="Ajouter ${item.name} au panier">
            <i data-lucide="plus"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Re-déclencher Lucide Icons pour les icônes injectées
  lucide.createIcons();
}

// Filtre de catégorie du menu
const filterButtons = document.querySelectorAll('#menu-category-filters .filter-btn');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Retirer la classe active de tous les boutons
    filterButtons.forEach(b => b.classList.remove('active'));
    // Ajouter au bouton cliqué
    btn.classList.add('active');
    // Filtrer la carte
    const category = btn.getAttribute('data-category');
    renderMenu(category);
  });
});

// Calcul de l'état d'ouverture dynamique
// Lundi, Mercredi, Jeudi, Vendredi : 18:00 – 22:00
// Samedi et Dimanche : 17:00 – 22:00
// Mardi : Fermé
function checkRestaurantStatus() {
  const statusBadge = document.getElementById('restaurant-status');
  const statusText = document.getElementById('status-text');
  
  if (!statusBadge || !statusText) return;

  const now = new Date();
  const day = now.getDay(); // 0: Dimanche, 1: Lundi, 2: Mardi, ..., 6: Samedi
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeInMinutes = hour * 60 + minute; // Heure actuelle convertie en minutes depuis minuit

  let isOpen = false;

  if (day === 2) {
    // Mardi : Fermé
    isOpen = false;
  } else if (day === 6 || day === 0) {
    // Samedi (6) & Dimanche (0) : 17h00 à 22h00
    const openTime = 17 * 60; // 1020 minutes
    const closeTime = 22 * 60; // 1320 minutes
    if (timeInMinutes >= openTime && timeInMinutes < closeTime) {
      isOpen = true;
    }
  } else {
    // Lundi, Mercredi, Jeudi, Vendredi : 18h00 à 22h00
    const openTime = 18 * 60; // 1080 minutes
    const closeTime = 22 * 60; // 1320 minutes
    if (timeInMinutes >= openTime && timeInMinutes < closeTime) {
      isOpen = true;
    }
  }

  if (isOpen) {
    statusBadge.className = 'status-badge open';
    statusText.textContent = 'Ouvert (Prise de commande)';
  } else {
    statusBadge.className = 'status-badge closed';
    statusText.textContent = 'Fermé actuellement';
  }
}

// Menu de navigation mobile (Hamburger)
const hamburger = document.getElementById('hamburger-menu');
const navMenuList = document.getElementById('nav-menu-list');

if (hamburger && navMenuList) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenuList.classList.toggle('active');
  });

  // Fermer le menu mobile lors d'un clic sur un lien
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenuList.classList.remove('active');
    });
  });
}

// Effet de scroll sur l'en-tête (Navbar)
window.addEventListener('scroll', () => {
  const header = document.getElementById('main-header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Animations d'apparition au défilement (Scroll Reveal)
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(reveal => {
    const windowHeight = window.innerHeight;
    const elementTop = reveal.getBoundingClientRect().top;
    const elementVisible = 100; // Marge pour déclencher l'apparition

    if (elementTop < windowHeight - elementVisible) {
      reveal.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);

// Démarrage
document.addEventListener('DOMContentLoaded', () => {
  // Initialiser les icônes
  lucide.createIcons();
  
  // Initialiser le panier
  initCart();
  
  // Rendre le menu initial
  renderMenu('all');
  
  // Calculer l'état d'ouverture et relancer toutes les minutes
  checkRestaurantStatus();
  setInterval(checkRestaurantStatus, 60000);
  
  // Déclencher le premier scroll reveal pour les éléments visibles immédiatement
  setTimeout(revealOnScroll, 100);
});

// Exposer les fonctions d'ajout/suppression globales pour les événements inline onclick
window.addToCart = addToCart;
window.decreaseQuantity = decreaseQuantity;
window.removeItemFromCart = removeItemFromCart;
