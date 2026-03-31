document.addEventListener("DOMContentLoaded", () => {
  const BASE_URL = "https://godvalley-backend.onrender.com";
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  /* ═══════════════════════════
     FALLING PETALS ANIMATION
     ═══════════════════════════ */
  const canvas = document.getElementById("petalCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let petals = [];
    let animFrame;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const PETAL_COLORS = [
      "rgba(180, 50, 80, 0.55)",
      "rgba(212, 101, 122, 0.45)",
      "rgba(139, 26, 47, 0.5)",
      "rgba(201, 168, 76, 0.25)",
      "rgba(220, 130, 150, 0.4)",
    ];

    function createPetal() {
      return {
        x: Math.random() * canvas.width,
        y: -30,
        size: Math.random() * 10 + 5,
        speedY: Math.random() * 0.8 + 0.3,
        speedX: (Math.random() - 0.5) * 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        opacity: Math.random() * 0.5 + 0.2,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        sway: Math.random() * 2,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayOffset: Math.random() * Math.PI * 2,
      };
    }

    function drawPetal(p, t) {
      ctx.save();
      ctx.translate(p.x + Math.sin(t * p.swaySpeed + p.swayOffset) * p.sway * 20, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    let lastPetal = 0;
    let t = 0;

    function animate(timestamp) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t = timestamp / 1000;

      if (timestamp - lastPetal > 600 && petals.length < 30) {
        petals.push(createPetal());
        lastPetal = timestamp;
      }

      petals = petals.filter(p => p.y < canvas.height + 50);

      petals.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotSpeed;
        drawPetal(p, t);
      });

      animFrame = requestAnimationFrame(animate);
    }

    animate(0);
  }

  /* ═══════════════════════════
     NAV SCROLL EFFECT
     ═══════════════════════════ */
  const nav = document.querySelector(".nav");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.classList.toggle("scrolled", window.scrollY > 60);
    });
  }

  /* ═══════════════════════════
     REVEAL ANIMATION
     ═══════════════════════════ */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* ═══════════════════════════
     HERO BUTTON
     ═══════════════════════════ */
  const exploreBtn = document.getElementById("exploreBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      const wines = document.getElementById("wines");
      if (wines) wines.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ═══════════════════════════
     CART DRAWER
     ═══════════════════════════ */
  function openCart() {
    document.getElementById("cartDrawer")?.classList.add("open");
    document.getElementById("cartOverlay")?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("cartOverlay")?.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.getElementById("cartIcon")?.addEventListener("click", openCart);
  document.getElementById("closeCart")?.addEventListener("click", closeCart);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);
  document.getElementById("continueShopping")?.addEventListener("click", closeCart);

  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    window.location.href = "checkout.html";
  });

  /* ═══════════════════════════
     CART UI
     ═══════════════════════════ */
  function updateCartUI() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems) return;

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cartCount) cartCount.textContent = count;
    if (cartTotal) cartTotal.textContent = total.toLocaleString("en-IN");

    if (cart.length === 0) {
      cartItems.innerHTML = `
        <div class="empty-cart">
          <div class="empty-icon">🍷</div>
          <p>Your selection is empty.<br/><em>Explore the collection.</em></p>
        </div>`;
    } else {
      cartItems.innerHTML = "";
      cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
          </div>
          <div class="qty-controls">
            <button class="decrease" data-index="${index}">−</button>
            <span>${item.qty}</span>
            <button class="increase" data-index="${index}">+</button>
          </div>`;
        cartItems.appendChild(div);
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  }

  /* QTY EVENTS */
  document.getElementById("cartItems")?.addEventListener("click", (e) => {
    const index = Number(e.target.dataset.index);
    if (isNaN(index) || !cart[index]) return;

    if (e.target.classList.contains("increase")) {
      cart[index].qty++;
    } else if (e.target.classList.contains("decrease")) {
      cart[index].qty--;
      if (cart[index].qty <= 0) cart.splice(index, 1);
    }

    updateCartUI();
  });

  /* ═══════════════════════════
     LOAD WINES
     ═══════════════════════════ */
  const wineGrid = document.getElementById("wineGrid");

  if (wineGrid) {
    fetch(`${BASE_URL}/api/wines`)
      .then((r) => r.json())
      .then((wines) => {
        wineGrid.innerHTML = "";

        wines.forEach((wine, i) => {
          const card = document.createElement("div");
          card.className = "wine-card";
          card.style.transitionDelay = `${i * 0.1}s`;

          card.innerHTML = `
            <img src="${BASE_URL}${wine.image}" alt="${wine.name}" loading="lazy" />
            <div class="wine-card-overlay"></div>
            <div class="wine-card-info">
              <div class="wine-card-name">${wine.name}</div>
              <div class="wine-card-desc">${wine.description}</div>
              <div class="wine-card-footer">
                <span class="wine-card-price">₹${wine.price.toLocaleString("en-IN")}</span>
                <button class="btn-add" data-name="${wine.name}" data-price="${wine.price}">Add to Cart</button>
              </div>
            </div>`;

          const addBtn = card.querySelector(".btn-add");
          addBtn.addEventListener("click", () => {
            const existing = cart.find((item) => item.name === wine.name);
            if (existing) {
              existing.qty++;
            } else {
              cart.push({ name: wine.name, price: wine.price, qty: 1 });
            }
            updateCartUI();
            addBtn.textContent = "Added ✓";
            addBtn.classList.add("added");
            setTimeout(() => {
              addBtn.textContent = "Add to Cart";
              addBtn.classList.remove("added");
            }, 1800);
          });

          wineGrid.appendChild(card);

          // Trigger reveal
          const cardObserver = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                card.classList.add("visible");
                cardObserver.unobserve(card);
              }
            },
            { threshold: 0.1 }
          );
          cardObserver.observe(card);
        });

        updateCartUI();
      })
      .catch((err) => {
        console.error("Wine load error:", err);
        if (wineGrid) {
          wineGrid.innerHTML = `<p style="color:var(--text-dim);text-align:center;grid-column:1/-1;padding:60px;font-style:italic;">Unable to load collection. Please try again shortly.</p>`;
        }
      });
  }

  /* ═══════════════════════════
     CONTACT FORM
     ═══════════════════════════ */
  document.getElementById("submitBtn")?.addEventListener("click", async () => {
    const name = document.getElementById("cName")?.value.trim();
    const email = document.getElementById("cEmail")?.value.trim();
    const message = document.getElementById("cMessage")?.value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all fields.", "error");
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      showToast("Message received. We'll be in touch. 🍷", "success");
      document.getElementById("cName").value = "";
      document.getElementById("cEmail").value = "";
      document.getElementById("cMessage").value = "";
    } catch {
      showToast("Something went wrong. Try again.", "error");
    }
  });

  /* ═══════════════════════════
     TOAST
     ═══════════════════════════ */
  function showToast(msg, type = "success") {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.className = `toast ${type} show`;
    setTimeout(() => toast.classList.remove("show"), 3500);
  }

  updateCartUI();
});