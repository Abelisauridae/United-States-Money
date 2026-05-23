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
    els.statImages.textContent = entries.filter((entry) => entry.image && entry.image.url).length;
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
    if (String(firstDenom).length <= 12) return firstDenom;
    return entry.type;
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

    const coinClass = entry.type.toLowerCase().includes("coin") ? " coin" : "";
    return `
      <div class="media-frame" aria-label="No official image linked">
        <div class="placeholder-money${coinClass}">${escapeHtml(placeholderLabel(entry))}</div>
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
      : "<p><strong>Image:</strong> No official source image linked yet.</p>";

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
          const coinClass = entry.type.toLowerCase().includes("coin") ? " coin" : "";
          frame.innerHTML = `<div class="placeholder-money${coinClass}">${escapeHtml(placeholderLabel(entry))}</div>`;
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
