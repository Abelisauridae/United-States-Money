(function () {
  const data = window.moneyAtlasData || { entries: [], sources: {} };
  const entries = [...data.entries].sort((a, b) => a.start - b.start || a.title.localeCompare(b.title));
  const sources = data.sources || {};

  const els = {
    statEntries: document.querySelector("#statEntries"),
    statImages: document.querySelector("#statImages"),
    statCurrent: document.querySelector("#statCurrent"),
    timeline: document.querySelector("#timeline"),
    searchInput: document.querySelector("#searchInput"),
    eraFilter: document.querySelector("#eraFilter"),
    typeFilter: document.querySelector("#typeFilter"),
    statusFilter: document.querySelector("#statusFilter"),
    imageOnly: document.querySelector("#imageOnly"),
    resetFilters: document.querySelector("#resetFilters"),
    exportData: document.querySelector("#exportData"),
    resultCount: document.querySelector("#resultCount"),
    cards: document.querySelector("#cards"),
    denominationCloud: document.querySelector("#denominationCloud"),
    sourceList: document.querySelector("#sourceList"),
    scopeText: document.querySelector("#scopeText"),
    modal: document.querySelector("#detailModal"),
    modalContent: document.querySelector("#modalContent")
  };

  const state = {
    query: "",
    era: "all",
    type: "all",
    status: "all",
    imageOnly: false
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function slugify(value) {
    return String(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  function unique(values) {
    return [...new Set(values.filter(Boolean))];
  }

  function entryText(entry) {
    return [
      entry.title,
      entry.years,
      entry.era,
      entry.type,
      entry.status,
      entry.issuer,
      entry.legalStatus,
      entry.summary,
      ...(entry.denominations || []),
      ...(entry.tags || [])
    ]
      .join(" ")
      .toLowerCase();
  }

  function matchesEntry(entry) {
    const query = state.query.trim().toLowerCase();
    const imageMatch = !state.imageOnly || Boolean(entry.image && entry.image.url);
    const queryMatch = !query || entryText(entry).includes(query);
    const eraMatch = state.era === "all" || entry.era === state.era;
    const typeMatch = state.type === "all" || entry.type === state.type;
    const statusMatch = state.status === "all" || entry.status === state.status;
    return imageMatch && queryMatch && eraMatch && typeMatch && statusMatch;
  }

  function searchScore(entry) {
    const query = state.query.trim().toLowerCase();
    if (!query) return 0;
    const compactQuery = query.replace(/[^a-z0-9]/g, "");
    const title = entry.title.toLowerCase();
    const denominations = (entry.denominations || []).map((denom) => String(denom).toLowerCase());
    const tags = (entry.tags || []).map((tag) => String(tag).toLowerCase());
    let score = 0;

    if (title === query) score += 200;
    if (title.includes(query)) score += 70;
    if (denominations.some((denom) => denom === query)) score += 140;
    if (denominations.some((denom) => denom.includes(query))) score += 90;
    if (tags.some((tag) => tag.replace(/[^a-z0-9]/g, "") === compactQuery)) score += 60;
    if (entry.summary.toLowerCase().includes(query)) score += 20;

    return score;
  }

  function sortByEra(values) {
    return values.sort((a, b) => {
      const aStart = Math.min(...entries.filter((entry) => entry.era === a).map((entry) => entry.start));
      const bStart = Math.min(...entries.filter((entry) => entry.era === b).map((entry) => entry.start));
      return aStart - bStart || a.localeCompare(b);
    });
  }

  function fillSelect(select, values) {
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.append(option);
    });
  }

  function renderStats() {
    els.statEntries.textContent = entries.length;
    els.statImages.textContent = entries.length;
    els.statCurrent.textContent = entries.filter((entry) => entry.status === "Current legal tender").length;
  }

  function renderTimeline() {
    const eras = sortByEra(unique(entries.map((entry) => entry.era)));
    els.timeline.innerHTML = eras
      .map((era) => {
        const eraEntries = entries.filter((entry) => entry.era === era);
        const min = Math.min(...eraEntries.map((entry) => entry.start));
        const max = Math.max(...eraEntries.map((entry) => entry.end));
        const yearLabel = min === max ? String(min) : `${min}-${max}`;
        const active = state.era === era ? " active" : "";
        return `
          <button class="timeline-button${active}" type="button" data-era="${escapeHtml(era)}" role="listitem">
            <strong>${escapeHtml(era)}</strong>
            <span>${escapeHtml(yearLabel)} / ${eraEntries.length} entries</span>
          </button>
        `;
      })
      .join("");
  }

  function renderSourceList() {
    els.scopeText.textContent = data.scope || "";
    els.sourceList.innerHTML = Object.values(sources)
      .map(
        (source) => `
          <li>
            <a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)}</a>
            <p>${escapeHtml(source.publisher)}</p>
          </li>
        `
      )
      .join("");
  }

  function placeholderLabel(entry) {
    const firstDenom = (entry.denominations || [entry.type])[0];
    if (String(firstDenom).length <= 16) return firstDenom;
    return entry.type;
  }

  function secondaryLabel(entry) {
    const denoms = entry.denominations || [];
    return denoms.find((denom) => denom !== denoms[0]) || entry.years;
  }

  function renderGeneratedPlate(entry) {
    const title = escapeHtml(entry.title);
    const label = escapeHtml(placeholderLabel(entry));
    const altLabel = escapeHtml(secondaryLabel(entry));
    const coinLike = entry.type.toLowerCase().includes("coin") || entry.tags?.includes("coin");

    if (coinLike) {
      return `
        <svg class="atlas-plate coin-plate" viewBox="0 0 420 260" role="img" aria-label="${title} illustration">
          <defs>
            <radialGradient id="coin-gold-${escapeHtml(entry.id)}" cx="36%" cy="26%" r="72%">
              <stop offset="0" stop-color="#fff7cf"/>
              <stop offset="0.38" stop-color="#d7bd67"/>
              <stop offset="1" stop-color="#94701d"/>
            </radialGradient>
            <radialGradient id="coin-silver-${escapeHtml(entry.id)}" cx="34%" cy="24%" r="72%">
              <stop offset="0" stop-color="#ffffff"/>
              <stop offset="0.45" stop-color="#d7ddd8"/>
              <stop offset="1" stop-color="#88938c"/>
            </radialGradient>
            <pattern id="plate-lines-${escapeHtml(entry.id)}" width="14" height="14" patternUnits="userSpaceOnUse">
              <path d="M 14 0 L 0 0 0 14" fill="none" stroke="#d9d2ba" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="420" height="260" rx="8" fill="#f1efe5"/>
          <rect width="420" height="260" fill="url(#plate-lines-${escapeHtml(entry.id)})" opacity="0.55"/>
          <circle cx="155" cy="130" r="76" fill="url(#coin-silver-${escapeHtml(entry.id)})" stroke="#6c756e" stroke-width="4"/>
          <circle cx="155" cy="130" r="64" fill="none" stroke="#eff3ef" stroke-width="2" opacity="0.8"/>
          <path d="M126 158c24-10 45-10 66 0 4-22-5-48-31-54 13-12 8-31-6-37-19 9-32 25-35 47-3 18-1 31 6 44z" fill="#7f8880" opacity="0.42"/>
          <circle cx="260" cy="132" r="82" fill="url(#coin-gold-${escapeHtml(entry.id)})" stroke="#957321" stroke-width="4"/>
          <circle cx="260" cy="132" r="69" fill="none" stroke="#fff1bd" stroke-width="2" opacity="0.75"/>
          <path d="M226 116h68M226 145h68M240 92l20-24 20 24M260 68v111" stroke="#6e5015" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
          <text x="260" y="211" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#4a3510">${label}</text>
          <text x="155" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#0f4d3a" letter-spacing="1.5">${altLabel}</text>
        </svg>
      `;
    }

    return `
      <svg class="atlas-plate note-plate" viewBox="0 0 420 260" role="img" aria-label="${title} illustration">
        <defs>
          <pattern id="note-lines-${escapeHtml(entry.id)}" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M0 8h16M8 0v16" stroke="#d9d2ba" stroke-width="1" opacity="0.7"/>
          </pattern>
        </defs>
        <rect width="420" height="260" rx="8" fill="#f1efe5"/>
        <rect x="38" y="44" width="344" height="172" rx="8" fill="#eef5ef" stroke="#0f4d3a" stroke-width="4"/>
        <rect x="54" y="60" width="312" height="140" rx="4" fill="url(#note-lines-${escapeHtml(entry.id)})" opacity="0.65"/>
        <circle cx="128" cy="130" r="42" fill="#f1efe5" stroke="#a9822a" stroke-width="4"/>
        <circle cx="292" cy="130" r="42" fill="#f1efe5" stroke="#a9822a" stroke-width="4"/>
        <path d="M180 95h60M164 130h92M180 165h60" stroke="#0f4d3a" stroke-width="8" stroke-linecap="round"/>
        <text x="210" y="86" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f4d3a" letter-spacing="1.4">${escapeHtml(entry.type.toUpperCase())}</text>
        <text x="210" y="192" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#0f4d3a">${label}</text>
      </svg>
    `;
  }

  function renderMedia(entry) {
    if (entry.image && entry.image.url) {
      return `
        <div class="media-frame">
          <img
            src="${escapeHtml(entry.image.url)}"
            alt="${escapeHtml(entry.image.alt || entry.title)}"
            loading="lazy"
            data-entry-id="${escapeHtml(entry.id)}"
          >
        </div>
      `;
    }

    return `
      <div class="media-frame generated" aria-label="Generated atlas illustration for ${escapeHtml(entry.title)}">
        ${renderGeneratedPlate(entry)}
      </div>
    `;
  }

  function denomTokens(entry, limit = 5) {
    const denoms = entry.denominations || [];
    const visible = denoms.slice(0, limit);
    const more = denoms.length - visible.length;
    return `
      <div class="denom-row" aria-label="Denominations">
        ${visible.map((denom) => `<span class="denom-token">${escapeHtml(denom)}</span>`).join("")}
        ${more > 0 ? `<span class="denom-token">+${more} more</span>` : ""}
      </div>
    `;
  }

  function renderCards() {
    const filtered = entries
      .filter(matchesEntry)
      .sort((a, b) => searchScore(b) - searchScore(a) || a.start - b.start || a.title.localeCompare(b.title));
    els.resultCount.textContent = `Showing ${filtered.length} of ${entries.length} entries`;

    if (!filtered.length) {
      els.cards.innerHTML = `
        <div class="empty-state">
          No money forms match those filters. Reset the controls or try a broader search.
        </div>
      `;
      return;
    }

    els.cards.innerHTML = filtered
      .map((entry) => {
        const statusClass = slugify(entry.status);
        return `
          <article class="money-card">
            <button type="button" data-open-entry="${escapeHtml(entry.id)}" aria-label="Open details for ${escapeHtml(entry.title)}">
              ${renderMedia(entry)}
              <div class="card-body">
                <div class="card-kicker">
                  <span>${escapeHtml(entry.years)}</span>
                  <span class="status-pill ${statusClass}">${escapeHtml(entry.status)}</span>
                </div>
                <h3>${escapeHtml(entry.title)}</h3>
                <p>${escapeHtml(entry.summary)}</p>
                ${denomTokens(entry)}
              </div>
            </button>
          </article>
        `;
      })
      .join("");

    setupImageFallbacks();
  }

  function renderDenominations() {
    const counts = new Map();
    entries.forEach((entry) => {
      (entry.denominations || []).forEach((denom) => {
        counts.set(denom, (counts.get(denom) || 0) + 1);
      });
    });

    const sorted = [...counts.entries()].sort((a, b) => {
      const aNum = parseFloat(String(a[0]).replace(/[^0-9.]/g, ""));
      const bNum = parseFloat(String(b[0]).replace(/[^0-9.]/g, ""));
      if (Number.isFinite(aNum) && Number.isFinite(bNum) && aNum !== bNum) return aNum - bNum;
      return a[0].localeCompare(b[0]);
    });

    els.denominationCloud.innerHTML = sorted
      .map(
        ([denom, count]) => `
          <button type="button" data-denomination="${escapeHtml(denom)}">${escapeHtml(denom)} (${count})</button>
        `
      )
      .join("");
  }

  function sourceLinks(entry) {
    return (entry.sourceIds || [])
      .map((id) => sources[id])
      .filter(Boolean)
      .map(
        (source) => `
          <li>
            <a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">
              ${escapeHtml(source.title)}
            </a>
            <span> - ${escapeHtml(source.publisher)}</span>
          </li>
        `
      )
      .join("");
  }

  function openModal(entryId) {
    const entry = entries.find((item) => item.id === entryId);
    if (!entry) return;

    const imageCredit = entry.image
      ? `<p><strong>Image:</strong> ${escapeHtml(entry.image.credit)}. Source image is linked remotely.</p>`
      : "<p><strong>Image:</strong> Local atlas illustration. Official source links are listed below where available.</p>";

    els.modalContent.innerHTML = `
      <div class="modal-detail">
        ${renderMedia(entry)}
        <div class="detail-copy">
          <div class="card-kicker">
            <span>${escapeHtml(entry.era)}</span>
            <span>${escapeHtml(entry.years)}</span>
            <span class="status-pill ${slugify(entry.status)}">${escapeHtml(entry.status)}</span>
          </div>
          <h2 id="modalTitle">${escapeHtml(entry.title)}</h2>
          <p>${escapeHtml(entry.summary)}</p>
          <div class="detail-meta">
            <div>
              <span>Issuer</span>
              <strong>${escapeHtml(entry.issuer)}</strong>
            </div>
            <div>
              <span>Format</span>
              <strong>${escapeHtml(entry.type)}</strong>
            </div>
            <div>
              <span>Legal status</span>
              <strong>${escapeHtml(entry.legalStatus)}</strong>
            </div>
            <div>
              <span>Denominations</span>
              <strong>${escapeHtml((entry.denominations || []).join(", "))}</strong>
            </div>
          </div>
          ${imageCredit}
          <h3>Sources</h3>
          <ul class="detail-sources">${sourceLinks(entry)}</ul>
        </div>
      </div>
    `;

    els.modal.hidden = false;
    document.body.classList.add("modal-open");
    setupImageFallbacks();
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function setupImageFallbacks() {
    document.querySelectorAll(".media-frame img").forEach((img) => {
      img.addEventListener(
        "error",
        () => {
          const entry = entries.find((item) => item.id === img.dataset.entryId);
          const frame = img.closest(".media-frame");
          if (!entry || !frame) return;
          frame.classList.add("generated");
          frame.innerHTML = renderGeneratedPlate(entry);
        },
        { once: true }
      );
    });
  }

  function syncStateFromInputs() {
    state.query = els.searchInput.value;
    state.era = els.eraFilter.value;
    state.type = els.typeFilter.value;
    state.status = els.statusFilter.value;
    state.imageOnly = els.imageOnly.checked;
  }

  function render() {
    renderTimeline();
    renderCards();
  }

  function resetFilters() {
    els.searchInput.value = "";
    els.eraFilter.value = "all";
    els.typeFilter.value = "all";
    els.statusFilter.value = "all";
    els.imageOnly.checked = false;
    syncStateFromInputs();
    render();
  }

  function exportData() {
    const payload = JSON.stringify(data, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "united-states-money-atlas-data.json";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  function init() {
    renderStats();
    fillSelect(els.eraFilter, sortByEra(unique(entries.map((entry) => entry.era))));
    fillSelect(els.typeFilter, unique(entries.map((entry) => entry.type)).sort());
    fillSelect(els.statusFilter, unique(entries.map((entry) => entry.status)).sort());
    renderSourceList();
    renderDenominations();
    render();

    [els.searchInput, els.eraFilter, els.typeFilter, els.statusFilter, els.imageOnly].forEach((control) => {
      control.addEventListener("input", () => {
        syncStateFromInputs();
        render();
      });
    });

    els.resetFilters.addEventListener("click", resetFilters);
    els.exportData.addEventListener("click", exportData);

    els.timeline.addEventListener("click", (event) => {
      const button = event.target.closest("[data-era]");
      if (!button) return;
      els.eraFilter.value = state.era === button.dataset.era ? "all" : button.dataset.era;
      syncStateFromInputs();
      render();
      document.querySelector("#atlas").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    els.cards.addEventListener("click", (event) => {
      const button = event.target.closest("[data-open-entry]");
      if (button) openModal(button.dataset.openEntry);
    });

    els.denominationCloud.addEventListener("click", (event) => {
      const button = event.target.closest("[data-denomination]");
      if (!button) return;
      els.searchInput.value = button.dataset.denomination;
      syncStateFromInputs();
      render();
      document.querySelector("#atlas").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.querySelectorAll("[data-close-modal]").forEach((control) => {
      control.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.modal.hidden) closeModal();
    });
  }

  init();
})();
