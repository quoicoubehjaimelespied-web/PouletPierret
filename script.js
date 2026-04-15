/* ═══════════════════════════════════════════════
   PouletPierret – JavaScript
═══════════════════════════════════════════════ */

/* ─── NAVIGATION PAR ONGLETS ─── */
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const target = document.getElementById('tab-' + tabId);
  if (target) target.classList.add('active');
  const link = document.querySelector(`[data-tab="${tabId}"]`);
  if (link) link.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Fermer menu mobile
  document.querySelector('#main-header nav ul').classList.remove('open');
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    switchTab(link.dataset.tab);
  });
});

document.getElementById('burger').addEventListener('click', () => {
  document.querySelector('#main-header nav ul').classList.toggle('open');
});


/* ─── MENU – FILTRES PAR CATÉGORIE ─── */
document.querySelectorAll('.menu-cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.menu-cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.menu-card').forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


/* ─── EMPLACEMENTS PAR JOUR ─── */
const LOCATIONS = {
  1: [ // Lundi
    { name: 'Marché de la Place Centrale', address: 'Place de la République, 75001', time: '11h30 – 13h30', note: 'Stand sous les halles couvertes. Parking gratuit à proximité.' },
    { name: 'Quartier des Tilleuls', address: 'Rue des Tilleuls (devant le boulanger), 75012', time: '18h00 – 20h00', note: 'Arrêt habituel du soir. Commandez avant 17h pour réserver.' }
  ],
  2: [ // Mardi
    { name: 'Parking du Leclerc', address: 'Zone commerciale Est, Avenue du Commerce, 75015', time: '11h00 – 13h00', note: 'Accès facile, grande disponibilité de places.' },
    { name: 'Rue Principale', address: 'Devant la pharmacie, Rue Principale 45, 75008', time: '18h30 – 20h30', note: 'Emplacement fixe tous les mardis soir.' }
  ],
  3: [ // Mercredi
    { name: 'École des Acacias', address: 'Parvis de l\'école, Rue des Acacias, 75016', time: '11h45 – 13h15', note: 'Idéal pour les familles à la sortie de la cantine.' },
    { name: 'Place du Vieux Moulin', address: 'Place du Vieux Moulin, 75009', time: '17h30 – 19h30', note: 'Marché bio le mercredi – ambiance conviviale garantie !' }
  ],
  4: [ // Jeudi
    { name: 'Marché du Jeudi Matin', address: 'Esplanade des Fêtes, 75011', time: '10h30 – 13h30', note: 'Grand marché en plein air. Venez tôt pour les meilleures pièces.' },
    { name: 'Résidence Les Chênes', address: 'Entrée principale, Avenue des Chênes, 75014', time: '18h00 – 19h30', note: 'Service livraison à domicile possible sur cette tournée.' }
  ],
  5: [ // Vendredi
    { name: 'Marché du Vendredi', address: 'Place du Marché, Rue Victor Hugo, 75006', time: '11h00 – 14h00', note: 'Notre plus grande présence de la semaine ! Promotions formules famille.' },
    { name: 'Centre Sportif', address: 'Parking du stade municipal, 75013', time: '18h00 – 20h00', note: 'Pour les sportifs du soir – poulet rôti après le foot !' }
  ],
  6: [ // Samedi
    { name: 'Grand Marché Couvert', address: 'Halle des Marchés, Boulevard Central, 75003', time: '09h00 – 14h00', note: 'Notre journée phare ! Commandez à l\'avance pour les formules groupes.' },
    { name: 'Fête de Quartier (si événement)', address: 'Voir programme municipal', time: '16h00 – 20h00', note: 'Présence variable selon les événements. Suivez nos réseaux sociaux.' }
  ],
  0: [ // Dimanche
    { name: 'Marché Dominical Bio', address: 'Parc Municipal, Allée des Jardins, 75007', time: '09h30 – 13h00', note: 'Le dimanche c\'est famille ! Formule spéciale dimanche avec gratin offert.' },
    { name: 'REPOS / Commandes spéciales', address: '', time: '', note: 'Dimanche après-midi en famille. Pour les événements privés, contactez-nous.', closed: true }
  ]
};

const DAY_NAMES = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
let currentDay = new Date().getDay();

function renderLocations(day) {
  const locs = LOCATIONS[day] || [];
  const display = document.getElementById('locations-display');
  display.innerHTML = '';

  if (locs.length === 0) {
    display.innerHTML = '<p style="text-align:center;color:#888">Pas d\'emplacement ce jour.</p>';
    return;
  }

  locs.forEach(loc => {
    const div = document.createElement('div');
    div.className = 'location-bubble' + (loc.closed ? ' closed' : '');
    div.innerHTML = `
      <div class="bubble-time ${loc.closed ? 'closed-tag' : ''}">${loc.closed ? 'Fermé / Sur commande' : loc.time}</div>
      <h3>${loc.name}</h3>
      ${loc.address ? `<p class="loc-address"><i class="fa fa-map-marker-alt" style="color:var(--orange);margin-right:.4rem"></i>${loc.address}</p>` : ''}
      ${loc.note ? `<div class="loc-note">${loc.note}</div>` : ''}
    `;
    display.appendChild(div);
  });
}

function setActiveDay(day) {
  currentDay = day;
  document.querySelectorAll('.day-tab').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.day) === day) btn.classList.add('active');
  });
  renderLocations(day);
}

document.querySelectorAll('.day-tab').forEach(btn => {
  const today = new Date().getDay();
  if (parseInt(btn.dataset.day) === today) btn.classList.add('today');
  btn.addEventListener('click', () => setActiveDay(parseInt(btn.dataset.day)));
});

document.getElementById('prev-day').addEventListener('click', () => {
  const days = [1,2,3,4,5,6,0];
  const idx = days.indexOf(currentDay);
  setActiveDay(days[(idx - 1 + days.length) % days.length]);
});

document.getElementById('next-day').addEventListener('click', () => {
  const days = [1,2,3,4,5,6,0];
  const idx = days.indexOf(currentDay);
  setActiveDay(days[(idx + 1) % days.length]);
});

// Init : jour actuel
setActiveDay(currentDay);


/* ─── AVIS ─── */
let reviews = [
  { name: 'Sophie M.', date: '2024-03-15', rating: 5, comment: 'Un délice absolu ! Le poulet était parfaitement rôti, la peau croustillante et la chair juteuse. Les pommes de terre fondantes. Je recommande à 100 % !' },
  { name: 'Thomas B.', date: '2024-03-10', rating: 5, comment: 'Meilleur poulet rôti du marché, sans hésitation. Pierret est toujours souriant et de bon conseil. La formule famille est un très bon rapport qualité/prix.' },
  { name: 'Isabelle R.', date: '2024-03-02', rating: 4, comment: 'Très bon produit, viande de qualité et marinade bien parfumée. J\'aurais aimé un peu plus de pommes de terre mais c\'est vraiment pinailleur. À refaire !' },
  { name: 'Marc D.', date: '2024-02-20', rating: 5, comment: 'On commande en ligne chaque vendredi maintenant, c\'est devenu notre rituel familial. Toujours aussi bon, toujours aussi chaud à la remise. Merci Pierret !' },
  { name: 'Lucie F.', date: '2024-02-14', rating: 4, comment: 'Poulet citron-romarin exceptionnel. La sauce harissa maison est parfaite. Seul bémol : parfois beaucoup de monde au stand, mais ça vaut l\'attente !' },
  { name: 'Jean-Paul K.', date: '2024-02-05', rating: 5, comment: 'J\'avais commandé pour un événement de 20 personnes. Tout le monde s\'est régalé ! Pierret a géré la commande avec professionnalisme. Bravo !' },
  { name: 'Nathalie V.', date: '2024-01-28', rating: 5, comment: 'Produits frais, traçabilité exemplaire, goût authentique. On sent vraiment la différence avec un poulet industriel. C\'est du vrai travail artisanal.' },
  { name: 'Antoine L.', date: '2024-01-15', rating: 4, comment: 'Très satisfait de ma première commande en ligne. Le système de paiement est simple et la confirmation arrive rapidement. Le poulet était au rendez-vous !' },
  { name: 'Céline T.', date: '2024-01-08', rating: 5, comment: 'Un rôtisseur passionné qui aime son métier, ça se goûte ! Les enfants adorent, et je sais ce que je leur donne à manger. Continuez comme ça !' },
  { name: 'Robert G.', date: '2023-12-24', rating: 3, comment: 'Bon poulet mais j\'ai dû attendre 20 minutes de plus que prévu un samedi. Je comprends que ça peut arriver, mais un message de prévenance aurait été apprécié.' },
  { name: 'Elodie M.', date: '2023-12-10', rating: 5, comment: 'Le poulet épicé est une révélation ! Parfaitement dosé, pas trop fort mais bien présent. Avec l\'aïoli maison, c\'est une tuerie. Je suis conquise !' },
  { name: 'Pierre H.', date: '2023-11-30', rating: 5, comment: 'Je suis client depuis 5 ans. La qualité n\'a jamais baissé. C\'est rare dans la restauration de rue. Chapeau Pierret !' }
];

function renderStars(n, max = 5) {
  return Array.from({length: max}, (_, i) => `<span style="color:${i < n ? 'var(--gold)' : '#ddd'}">★</span>`).join('');
}

function computeStats() {
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / (reviews.length || 1);
  const counts = [0,0,0,0,0];
  reviews.forEach(r => counts[r.rating - 1]++);
  return { avg: avg.toFixed(1), counts };
}

function renderReviews() {
  const { avg, counts } = computeStats();
  document.getElementById('avg-rating').textContent = avg;
  document.getElementById('avg-stars').innerHTML = renderStars(Math.round(avg));
  document.getElementById('review-count').textContent = reviews.length + ' avis';

  // Barres de notation
  const barsEl = document.getElementById('rating-bars');
  barsEl.innerHTML = '';
  for (let i = 5; i >= 1; i--) {
    const pct = reviews.length ? Math.round(counts[i - 1] / reviews.length * 100) : 0;
    barsEl.innerHTML += `
      <div class="rating-bar-row">
        <span>${i}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <span>${counts[i-1]}</span>
      </div>`;
  }

  // Liste des avis
  const list = document.getElementById('reviews-list');
  list.innerHTML = reviews.map(r => `
    <div class="review-item">
      <div class="review-header">
        <div>
          <div class="review-author">${r.name}</div>
          <div class="review-stars">${renderStars(r.rating)}</div>
        </div>
        <div class="review-date">${formatDate(r.date)}</div>
      </div>
      <div class="review-text">${r.comment}</div>
    </div>
  `).join('');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Star picker
let selectedRating = 0;
document.querySelectorAll('.star-pick').forEach(star => {
  star.addEventListener('mouseenter', () => {
    const val = parseInt(star.dataset.val);
    document.querySelectorAll('.star-pick').forEach((s, i) => {
      s.classList.toggle('hover', i < val);
    });
  });
  star.addEventListener('mouseleave', () => {
    document.querySelectorAll('.star-pick').forEach((s, i) => {
      s.classList.toggle('hover', i < selectedRating);
    });
  });
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.val);
    document.getElementById('rev-rating').value = selectedRating;
    document.querySelectorAll('.star-pick').forEach((s, i) => {
      s.classList.toggle('active', i < selectedRating);
      s.classList.remove('hover');
    });
  });
});

document.getElementById('review-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('rev-name').value.trim();
  const date = document.getElementById('rev-date').value;
  const rating = parseInt(document.getElementById('rev-rating').value);
  const comment = document.getElementById('rev-comment').value.trim();

  if (!name) { showToast('Veuillez entrer votre prénom.', 'error'); return; }
  if (!rating) { showToast('Veuillez sélectionner une note.', 'error'); return; }
  if (!comment) { showToast('Veuillez écrire un commentaire.', 'error'); return; }

  reviews.unshift({ name, date: date || new Date().toISOString().split('T')[0], rating, comment });
  renderReviews();

  // Reset
  document.getElementById('review-form').reset();
  selectedRating = 0;
  document.getElementById('rev-rating').value = 0;
  document.querySelectorAll('.star-pick').forEach(s => s.classList.remove('active', 'hover'));

  showToast('Merci pour votre avis ! Il est maintenant publié. ✓', 'success');
});

renderReviews();


/* ─── COMMANDE EN LIGNE ─── */
const PRODUCTS = [
  { id: 'p1', emoji: '🍗', name: 'Poulet Entier', desc: 'Fermier, herbes & ail', price: 14.90, cat: 'Volaille' },
  { id: 'p2', emoji: '🍗', name: 'Poulet Citron-Romarin', desc: 'Marinade provençale', price: 16.90, cat: 'Volaille' },
  { id: 'p3', emoji: '🌶️', name: 'Poulet Épicé', desc: 'Paprika fumé & cumin', price: 16.90, cat: 'Volaille' },
  { id: 'p4', emoji: '🍖', name: 'Demi-Poulet', desc: 'Idéal pour 1 personne', price: 8.50, cat: 'Volaille' },
  { id: 'p5', emoji: '🦴', name: 'Cuisse de Poulet', desc: 'Peau croustillante', price: 4.50, cat: 'Volaille' },
  { id: 'p6', emoji: '🍽️', name: 'Formule Solo', desc: '½ poulet + PDT + sauce', price: 12.00, cat: 'Formule' },
  { id: 'p7', emoji: '👨‍👩‍👧', name: 'Formule Famille', desc: '2 poulets + 4 PDT + 2 sauces + salade', price: 52.00, cat: 'Formule' },
  { id: 'p8', emoji: '🎉', name: 'Formule Groupe', desc: '5 poulets + 10 PDT + sauces + salades', price: 120.00, cat: 'Formule' },
  { id: 'p9', emoji: '🥔', name: 'Pommes de Terre Rôties', desc: 'Portion individuelle ~300g', price: 3.50, cat: 'Accompagnement' },
  { id: 'p10', emoji: '🥣', name: 'Sauce Jus de Rôti', desc: 'Déglacé au vin blanc', price: 1.00, cat: 'Sauce' },
  { id: 'p11', emoji: '🧄', name: 'Aïoli Maison', desc: 'Préparé le jour même', price: 1.50, cat: 'Sauce' },
];

let cart = {};
let deliveryFee = 0;

function renderOrderItems() {
  const container = document.getElementById('order-items-list');
  container.innerHTML = '';
  PRODUCTS.forEach(p => {
    const qty = cart[p.id] || 0;
    const div = document.createElement('div');
    div.className = 'order-item';
    div.innerHTML = `
      <div class="oi-emoji">${p.emoji}</div>
      <div class="oi-info">
        <h4>${p.name}</h4>
        <span>${p.desc} — <strong style="color:var(--orange)">${p.price.toFixed(2)} €</strong></span>
        <br/><small style="color:#aaa;font-size:.78rem">${p.cat}</small>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="changeQty('${p.id}',-1)">−</button>
        <span class="qty-val" id="qty-${p.id}">${qty}</span>
        <button class="qty-btn" onclick="changeQty('${p.id}',1)">+</button>
      </div>
      <div class="oi-price">${(p.price * qty).toFixed(2)} €</div>
    `;
    container.appendChild(div);
  });
  updateRecap();
}

function changeQty(id, delta) {
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  const qtyEl = document.getElementById('qty-' + id);
  if (qtyEl) qtyEl.textContent = cart[id];

  // Mettre à jour le prix de la ligne
  const p = PRODUCTS.find(x => x.id === id);
  const itemEl = qtyEl?.closest('.order-item');
  if (itemEl) {
    itemEl.querySelector('.oi-price').textContent = (p.price * cart[id]).toFixed(2) + ' €';
  }
  updateRecap();
}

function getTotal() {
  return PRODUCTS.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0) + deliveryFee;
}

function updateRecap() {
  const lines = document.getElementById('recap-lines');
  const items = PRODUCTS.filter(p => cart[p.id] > 0);
  lines.innerHTML = items.length
    ? items.map(p => `<div class="recap-line"><span>${p.name} × ${cart[p.id]}</span><span>${(p.price * cart[p.id]).toFixed(2)} €</span></div>`).join('')
    : '<p style="color:#aaa;font-size:.88rem;padding:.5rem 0">Aucun article sélectionné.</p>';

  if (deliveryFee > 0) {
    lines.innerHTML += `<div class="recap-line"><span>Livraison à domicile</span><span>${deliveryFee.toFixed(2)} €</span></div>`;
  }

  const total = getTotal();
  const deposit = total / 2;
  document.getElementById('recap-total').textContent = total.toFixed(2) + ' €';
  document.getElementById('recap-deposit').textContent = deposit.toFixed(2) + ' €';
  document.getElementById('pay-amount').textContent = deposit.toFixed(2) + ' €';
}

// Livraison
document.querySelectorAll('[name="pickup-mode"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const isAddress = radio.value === 'address';
    document.getElementById('address-fields').classList.toggle('hidden', !isAddress);
    deliveryFee = isAddress ? 2 : 0;
    updateRecap();
  });
});

// Format carte
document.getElementById('card-number')?.addEventListener('input', function() {
  this.value = this.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().substring(0,19);
});
document.getElementById('card-expiry')?.addEventListener('input', function() {
  this.value = this.value.replace(/\D/g,'').replace(/^(\d{2})(\d)/,'$1/$2').substring(0,5);
});

// Navigation commande
function orderNextStep(step) {
  // Validation
  if (step === 2) {
    const total = getTotal();
    if (total <= 0) { showToast('Veuillez sélectionner au moins un produit.', 'error'); return; }
  }
  if (step === 3) {
    const form = document.getElementById('delivery-form');
    const fields = ['del-firstname','del-lastname','del-email','del-phone','del-date','del-time'];
    for (const id of fields) {
      if (!document.getElementById(id).value.trim()) {
        showToast('Veuillez remplir tous les champs obligatoires.', 'error');
        document.getElementById(id).focus();
        return;
      }
    }
    renderFinalRecap();
  }

  // Mise à jour des étapes
  document.querySelectorAll('.step').forEach(s => {
    const sNum = parseInt(s.dataset.step);
    s.classList.remove('active','done');
    if (sNum === step) s.classList.add('active');
    else if (sNum < step) s.classList.add('done');
  });

  document.querySelectorAll('.order-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById('order-step-' + step)?.classList.remove('hidden');
  window.scrollTo({ top: document.getElementById('tab-commander').offsetTop, behavior: 'smooth' });
}

function renderFinalRecap() {
  const items = PRODUCTS.filter(p => cart[p.id] > 0);
  const total = getTotal();
  const deposit = total / 2;
  const el = document.getElementById('order-final-recap');
  el.innerHTML = `
    ${items.map(p => `<div class="fr-line"><span>${p.name} × ${cart[p.id]}</span><span>${(p.price*cart[p.id]).toFixed(2)} €</span></div>`).join('')}
    ${deliveryFee > 0 ? `<div class="fr-line"><span>Livraison</span><span>${deliveryFee.toFixed(2)} €</span></div>` : ''}
    <div class="fr-line fr-total"><span>Acompte à régler (50 %)</span><span>${deposit.toFixed(2)} €</span></div>
    <div class="fr-line" style="color:#888;font-size:.85rem"><span>Solde à régler au retrait</span><span>${deposit.toFixed(2)} €</span></div>
  `;
}

function processPayment() {
  const cardName   = document.getElementById('card-name').value.trim();
  const cardNumber = document.getElementById('card-number').value.trim();
  const cardExpiry = document.getElementById('card-expiry').value.trim();
  const cardCvv    = document.getElementById('card-cvv').value.trim();

  if (!cardName || !cardNumber || !cardExpiry || !cardCvv) {
    showToast('Veuillez remplir toutes les informations de carte.', 'error');
    return;
  }
  if (cardNumber.replace(/\s/g,'').length < 16) {
    showToast('Numéro de carte invalide.', 'error');
    return;
  }
  if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
    showToast('Date d\'expiration invalide (MM/AA).', 'error');
    return;
  }
  if (cardCvv.length < 3) {
    showToast('CVV invalide.', 'error');
    return;
  }

  // Simulation du traitement
  const btn = document.getElementById('pay-btn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Traitement en cours...';

  setTimeout(() => {
    showConfirmation();
  }, 2000);
}

function showConfirmation() {
  const firstname = document.getElementById('del-firstname').value;
  const lastname  = document.getElementById('del-lastname').value;
  const email     = document.getElementById('del-email').value;
  const date      = document.getElementById('del-date').value;
  const time      = document.getElementById('del-time').value;
  const mode      = document.querySelector('[name="pickup-mode"]:checked').value;
  const total     = getTotal();
  const deposit   = total / 2;
  const orderNum  = 'PP-' + Date.now().toString().slice(-6);

  document.getElementById('confirm-text').textContent =
    `Merci ${firstname} ! Votre commande ${orderNum} a été confirmée.`;

  document.getElementById('confirm-details').innerHTML = `
    <div><span>N° commande</span><strong>${orderNum}</strong></div>
    <div><span>Nom</span><span>${firstname} ${lastname}</span></div>
    <div><span>Email</span><span>${email}</span></div>
    <div><span>Date</span><span>${formatDate(date)} à ${time}</span></div>
    <div><span>Mode</span><span>${mode === 'address' ? 'Livraison à domicile' : 'Retrait sur emplacement'}</span></div>
    <div><span>Acompte payé</span><strong style="color:var(--green)">${deposit.toFixed(2)} €</strong></div>
    <div><span>Solde au retrait</span><span>${deposit.toFixed(2)} €</span></div>
  `;

  orderNextStep(4);
  showToast('Paiement accepté ! Votre commande est confirmée. ✓', 'success');
}

function resetOrder() {
  cart = {};
  deliveryFee = 0;
  renderOrderItems();
  orderNextStep(1);
  document.getElementById('delivery-form').reset();
  document.getElementById('address-fields').classList.add('hidden');
  document.getElementById('card-name').value = '';
  document.getElementById('card-number').value = '';
  document.getElementById('card-expiry').value = '';
  document.getElementById('card-cvv').value = '';
  const btn = document.getElementById('pay-btn');
  if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa fa-lock"></i> Payer l\'acompte — <span id="pay-amount">0,00 €</span>'; }
}

// Initialiser date minimum = demain
const delDate = document.getElementById('del-date');
if (delDate) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  delDate.min = tomorrow.toISOString().split('T')[0];
}

const revDate = document.getElementById('rev-date');
if (revDate) {
  revDate.max = new Date().toISOString().split('T')[0];
}

renderOrderItems();


/* ─── TOAST ─── */
let toastTimer;
function showToast(msg, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.className = 'show ' + type;
  toast.innerHTML = `<i class="fa ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${msg}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 3500);
}
