// Larkspur Realty Web Application Core Logic
document.addEventListener("DOMContentLoaded", () => {
  // State
  let currentMode = "residential"; // "residential" | "commercial"
  let currentTypeFilter = "all";
  let searchKeyword = "";
  let viewMode = "grid"; // "grid" | "map"
  let savedFavorites = JSON.parse(localStorage.getItem("larkspur_favorites") || "[]");

  // DOM Elements
  const listingGrid = document.getElementById("listingGrid");
  const listingContainer = document.getElementById("listingContainer");
  const savedCounterBadge = document.getElementById("savedCounterBadge");
  const modeTabs = document.querySelectorAll(".mode-tab");
  const typeChipsContainer = document.getElementById("typeChipsContainer");
  const searchInput = document.getElementById("searchInput");
  const priceSelect = document.getElementById("priceSelect");
  const bedsSelect = document.getElementById("bedsSelect");
  const searchSubmitBtn = document.getElementById("searchSubmitBtn");
  const viewGridBtn = document.getElementById("viewGridBtn");
  const viewMapBtn = document.getElementById("viewMapBtn");
  
  // Property Detail Modal
  const propertyModal = document.getElementById("propertyModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalContent = document.getElementById("modalContent");

  // Schedule Tour Modal
  const tourModal = document.getElementById("tourModal");
  const tourModalClose = document.getElementById("tourModalClose");
  const tourForm = document.getElementById("tourForm");

  // Mortgage Calc Elements
  const priceSlider = document.getElementById("priceSlider");
  const downSlider = document.getElementById("downSlider");
  const rateSlider = document.getElementById("rateSlider");
  const valPrice = document.getElementById("valPrice");
  const valDown = document.getElementById("valDown");
  const valRate = document.getElementById("valRate");
  const monthlyPaymentEl = document.getElementById("monthlyPayment");

  // Initialize
  updateFavoritesCounter();
  renderTypeChips();
  renderListings();
  initMortgageCalculator();

  // Event Listeners: Mode Tabs (Residential vs Commercial)
  modeTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      modeTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentMode = tab.dataset.mode;
      currentTypeFilter = "all";
      renderTypeChips();
      renderListings();
    });
  });

  // Render Category Chips based on active mode
  function renderTypeChips() {
    typeChipsContainer.innerHTML = "";
    
    let chipsData = [];
    if (currentMode === "residential") {
      chipsData = [
        { label: "All Homes", type: "all", icon: "🏡" },
        { label: "Houses", type: "house", icon: "🏠" },
        { label: "Condos", type: "condo", icon: "🏢" },
        { label: "Townhomes", type: "townhome", icon: "🏘️" }
      ];
    } else {
      chipsData = [
        { label: "All Commercial", type: "all", icon: "🏢" },
        { label: "Office Towers", type: "office", icon: "🏙️" },
        { label: "Retail Spaces", type: "retail", icon: "🛍️" }
      ];
    }

    chipsData.forEach(chip => {
      const chipEl = document.createElement("div");
      chipEl.className = `chip ${chip.type === currentTypeFilter ? "active" : ""}`;
      chipEl.dataset.type = chip.type;
      chipEl.innerHTML = `<span class="chip-icon">${chip.icon}</span> ${chip.label}`;
      
      chipEl.addEventListener("click", () => {
        document.querySelectorAll("#typeChipsContainer .chip").forEach(c => c.classList.remove("active"));
        chipEl.classList.add("active");
        currentTypeFilter = chip.type;
        renderListings();
      });

      typeChipsContainer.appendChild(chipEl);
    });
  }

  // Filter & Render Listings
  function renderListings() {
    if (!listingGrid) return;
    listingGrid.innerHTML = "";

    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedPriceRange = priceSelect ? priceSelect.value : "any";

    const filtered = PROPERTIES_DATA.filter(prop => {
      // Mode match
      if (prop.mode !== currentMode) return false;
      
      // Type match
      if (currentTypeFilter !== "all" && prop.type !== currentTypeFilter) return false;

      // Keyword match (address, title, neighborhood)
      if (keyword) {
        const text = `${prop.title} ${prop.address} ${prop.neighborhood} ${prop.description}`.toLowerCase();
        if (!text.includes(keyword)) return false;
      }

      // Price filter
      if (selectedPriceRange !== "any") {
        if (selectedPriceRange === "300-500" && (prop.price < 300000 || prop.price > 500000)) return false;
        if (selectedPriceRange === "500-750" && (prop.price < 500000 || prop.price > 750000)) return false;
        if (selectedPriceRange === "750-1000" && (prop.price < 750000 || prop.price > 1000000)) return false;
        if (selectedPriceRange === "1000plus" && prop.price < 1000000) return false;
      }

      return true;
    });

    if (filtered.length === 0) {
      listingGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
          <h3 style="font-size: 22px; color: var(--navy); margin-bottom: 8px;">No listings matched your criteria</h3>
          <p style="color: var(--muted); font-size: 15px;">Try resetting your filters or switching between Residential and Commercial properties.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(prop => {
      const isSaved = savedFavorites.includes(prop.id);
      const card = document.createElement("div");
      card.className = "listing-card";
      
      const metaHtml = prop.mode === "residential" 
        ? `<span>🛏 ${prop.beds} bed</span><span>🛁 ${prop.baths} bath</span><span>📐 ${prop.sqft.toLocaleString()} sqft</span>`
        : `<span>📐 ${prop.sqft.toLocaleString()} sqft</span><span>💼 Lease: ${prop.leaseRate || 'N/A'}</span>`;

      card.innerHTML = `
        <div class="listing-media">
          <img src="${prop.image}" alt="${prop.title}" loading="lazy">
          ${prop.badge ? `<span class="badge">${prop.badge}</span>` : ""}
          <button class="save-btn ${isSaved ? 'saved' : ''}" data-id="${prop.id}">${isSaved ? '♥' : '♡'}</button>
        </div>
        <div class="listing-body">
          <div class="listing-price-row">
            <div class="listing-price">${prop.priceFormatted}</div>
            ${prop.leaseRate ? `<span class="lease-tag">${prop.leaseRate}</span>` : ""}
          </div>
          <h3 class="listing-title">${prop.title}</h3>
          <div class="listing-loc">📍 ${prop.neighborhood}</div>
          <div class="listing-meta">${metaHtml}</div>
        </div>
      `;

      // Card click opens property details modal (unless clicking save)
      card.addEventListener("click", (e) => {
        if (e.target.classList.contains("save-btn") || e.target.closest(".save-btn")) return;
        openPropertyModal(prop);
      });

      // Save button click
      const saveBtn = card.querySelector(".save-btn");
      saveBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(prop.id, saveBtn);
      });

      listingGrid.appendChild(card);
    });
  }

  // Toggle Favorite Item
  function toggleFavorite(id, btnElement) {
    const index = savedFavorites.indexOf(id);
    if (index > -1) {
      savedFavorites.splice(index, 1);
      btnElement.textContent = "♡";
      btnElement.classList.remove("saved");
      showToast("Removed from saved homes");
    } else {
      savedFavorites.push(id);
      btnElement.textContent = "♥";
      btnElement.classList.add("saved");
      showToast("Saved to your favorites ♥");
    }
    localStorage.setItem("larkspur_favorites", JSON.stringify(savedFavorites));
    updateFavoritesCounter();
  }

  function updateFavoritesCounter() {
    if (savedCounterBadge) {
      savedCounterBadge.textContent = savedFavorites.length;
    }
  }

  // Search Submission
  if (searchSubmitBtn) {
    searchSubmitBtn.addEventListener("click", (e) => {
      e.preventDefault();
      renderListings();
      const listingSec = document.getElementById("listings");
      if (listingSec) listingSec.scrollIntoView({ behavior: "smooth" });
    });
  }

  // View Mode Switcher (Grid vs Map)
  if (viewGridBtn && viewMapBtn) {
    viewGridBtn.addEventListener("click", () => {
      viewGridBtn.classList.add("active");
      viewMapBtn.classList.remove("active");
      listingContainer.classList.remove("map-view");
    });
    viewMapBtn.addEventListener("click", () => {
      viewMapBtn.classList.add("active");
      viewGridBtn.classList.remove("active");
      listingContainer.classList.add("map-view");
    });
  }

  // Open Property Detail Modal
  function openPropertyModal(prop) {
    if (!propertyModal || !modalContent) return;

    modalContent.innerHTML = `
      <div style="margin-bottom: 24px;">
        <span class="badge" style="position:relative; top:0; left:0; display:inline-block; margin-bottom:12px;">${prop.badge || 'Verified'}</span>
        <h2 style="font-family:'Fraunces'; font-size:32px; color:var(--navy); line-height:1.2;">${prop.title}</h2>
        <p style="color:var(--muted); font-size:16px; margin-top:4px;">📍 ${prop.address}, ${prop.neighborhood}</p>
      </div>

      <div style="border-radius:18px; overflow:hidden; margin-bottom:24px; box-shadow:var(--shadow-md);">
        <img src="${prop.image}" alt="${prop.title}" style="width:100%; height:380px; object-fit:cover;">
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; background:var(--panel); padding:20px 24px; border-radius:16px; margin-bottom:28px;">
        <div>
          <div style="font-size:12px; font-weight:700; color:var(--muted); text-transform:uppercase; letter-spacing:1px;">Listing Price</div>
          <div style="font-family:'Fraunces'; font-size:32px; color:var(--navy); font-weight:600;">${prop.priceFormatted}</div>
        </div>
        <button class="btn btn-gold" id="modalTourBtn">📅 Schedule a Private Tour</button>
      </div>

      <div style="margin-bottom:28px;">
        <h4 style="font-size:18px; color:var(--navy); margin-bottom:10px;">About this Property</h4>
        <p style="color:var(--ink); font-size:16px; line-height:1.7;">${prop.description}</p>
      </div>

      <div style="margin-bottom:32px;">
        <h4 style="font-size:18px; color:var(--navy); margin-bottom:14px;">Key Amenities & Features</h4>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:12px;">
          ${prop.features.map(f => `<div style="background:var(--paper); padding:10px 16px; border-radius:10px; font-size:14.5px; font-weight:500; border:1px solid var(--border-light);">✓ ${f}</div>`).join('')}
        </div>
      </div>

      <div style="border-top:1px solid var(--border-light); padding-top:24px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <img src="${prop.agent.avatar}" style="width:54px; height:54px; border-radius:50%; object-fit:cover; border:2px solid var(--gold);">
          <div>
            <div style="font-weight:600; color:var(--navy); font-size:16px;">${prop.agent.name}</div>
            <div style="font-size:13px; color:var(--muted);">${prop.agent.role}</div>
          </div>
        </div>
        <a href="tel:${prop.agent.phone}" class="btn btn-primary">📞 Call ${prop.agent.phone}</a>
      </div>
    `;

    propertyModal.classList.add("active");

    const modalTourBtn = document.getElementById("modalTourBtn");
    if (modalTourBtn) {
      modalTourBtn.addEventListener("click", () => {
        propertyModal.classList.remove("active");
        if (tourModal) tourModal.classList.add("active");
      });
    }
  }

  // Modal Close Events
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", () => propertyModal.classList.remove("active"));
  }
  if (tourModalClose) {
    tourModalClose.addEventListener("click", () => tourModal.classList.remove("active"));
  }
  window.addEventListener("click", (e) => {
    if (e.target === propertyModal) propertyModal.classList.remove("active");
    if (e.target === tourModal) tourModal.classList.remove("active");
  });

  // Mortgage Calculator Math
  function initMortgageCalculator() {
    if (!priceSlider || !downSlider || !rateSlider) return;

    function calculatePayment() {
      const p = parseFloat(priceSlider.value);
      const dPercent = parseFloat(downSlider.value);
      const rAnnual = parseFloat(rateSlider.value);

      valPrice.textContent = `$${p.toLocaleString()}`;
      valDown.textContent = `${dPercent}% ($${Math.round(p * (dPercent / 100)).toLocaleString()})`;
      valRate.textContent = `${rAnnual}%`;

      const loanPrincipal = p * (1 - dPercent / 100);
      const rMonthly = (rAnnual / 100) / 12;
      const n = 30 * 12; // 30-year fixed

      let monthly = 0;
      if (rMonthly > 0) {
        monthly = loanPrincipal * (rMonthly * Math.pow(1 + rMonthly, n)) / (Math.pow(1 + rMonthly, n) - 1);
      } else {
        monthly = loanPrincipal / n;
      }

      // Add estimated property tax & insurance (~$350/mo)
      const totalEstimated = Math.round(monthly + 350);
      monthlyPaymentEl.textContent = `$${totalEstimated.toLocaleString()}`;
    }

    priceSlider.addEventListener("input", calculatePayment);
    downSlider.addEventListener("input", calculatePayment);
    rateSlider.addEventListener("input", calculatePayment);
    calculatePayment();
  }

  // Tour Form Submission Toast
  if (tourForm) {
    tourForm.addEventListener("submit", (e) => {
      e.preventDefault();
      tourModal.classList.remove("active");
      showToast("Tour request confirmed! A Larkspur agent will contact you within 2 hours.");
      tourForm.reset();
    });
  }

  // Simple Toast Handler
  function showToast(message) {
    const toast = document.createElement("div");
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: var(--navy);
      color: var(--white);
      padding: 14px 24px;
      border-radius: 999px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      border: 1px solid var(--gold);
      font-weight: 600;
      font-size: 14.5px;
      z-index: 9999;
      animation: fadeIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
});
