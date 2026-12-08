// Replace these sample values with verified client data
const P = { name: "Totorest Toddler Pillow", price: 1500, stock: true };
const SHIP = {
  nairobi: ["Delivery within Nairobi", 250],
  county: ["Courier to other counties", 400],
  pickup: ["Pick-up point (location to be confirmed)", 0],
};
const $ = (s) => document.querySelector(s),
  app = $("#app");
const kes = (n) => "KES " + n.toLocaleString("en-KE");
const sample = '<span class="tag">sample</span>',
  tbc = '<span class="tag">to be confirmed</span>';
let cart = 0,
  ship = "nairobi",
  view = 0,
  qty = 1,
  order = null,
  form = {};
try {
  cart = Math.max(0, Math.min(20, +localStorage.getItem("tr_cart") || 0));
} catch (e) {}
const track = (event, data = {}) =>
  (window.dataLayer = window.dataLayer || []).push({ event, ...data });
const save = () => {
  try {
    localStorage.setItem("tr_cart", cart);
    localStorage.setItem("tr_towels", towels);
  } catch (e) {}
  $("#count").textContent = cart + towels;
};
const toast = (m) => {
  const t = $("#toast");
  t.textContent = m;
  t.hidden = false;
  clearTimeout(t.t);
  t.t = setTimeout(() => (t.hidden = true), 2600);
};

const VIEWS = ["Front view", "Angled view", "Side profile", "In the bedroom", "Fabric close-up"];
// Add Totorest's own photos here (data: URIs or file paths), in the same order as VIEWS
const PHOTOS = ["", "", "", "", ""];
function art(i, label) {
  const pillow = (x, y, s, r = 0, h = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${s * h})"><path d="M-130-65Q0-85 130-65Q150 0 130 65Q0 85-130 65Q-150 0-130-65Z" fill="#fff" stroke="#8d9acb" stroke-width="3"/><path d="M-112-50Q0-65 112-50Q127 0 112 50Q0 65-112 50Q-127 0-112-50Z" fill="none" stroke="#c3cbe8" stroke-width="2" stroke-dasharray="6 6"/></g>`;
  const s = [
    pillow(200, 150, 1.15),
    pillow(200, 155, 1.1, -14, 0.8),
    pillow(200, 160, 1.2, 0, 0.35),
    `<circle cx="320" cy="60" r="30" fill="#f5b83d"/><circle cx="308" cy="50" r="26" fill="#c7d2f4"/><rect x="40" y="110" width="320" height="130" rx="30" fill="#7f8fc9"/><rect x="25" y="200" width="350" height="80" rx="18" fill="#f5b83d"/>${pillow(200, 180, 0.75)}`,
    pillow(290, 230, 2.4, -8),
  ][i];
  if (PHOTOS[i])
    return `<div class="ph"><img src="${PHOTOS[i]}" alt="${P.name}: ${VIEWS[i].toLowerCase()}"></div>`;
  return `<div class="ph"><svg viewBox="0 0 400 300" role="img" aria-label="Illustration: ${VIEWS[i]}">${s}</svg><small>${label || "Placeholder: " + VIEWS[i].toLowerCase() + " photo"}</small></div>`;
}
// Temporary Unsplash photos. Replace with Totorest's own before launch.
const STOCK = {
  hero: ["1745151547136-07cff66d124e", "Aleksandra Dementeva"],
  story: ["1627890335961-a8ac43b0f06a", "Claudio Schwarz"],
  kenya: ["1752145410815-fbfbd1425525", "Maryna Yanul"],
};
const IMG = { kenya: "images/bedroom-floral.jpg", hero: "images/childs-room.jpg" };
IMG.story = IMG.hero;
STOCK.story = STOCK.hero;
const stock = (k) =>
  `<div class="ph"><img src="${IMG[k]}" alt="Temporary stock photo of a bedroom" onerror="this.parentNode.outerHTML=art(3)"><small>Temporary stock photo: ${STOCK[k][1]} / Unsplash</small></div>`;
// Towel: sample name and price until the client confirms
const T = { name: "Totorest Kids Bath Towel", price: 1200 };
let towels = 0;
try {
  towels = Math.max(0, Math.min(20, +localStorage.getItem("tr_towels") || 0));
} catch (e) {}
const items = () => cart + towels,
  subtotal = () => cart * P.price + towels * T.price;
const TP = [
  "images/towel-children-playing.jpg",
  "images/towel-child-cape.jpg",
  "images/towel-hooded-pink.jpg",
  "images/towel-hooded-blue.jpg",
  "images/towel-stack.jpg",
];
let tview = 0;
const towelArt = (i = 0) =>
  `<div class="ph sq"><img src="${TP[i]}" alt="Kids bath towel, photo ${i + 1}"></div>`;
const towelCard = () =>
  `<div class="two"><a href="#towel" aria-label="View ${T.name}">${towelArt()}</a><div><h2>${T.name}</h2><p>For drying off and wrapping up after bath time. Style, size and fabric ${tbc}</p><p class="price">${kes(T.price)} ${sample}</p><div class="row"><button class="btn pri" data-act="addtowel">Add to Cart</button><a class="btn" href="#towel">View details</a></div></div></div>`;
const line = (art, p, n, k) =>
  n
    ? `<div class="item">${art}<div><b>${p.name}</b><br>${kes(p.price)} ${sample}</div><span class="qty" style="margin-left:auto"><button data-act="c" data-k="${k}" data-d="-1" aria-label="Decrease ${p.name}">−</button><b>${n}</b><button data-act="c" data-k="${k}" data-d="1" aria-label="Increase ${p.name}">+</button></span><button class="btn" data-act="remove" data-k="${k}">Remove</button></div>`
    : "";
const FAQ = [
  [
    "What age is the pillow for?",
    "Pillows are not safe for babies under 12 months. The minimum age for this pillow will be confirmed before launch. If you are unsure whether your child is ready, ask your paediatrician.",
  ],
  ["What size is it?", "Final dimensions will be published once verified."],
  [
    "What is it made of?",
    "It is developed with local foam and fabric manufacturers. Exact materials will be listed once confirmed.",
  ],
  [
    "How do I wash it?",
    "Washing instructions will follow the manufacturer's tested care guidance.",
  ],
  [
    "Where do you deliver?",
    "We are starting in Kenya. Coverage, charges and timelines are being confirmed.",
  ],
  ["How can I pay?", "M-Pesa or card, processed securely through Pesapal."],
];
const TFAQ = [
  ["What ages are the towels for?", "Sizes and suggested ages will be listed once confirmed."],
  ["What are the towels made of?", "Fabric details will be listed once confirmed."],
  [
    "How do I wash a towel?",
    "Follow the care label. Full washing guidance will be added once confirmed.",
  ],
  ["Which designs are available?", "Designs and colours will be listed once stock is confirmed."],
];
const towelFaqs = () =>
  TFAQ.map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
const faqs = (n) =>
  FAQ.slice(0, n)
    .map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`)
    .join("");
const sec = (h, cls = "") => `<section class="${cls}"><div class="w">${h}</div></section>`;
const reviews = `<h2>Parent reviews</h2><div class="box"><p><b>No reviews yet.</b> Reviews from verified buyers will appear here once orders begin.</p></div>`;
const storyShort = `<h2>It started with restless nights</h2><p>In 2018, a young couple were struggling with their toddler's uncomfortable nights. After consulting specialists and trying different things, they were advised to look at the pillow. A customised one made a noticeable difference to their child's comfort.</p><p>When they went to buy another, they couldn't find it.</p>`;
const pillowPhoto = () =>
  `<div class="ph"><img src="images/pillow-temporary.jpg" alt="Temporary stock photo of a pillow"><small>Temporary stock photo, not the Totorest pillow</small></div>`;
const productCard = () =>
  `<div class="two"><a href="#product" aria-label="View ${P.name}">${pillowPhoto()}</a><div><h2>${P.name}</h2><p>A pillow sized with toddlers in mind, developed in Kenya with local foam and fabric manufacturers.</p><p class="price">${kes(P.price)} ${sample}</p><div class="row"><button class="btn pri" data-act="add1">Add to Cart</button><a class="btn" href="#product">View details</a></div></div></div>`;

const policy = (title, items) =>
  sec(
    `<h1>${title}</h1><p><span class="tag">Draft for legal review before launch</span></p>${items.map((i) => `<h3>${i[0]}</h3><p>${i[1]}</p>`).join("")}`,
  );

const pages = {
  home: () =>
    sec(
      `<div class="two"><div><h1>Comfort for Little Ones. Peace of Mind for Parents.</h1><p>Toddler pillows for bedtime and kids' towels for bath time, chosen with little ones' comfort and parents' peace of mind in mind.</p><div class="row"><a class="btn pri" href="#product">Shop Toddler Pillows</a><a class="btn pri" href="#towel">Shop Bath Towels</a><a class="btn" href="#story">Our Story</a></div></div><a href="#towel" aria-label="View kids bath towels">${towelArt(0)}</a></div>`,
      "soft",
    ) +
    sec(productCard()) +
    sec(towelCard()) +
    sec(
      `<h2>Why Totorest</h2><div class="three"><div class="box"><h3>Born from a real need</h3><p>Created by parents who could not find a suitable pillow again.</p></div><div class="box"><h3>Developed in Kenya</h3><p>Made after consulting local foam and fabric manufacturers.</p></div><div class="box"><h3>Bedtime and bath time</h3><p>Toddler pillows and kids' bath towels in one shop.</p></div><div class="box"><h3>Easy to buy</h3><p>Prices in shillings, with M-Pesa or card at checkout.</p></div></div>`,
      "soft",
    ) +
    sec(
      `<div class="two">${stock("story")}<div>${storyShort}<a class="btn" href="#story">Read our story</a></div></div>`,
    ) +
    sec(reviews, "soft") +
    sec(
      `<h2>Questions parents ask</h2>${faqs(4)}<p style="margin-top:16px"><a href="#faq">See all FAQs</a></p>`,
    ),
  shop: () =>
    sec(
      `<h1>Shop</h1><p class="mute">Toddler pillows and kids' bath towels.</p>${productCard()}<div style="height:40px"></div>${towelCard()}`,
    ),
  towel: () =>
    `<div class="w crumb"><a href="#home">Home</a> / <a href="#shop">Shop</a> / ${T.name}</div>` +
    sec(
      `<div class="two top"><div>${towelArt(tview)}<div class="thumbs">${TP.map((u, i) => `<button data-act="tview" data-i="${i}" aria-pressed="${i == tview}" aria-label="Towel photo ${i + 1}">${towelArt(i)}</button>`).join("")}</div><p class="mute" style="margin-top:8px">Designs and colours shown are to be confirmed.</p></div><div><h1>${T.name}</h1><p class="price">${kes(T.price)} ${sample}</p><p>A bath towel for little ones, for drying off and wrapping up after bath time.</p><div class="row"><button class="btn pri" data-act="addtowel">Add to Cart</button><button class="btn" data-act="buytowel">Buy Now</button></div><table style="margin-top:20px"><tr><td>Fabric</td><td>${tbc}</td></tr><tr><td>Size and age range</td><td>${tbc}</td></tr><tr><td>Colours</td><td>${tbc}</td></tr><tr><td>Washing</td><td>${tbc}</td></tr></table></div></div>`,
    ) +
    sec(
      `<h2>Bath time with your little one</h2><div class="three"><div class="box"><h3>Before the bath</h3><p>Keep the towel within arm's reach, so you never need to step away.</p></div><div class="box"><h3>Stay close</h3><p>Never leave a child alone in or near water, even for a moment.</p></div><div class="box"><h3>After use</h3><p>Hang the towel to dry. Washing instructions ${tbc}</p></div></div>`,
      "soft",
    ) +
    sec(`<h2>Towel questions</h2>${towelFaqs()}`),
  product: () =>
    `<div class="w crumb"><a href="#home">Home</a> / <a href="#shop">Shop</a> / ${P.name}</div>` +
    sec(`<div class="two top"><div><div class="stage"><button class="main" data-act="zoom" aria-label="Enlarge image">${art(view)}</button><button class="arrow" style="left:10px" data-act="step" data-d="-1" aria-label="Previous image">‹</button><button class="arrow" style="right:10px" data-act="step" data-d="1" aria-label="Next image">›</button></div><div class="thumbs">${VIEWS.map((v, i) => `<button data-act="view" data-i="${i}" aria-pressed="${i == view}" aria-label="${v}">${art(i)}</button>`).join("")}</div></div>
<div><h1>${P.name}</h1><p class="price">${kes(P.price)} ${sample}</p><p>A toddler pillow developed in Kenya, for parents who want their little one to rest comfortably.</p><ul class="feats"><li>Made with toddlers in mind</li><li>Developed with local foam and fabric manufacturers</li><li>Inspired by a real family's experience</li><li>Pay by M-Pesa or card</li></ul><p><b>In stock</b> ${sample}</p>
<div class="row"><span class="qty"><button data-act="q" data-d="-1" aria-label="Decrease quantity">−</button><b id="q">${qty}</b><button data-act="q" data-d="1" aria-label="Increase quantity">+</button></span><button class="btn pri" data-act="add">Add to Cart</button><button class="btn" data-act="buy">Buy Now</button></div>
<p class="mute" style="margin-top:14px">Not for babies under 12 months. Final age guidance ${tbc}</p>
<div class="row"><button class="btn" data-act="share">Copy product link</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(P.name + " from Totorest")}">Share on WhatsApp</a></div>
<details open><summary>Features and benefits</summary><p>Toddler-focused size and shape. Verified features ${tbc}</p></details>
<details><summary>Materials and specifications</summary><table><tr><td>Filling</td><td>${tbc}</td></tr><tr><td>Cover fabric</td><td>${tbc}</td></tr><tr><td>Length × width × height</td><td>${tbc}</td></tr><tr><td>Recommended age</td><td>${tbc}</td></tr></table></details>
<details><summary>Care and washing</summary><p>Washing, drying and storage instructions ${tbc}</p></details>
<details><summary>Delivery</summary><p>Options and sample charges are shown at checkout. Estimated times ${tbc}</p></details></div></div>`) +
    sec(
      `<div class="two">${art(4)}<div><h2>Details up close</h2><p>This space is for the pillow's fabric and filling, once the materials are verified.</p></div></div>`,
    ) +
    sec(
      `<div class="two"><div><h2>Developed in Kenya</h2><p>The founders researched the market and consulted local foam and fabric manufacturers to develop their own toddler pillow.</p><a class="btn" href="#story">Read our story</a></div>${stock("kenya")}</div>`,
    ) +
    sec(
      `<h2>Good to know</h2><div class="three"><div class="box"><h3>Delivery</h3><p>Coverage and timelines ${tbc}</p></div><div class="box"><h3>Returns</h3><p>Return terms ${tbc}</p></div><div class="box"><h3>Care</h3><p>Washing guidance ${tbc}</p></div></div>`,
    ) +
    sec(reviews, "soft") +
    sec(`<h2>Frequently asked questions</h2>${faqs(6)}`) +
    `<div class="sticky"><span class="price">${kes(P.price)}</span><button class="btn pri" data-act="add">Add to Cart</button></div>`,
  story: () =>
    sec(
      `<div class="two top"><div><h1>Our Story</h1>${storyShort}<p>They looked elsewhere, even across African borders, and finding a suitable alternative was difficult.</p><p>So they researched the market, sat down with local foam and fabric manufacturers and developed their own toddler pillow. That became Totorest: an accessible, quality option made for Kenyan parents.</p><p><b>Your toddler's comfort, our constant companion.</b></p><a class="btn pri" href="#product">See the pillow</a></div>${stock("story")}</div>`,
    ),
  faq: () =>
    sec(
      `<h1>Frequently asked questions</h1><h3>Pillows and orders</h3>${faqs(6)}<h3 style="margin-top:32px">Bath towels</h3>${towelFaqs()}`,
    ),
  delivery: () =>
    sec(
      `<h1>Delivery and Returns</h1><h3>Delivery options ${sample}</h3><table>${Object.values(SHIP)
        .map((s) => `<tr><td>${s[0]}</td><td>${kes(s[1])}</td></tr>`)
        .join(
          "",
        )}</table><p>Delivery times and county coverage ${tbc}</p><h3>Returns and exchanges</h3><p>Return window, product condition (including hygiene rules for pillows and towels), refund method and who pays return delivery ${tbc}</p>`,
    ),
  contact: () =>
    sec(
      `<div class="two top"><div><h1>Contact Us</h1><p>Questions about an order, stocking Totorest in your shop, or a gift?</p><table><tr><td>Phone and WhatsApp</td><td>07XX XXX XXX</td></tr><tr><td>Email</td><td>${tbc}</td></tr><tr><td>Location</td><td>Kenya, address ${tbc}</td></tr></table></div><form class="box" id="contactForm"><label for="cn">Name</label><input id="cn" required><label for="cp">Phone</label><input id="cp" type="tel" placeholder="07XX XXX XXX" required><label for="ct">I am a</label><select id="ct"><option>Parent or caregiver</option><option>Gift buyer</option><option>Retailer</option></select><label for="cm">Message</label><textarea id="cm" rows="4" required></textarea><p style="margin-top:14px"><button class="btn pri">Send message</button></p></form></div>`,
    ),
  privacy: () =>
    policy("Privacy Policy", [
      ["What we collect", "Your name, phone number, email, delivery address and order details."],
      [
        "Why we collect it",
        "To process and deliver orders, send updates and answer your questions.",
      ],
      [
        "Payments",
        "Payments are processed by Pesapal. Totorest does not store card numbers or M-Pesa PINs.",
      ],
      [
        "Sharing",
        "Only with providers needed to complete your order, such as payment and delivery partners.",
      ],
      [
        "Your rights",
        "Under Kenya's Data Protection Act, 2019 you may ask to access, correct or delete your data. Contact details and retention periods to be confirmed.",
      ],
      [
        "Analytics and cookies",
        "The live site will explain which analytics and advertising tools are used and ask for consent where required.",
      ],
    ]),
  terms: () =>
    policy("Terms and Conditions", [
      ["Orders", "An order is confirmed once payment is received."],
      ["Prices", "Prices are in Kenyan shillings. Delivery charges are shown before you pay."],
      ["Delivery and returns", "As set out on the Delivery and Returns page."],
      [
        "Product use",
        "Follow the age, safety and care guidance supplied with the product. Supervise your child as appropriate.",
      ],
      [
        "Company details",
        "Registered name, registration number, address and governing law clauses to be confirmed.",
      ],
    ]),
  cart: () =>
    sec(
      `<h1>Your cart</h1>${items() ? `${line(art(0), P, cart, "p")}${line(towelArt(), T, towels, "t")}<p class="price" style="margin-top:16px">Subtotal ${kes(subtotal())}</p><a class="btn pri" href="#checkout">Checkout</a>` : `<p>Your cart is empty.</p><a class="btn pri" href="#shop">Visit the shop</a>`}`,
    ),
  checkout: () => {
    if (!items()) return pages.cart();
    const f = (k) => (form[k] || "").replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
    return sec(`<h1>Checkout</h1><div class="two top"><form id="co" novalidate><label for="name">Full name</label><input id="name" autocomplete="name" value="${f("name")}"><label for="phone">Phone (M-Pesa and delivery updates)</label><input id="phone" type="tel" autocomplete="tel" placeholder="0712 345 678" value="${f("phone")}"><label for="email">Email (optional)</label><input id="email" type="email" autocomplete="email" value="${f("email")}"><label for="county">County</label><input id="county" placeholder="e.g. Nairobi, Kiambu, Mombasa" value="${f("county")}"><label for="address">Estate, street, building and house number</label><textarea id="address" rows="3">${f("address")}</textarea>
<label>Delivery option ${sample}</label>${Object.entries(SHIP)
      .map(
        ([k, s]) =>
          `<label class="opt"><input type="radio" name="ship" value="${k}" ${k == ship ? "checked" : ""}>${s[0]}: ${kes(s[1])}</label>`,
      )
      .join(
        "",
      )}<div class="err" id="err" role="alert"></div><button class="btn pri">Continue to payment</button></form>
<div class="box"><h3>Order summary</h3><table>${cart ? `<tr><td>${P.name} × ${cart}</td><td>${kes(cart * P.price)}</td></tr>` : ""}${towels ? `<tr><td>${T.name} × ${towels}</td><td>${kes(towels * T.price)}</td></tr>` : ""}<tr><td>Delivery</td><td id="fee">${kes(SHIP[ship][1])}</td></tr><tr><td><b>Total</b></td><td><b id="total">${kes(subtotal() + SHIP[ship][1])}</b></td></tr></table><p class="mute">M-Pesa or card via Pesapal.</p></div></div>`);
  },
  pay: () =>
    !order
      ? pages.cart()
      : sec(
          `<div class="box"><h1>Payment (demo)</h1><p>On the live store you will now go to Pesapal's secure page to pay <b>${kes(order.total)}</b> by M-Pesa or card. This prototype collects no card or PIN details.</p><div class="row"><button class="btn pri" data-act="paid">Simulate successful payment</button><button class="btn" data-act="failed">Simulate failed payment</button></div><div class="err" id="err" role="alert"></div></div>`,
        ),
  confirm: () =>
    !order || !order.paid
      ? pages.cart()
      : sec(
          `<h1>Order received (demo)</h1><p>Order <b>${order.ref}</b>, total <b>${kes(order.total)}</b>. No money was taken.</p><div class="box"><h3>Example SMS to the customer</h3><p>Totorest: we have received your payment of ${kes(order.total)} for order ${order.ref}. We will contact you about delivery.</p></div><p style="margin-top:20px"><a class="btn" href="#home">Back to home</a></p>`,
        ),
};

const TITLES = {
  towel: T.name,
  home: "Toddler Pillows and Kids Towels in Kenya",
  shop: "Shop",
  product: P.name,
  story: "Our Story",
  faq: "FAQs",
  delivery: "Delivery and Returns",
  contact: "Contact Us",
  privacy: "Privacy Policy",
  terms: "Terms and Conditions",
  cart: "Cart",
  checkout: "Checkout",
  pay: "Payment",
  confirm: "Order received",
};
const route = () => {
  const h = location.hash.slice(1);
  return pages[h] ? h : "home";
};
function render(top) {
  const r = route();
  app.innerHTML = pages[r]();
  document.title = r == "home" ? "Totorest Store" : TITLES[r] + " | Totorest";
  document.body.classList.toggle("onproduct", r == "product");
  document
    .querySelectorAll("nav a")
    .forEach((a) =>
      a.getAttribute("href") == "#" + r
        ? a.setAttribute("aria-current", "page")
        : a.removeAttribute("aria-current"),
    );
  if (top) scrollTo(0, 0);
}
function drawer() {
  $("#drawer").innerHTML =
    `<h2>Your cart</h2>${items() ? `${cart ? `<p><b>${P.name}</b> × ${cart}</p>` : ""}${towels ? `<p><b>${T.name}</b> × ${towels}</p>` : ""}<p class="price">${kes(subtotal())} ${sample}</p><div class="row"><button class="btn pri" data-act="to" data-to="checkout">Checkout</button><button class="btn" data-act="to" data-to="cart">Edit cart</button></div>` : "<p>Your cart is empty.</p>"}<p style="margin-top:20px"><button class="btn" data-act="closedrawer">Continue shopping</button></p>`;
  $("#drawer").showModal();
}
const go = (h) => {
  location.hash === "#" + h ? render(true) : (location.hash = h);
};
const add = (n) => {
  cart = Math.min(20, cart + n);
  save();
  track("add_to_cart", { quantity: n, value: n * P.price, currency: "KES" });
};
addEventListener("hashchange", () => {
  render(true);
  const r = route();
  if (r == "product") track("view_item", { item: P.name });
  if (r == "checkout") track("begin_checkout");
});

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const a = b.dataset.act,
    d = +b.dataset.d;
  if (a == "add1") {
    add(1);
    drawer();
  }
  if (a == "add") {
    add(qty);
    drawer();
  }
  if (a == "closedrawer") $("#drawer").close();
  if (a == "to") {
    $("#drawer").close();
    go(b.dataset.to);
  }
  if (a == "step") {
    view = (view + d + VIEWS.length) % VIEWS.length;
    render();
  }
  if (a == "buy") {
    add(qty);
    go("checkout");
  }
  if (a == "q") {
    qty = Math.max(1, Math.min(10, qty + d));
    $("#q").textContent = qty;
  }
  if (a == "c") {
    const f = (n) => Math.max(0, Math.min(20, n + d));
    b.dataset.k == "t" ? (towels = f(towels)) : (cart = f(cart));
    save();
    render();
  }
  if (a == "addtowel" || a == "buytowel") {
    towels = Math.min(20, towels + 1);
    save();
    track("add_to_cart", { item: T.name, quantity: 1, value: T.price, currency: "KES" });
    a == "buytowel" ? go("checkout") : drawer();
  }
  if (a == "remove") {
    b.dataset.k == "t" ? (towels = 0) : (cart = 0);
    save();
    render();
  }
  if (a == "tview") {
    tview = +b.dataset.i;
    render();
  }
  if (a == "view") {
    view = +b.dataset.i;
    render();
  }
  if (a == "zoom") {
    $("#zoomImg").innerHTML = art(view);
    $("#zoom").showModal();
  }
  if (a == "closezoom") $("#zoom").close();
  if (a == "wa") toast("Add the client's WhatsApp number before launch");
  if (a == "share")
    (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(
      () => toast("Link copied"),
      () => toast("Copy the link from your address bar"),
    );
  if (a == "failed")
    $("#err").textContent = "Payment did not go through. Your cart is saved, so you can try again.";
  if (a == "paid") {
    order.paid = true;
    track("purchase", { transaction_id: order.ref, value: order.total, currency: "KES" });
    cart = 0;
    towels = 0;
    save();
    go("confirm");
  }
});
document.addEventListener("input", (e) => {
  if (e.target.name == "ship") {
    ship = e.target.value;
    $("#fee").textContent = kes(SHIP[ship][1]);
    $("#total").textContent = kes(subtotal() + SHIP[ship][1]);
  } else if (e.target.closest("#co")) form[e.target.id] = e.target.value;
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id == "contactForm") {
    e.target.reset();
    toast("Demo only: no message was sent");
    return;
  }
  const v = (k) => (form[k] || "").trim(),
    phone = v("phone").replace(/[\s-]/g, "");
  const msg = !v("name")
    ? "Enter your full name."
    : !/^(\+?254|0)[17]\d{8}$/.test(phone)
      ? "Enter a Kenyan phone number, such as 0712 345 678."
      : v("email") && !/^\S+@\S+\.\S+$/.test(v("email"))
        ? "Check your email address."
        : !v("county")
          ? "Enter your county."
          : !v("address") && ship != "pickup"
            ? "Enter your delivery address."
            : "";
  if (msg) {
    $("#err").textContent = msg;
    return;
  }
  order = {
    ref: "TR-DEMO-" + Math.floor(1000 + Math.random() * 9000),
    total: subtotal() + SHIP[ship][1],
  };
  go("pay");
});
save();
render();
