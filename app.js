/**
 * ============================================================================
 * PORTFOLIO APPLICATIELOGICA — RUDY DEVROEY
 * Rendert alle secties vanuit PORTFOLIO_DATA (data.js), verzorgt de
 * plannengalerij per dossier, volledig-scherm lightbox met zoom, filters,
 * plannenlijst (alle 19 originele bestanden), print-PDF en contactformulier.
 * ============================================================================
 */

(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA || (typeof PORTFOLIO_DATA !== "undefined" ? PORTFOLIO_DATA : null);
  if (!data) {
    console.error("PORTFOLIO_DATA niet gevonden. Controleer of data.js correct is geladen.");
    return;
  }

  const state = {
    activeCategory: "Alle",
    viewMode: "grid", // 'grid' | 'register'
    filteredProjects: [...data.projects],
    activeProjectIndex: -1,
    activeSlideIndex: 0,
    isLightboxZoomed: false,
    lastPreparedMailto: "",
    lastPreparedText: "",
    lastFocusedElement: null
  };

  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  function escapeHtml(str = "") {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function encodeAssetPath(path = "") {
    return path
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/");
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function getDisciplineIcon(index) {
    const icons = [
      // 3D BIM-kubus
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
        <path d="M12 22V12" />
        <path d="m21 7-9 5-9-5" />
      </svg>`,
      // Architectuurplan / Normenboek
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M3 10h10v10" />
        <path d="M13 10h8" />
        <path d="M9 4v6" />
      </svg>`,
      // Bouwknoop / detailtekenen
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M3 20h18" />
        <path d="M5 20V7h10v13" />
        <path d="M5 11h14" />
        <path d="M15 7h4v4" />
      </svg>`
    ];
    return icons[index % icons.length];
  }

  /* --------------------------------------------------------------------------
     Hero & Kerncijfers
     -------------------------------------------------------------------------- */
  function renderHero() {
    const { profile } = data;
    document.title = `${profile.name} — Portfolio Bouwkundig Tekenen & BIM`;

    $("#brand-initials").textContent = profile.initials;
    $("#header-name").textContent = profile.name;
    $("#header-role").textContent = profile.shortRole;
    $("#hero-school").textContent = profile.school;
    $("#hero-role").textContent = profile.heroEyebrow || profile.role;
    $("#hero-headline").textContent = profile.headline;
    $("#hero-subheadline").textContent = profile.subheadline;
    $("#hero-caption").textContent = profile.heroCaption;
    $("#hero-tag").textContent = profile.heroTag;

    const statusEl = $("#hero-status");
    if (profile.availability && profile.availability.active) {
      $("#hero-status-text").textContent = profile.availability.label;
      statusEl.hidden = false;
    } else {
      statusEl.hidden = true;
    }

    const heroImg = $("#hero-image");
    heroImg.src = encodeAssetPath(profile.heroImage);
    heroImg.alt = profile.heroImageAlt;

    $("#hero-open-parkeergarage").addEventListener("click", () => {
      state.activeCategory = "Alle";
      state.filteredProjects = [...data.projects];
      renderFilters();
      renderProjects();
      openProjectModal(0);
    });

    $("#metrics-bar").innerHTML = data.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-detail">${escapeHtml(m.detail)}</div>
        </div>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     Dossiers: Filters, Kaarten & Plannenlijst
     -------------------------------------------------------------------------- */
  function renderFilters() {
    const categories = ["Alle", ...new Set(data.projects.map((p) => p.category))];
    const container = $("#project-filters");

    container.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "Alle"
            ? data.projects.length
            : data.projects.filter((p) => p.category === cat).length;
        const activeClass = state.activeCategory === cat ? "is-active" : "";
        return `
          <button
            type="button"
            class="filter-pill ${activeClass}"
            role="tab"
            aria-selected="${state.activeCategory === cat}"
            data-category="${escapeHtml(cat)}"
          >
            <span>${escapeHtml(cat)}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      })
      .join("");

    $$(".filter-pill", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.category;
        state.filteredProjects =
          state.activeCategory === "Alle"
            ? [...data.projects]
            : data.projects.filter((p) => p.category === state.activeCategory);
        renderFilters();
        renderProjects();
      });
    });

    // Update totaal aantal originele documenten op de Register-knop
    const totalDocs = data.projects.reduce((acc, p) => acc + p.documents.length, 0);
    const regBtnSpan = $('.view-btn[data-view="register"] span');
    if (regBtnSpan) regBtnSpan.textContent = `Plannenlijst (${totalDocs})`;
  }

  function renderProjects() {
    const container = $("#projects-container");
    const list = state.filteredProjects;

    if (state.viewMode === "grid") {
      container.innerHTML = `
        <div class="projects-grid">
          ${list
            .map((p, idx) => {
              const mediaClass = p.coverType === "render" ? "is-render" : "is-drawing";
              const sheetLabel =
                p.gallery.length > 1
                  ? `${p.gallery.length} voorbeelden · ${p.documents.length} bestanden`
                  : `${p.documents.length} PDF-plan`;
              return `
                <article
                  class="project-card"
                  data-project-idx="${idx}"
                  tabindex="0"
                  role="button"
                  aria-label="Bekijk dossier: ${escapeHtml(p.title)}"
                >
                  <div class="project-card-media ${mediaClass}">
                    <img src="${encodeAssetPath(p.coverImage)}" alt="${escapeHtml(p.coverAlt)}" loading="lazy" />
                    <span class="project-code-tag">${escapeHtml(p.code)}</span>
                    <span class="project-sheet-count">${escapeHtml(sheetLabel)}</span>
                  </div>
                  <div class="project-card-body">
                    <div class="project-meta">
                      <span>${escapeHtml(p.category)}</span>
                      <span class="project-meta-year">${escapeHtml(p.dateLabel)}</span>
                    </div>
                    <h3 class="project-title">${escapeHtml(p.title)}</h3>
                    <p class="project-summary">${escapeHtml(p.summary)}</p>
                    <div class="project-scale">${escapeHtml(p.scale)}</div>
                    <div class="tag-row">
                      ${p.tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
                    </div>
                    <div class="project-card-cta">
                      <span>Bekijk plannen &amp; PDF's</span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      `;

      $$(".project-card", container).forEach((card) => {
        const idx = Number(card.dataset.projectIdx);
        card.addEventListener("click", () => openProjectModal(idx));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProjectModal(idx);
          }
        });
      });
    } else {
      // Volledige plannenlijst met directe PDF-links voor alle gefilterde dossiers
      const rows = list.flatMap((p) =>
        p.documents.map((doc) => ({
          projectCode: p.code,
          projectTitle: p.title,
          category: p.category,
          docCode: doc.code,
          docName: doc.name,
          scale: doc.scale,
          path: doc.path
        }))
      );

      container.innerHTML = `
        <div class="projects-table-wrap">
          <table class="projects-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Plan / Bestand</th>
                <th>Dossier</th>
                <th>Schaal</th>
                <th>Bestand</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr>
                  <td><span class="mono-badge">${escapeHtml(r.docCode)}</span></td>
                  <td>
                    <span class="table-project-title">${escapeHtml(r.docName)}</span>
                    <span class="table-project-loc">${escapeHtml(r.category)}</span>
                  </td>
                  <td class="mono-meta">${escapeHtml(r.projectCode)} · ${escapeHtml(r.projectTitle)}</td>
                  <td class="mono-meta">${escapeHtml(r.scale)}</td>
                  <td>
                    <a
                      href="${encodeAssetPath(r.path)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="table-open-link"
                    >
                      Open bestand ↗
                    </a>
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  /* --------------------------------------------------------------------------
     Dossier Modal & Interactieve Plannengalerij
     -------------------------------------------------------------------------- */
  function openProjectModal(index) {
    if (index < 0 || index >= state.filteredProjects.length) return;
    state.activeProjectIndex = index;
    state.activeSlideIndex = 0;
    state.lastFocusedElement = document.activeElement;

    const modal = $("#project-modal");
    renderModalProject();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $(".modal-dialog", modal).focus();
  }

  function renderModalProject() {
    const project = state.filteredProjects[state.activeProjectIndex];
    if (!project) return;

    $("#modal-code").textContent = project.code;
    $("#modal-category").textContent = project.category;
    $("#modal-year").textContent = project.dateLabel;
    $("#modal-title").textContent = project.title;
    $("#modal-summary").textContent = project.summary;

    $("#modal-specs").innerHTML = `
      <div class="modal-spec-cell">
        <dt>Vak / Kader</dt>
        <dd>${escapeHtml(project.course)}</dd>
      </div>
      <div class="modal-spec-cell">
        <dt>Locatie</dt>
        <dd>${escapeHtml(project.location)}</dd>
      </div>
      <div class="modal-spec-cell">
        <dt>Schaal &amp; Omvang</dt>
        <dd>${escapeHtml(project.scale)}</dd>
      </div>
      <div class="modal-spec-cell">
        <dt>Software &amp; Norm</dt>
        <dd>${escapeHtml(project.software)}</dd>
      </div>
    `;

    $("#modal-assignment").textContent = project.assignment;
    $("#modal-technical").textContent = project.technicalDetails;
    $("#modal-highlights").innerHTML = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    // Originele PDF- & bestandslijst
    $("#modal-docs-count").textContent =
      project.documents.length === 1
        ? "1 ORIGINEEL BESTAND"
        : `${project.documents.length} ORIGINELE BESTANDEN`;

    $("#modal-docs-list").innerHTML = project.documents
      .map(
        (doc) => `
        <a
          href="${encodeAssetPath(doc.path)}"
          target="_blank"
          rel="noopener noreferrer"
          class="doc-item"
        >
          <span class="doc-item-info">
            <span class="doc-item-code">${escapeHtml(doc.code)} · ${escapeHtml(doc.scale)}</span>
            <span class="doc-item-name" title="${escapeHtml(doc.name)}">${escapeHtml(doc.name)}</span>
          </span>
          <span class="doc-item-action">Open ↗</span>
        </a>
      `
      )
      .join("");

    $("#modal-tags").innerHTML = project.tags
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    // Thumbnails opbouwen
    const thumbsEl = $("#gallery-thumbs");
    if (project.gallery.length > 1) {
      thumbsEl.hidden = false;
      thumbsEl.innerHTML = project.gallery
        .map(
          (slide, sIdx) => `
          <button
            type="button"
            class="thumb-btn ${sIdx === state.activeSlideIndex ? "is-active" : ""}"
            data-slide-idx="${sIdx}"
          >
            <span class="thumb-img-box ${slide.type === "render" ? "is-render" : ""}">
              <img src="${encodeAssetPath(slide.image)}" alt="${escapeHtml(slide.title)}" loading="lazy" />
            </span>
            <span class="thumb-label">${escapeHtml(slide.code)}</span>
          </button>
        `
        )
        .join("");

      $$(".thumb-btn", thumbsEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeSlideIndex = Number(btn.dataset.slideIdx);
          renderActiveSlide();
        });
      });
    } else {
      thumbsEl.hidden = true;
      thumbsEl.innerHTML = "";
    }

    renderActiveSlide();

    const total = state.filteredProjects.length;
    $("#modal-counter").textContent = `${state.activeProjectIndex + 1} / ${total}`;
    $("#modal-prev").disabled = total <= 1;
    $("#modal-next").disabled = total <= 1;
    $("#modal-scroll-body").scrollTop = 0;
  }

  function renderActiveSlide() {
    const project = state.filteredProjects[state.activeProjectIndex];
    if (!project) return;
    const slide = project.gallery[state.activeSlideIndex] || project.gallery[0];
    if (!slide) return;

    const wrap = $("#gallery-main-wrap");
    wrap.classList.toggle("is-render", slide.type === "render");

    const img = $("#gallery-active-img");
    img.src = encodeAssetPath(slide.image);
    img.alt = slide.title;

    $("#gallery-active-code").textContent = slide.code;
    $("#gallery-active-title").textContent = slide.title;

    const fileLink = $("#gallery-open-file");
    fileLink.href = encodeAssetPath(slide.file || project.primaryPdf);
    $("span", fileLink).textContent = `${slide.fileLabel || "Open PDF"} ↗`;

    $$("#gallery-thumbs .thumb-btn").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.slideIdx) === state.activeSlideIndex);
    });
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    if (modal.hidden) return;
    closeLightbox();
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function stepModal(delta) {
    const total = state.filteredProjects.length;
    if (total <= 1) return;
    state.activeProjectIndex = (state.activeProjectIndex + delta + total) % total;
    state.activeSlideIndex = 0;
    renderModalProject();
  }

  /* --------------------------------------------------------------------------
     Fullscreen Lightbox met Zoom
     -------------------------------------------------------------------------- */
  function openLightbox() {
    const project = state.filteredProjects[state.activeProjectIndex];
    if (!project) return;
    const slide = project.gallery[state.activeSlideIndex] || project.gallery[0];
    if (!slide) return;

    state.isLightboxZoomed = false;
    $("#lightbox-code").textContent = slide.code;
    $("#lightbox-title").textContent = slide.title;
    const img = $("#lightbox-img");
    img.src = encodeAssetPath(slide.image);
    img.alt = slide.title;
    $("#lightbox-open-pdf").href = encodeAssetPath(slide.file || project.primaryPdf);
    updateLightboxZoomUI();
    $("#lightbox").hidden = false;
  }

  function updateLightboxZoomUI() {
    const canvas = $("#lightbox-canvas");
    const btn = $("#lightbox-zoom-toggle");
    canvas.classList.toggle("is-zoomed", state.isLightboxZoomed);
    btn.textContent = state.isLightboxZoomed ? "Passend (100%)" : "Inzoomen (180%)";
  }

  function closeLightbox() {
    const lb = $("#lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    state.isLightboxZoomed = false;
  }

  /* --------------------------------------------------------------------------
     Vaardigheden, Opleiding, Over Mij, Contact & Footer
     -------------------------------------------------------------------------- */
  function renderSkillsAndEducation() {
    $("#disciplines-grid").innerHTML = data.disciplines
      .map(
        (d, i) => `
        <article class="discipline-card reveal">
          <div class="discipline-head">
            <div class="discipline-icon">${getDisciplineIcon(i)}</div>
            <span class="discipline-code">${escapeHtml(d.code)}</span>
          </div>
          <h3 class="discipline-title">${escapeHtml(d.title)}</h3>
          <p class="discipline-desc">${escapeHtml(d.description)}</p>
          <ul class="discipline-list">
            ${d.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");

    $("#stack-grid").innerHTML = data.techStack
      .map(
        (group) => `
        <div class="stack-card reveal">
          <h4 class="stack-group-title">${escapeHtml(group.group)}</h4>
          <div class="stack-items">
            ${group.items.map((item) => `<span class="stack-chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>
      `
      )
      .join("");

    $("#education-list").innerHTML = data.education
      .map(
        (edu) => `
        <article class="edu-card-full reveal">
          <div class="edu-top">
            <h3 class="edu-title">${escapeHtml(edu.title)}</h3>
            <span class="edu-period">${escapeHtml(edu.period)}</span>
          </div>
          <div class="edu-inst">${escapeHtml(edu.institution)}</div>
          <p class="edu-summary">${escapeHtml(edu.summary)}</p>
          <ul class="edu-highlights">
            ${edu.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }

  function renderAboutAndContact() {
    const { profile, contact } = data;

    $("#about-title").textContent = profile.aboutTitle;
    $("#about-initials").textContent = profile.initials;
    $("#about-paragraphs").innerHTML = profile.aboutParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    const languagesStr = profile.languages.map((l) => `${l.name} (${l.level})`).join(" · ");
    const interestsRow =
      profile.interests && profile.interests.length
        ? `<div class="spec-row"><dt>Interesses</dt><dd>${escapeHtml(profile.interests.join(" · "))}</dd></div>`
        : "";
    $("#about-specs").innerHTML = `
      <div class="spec-row"><dt>Naam</dt><dd>${escapeHtml(profile.name)}</dd></div>
      <div class="spec-row"><dt>Opleiding</dt><dd>${escapeHtml(profile.school)}</dd></div>
      <div class="spec-row"><dt>Regio</dt><dd>${escapeHtml(profile.location)}</dd></div>
      <div class="spec-row"><dt>Kernfocus</dt><dd>${escapeHtml(profile.shortRole)}</dd></div>
      <div class="spec-row"><dt>Talen</dt><dd>${escapeHtml(languagesStr)}</dd></div>
      ${interestsRow}
    `;

    $("#contact-lead").textContent = contact.availabilityNote;
    $("#contact-note").textContent = contact.portfolioNote;

    const channels = [];
    if (contact.email) {
      channels.push(`
        <div class="channel-row">
          <div>
            <span class="channel-label">E-mail</span>
            <a href="mailto:${encodeURIComponent(contact.email)}" class="channel-value">${escapeHtml(contact.email)}</a>
          </div>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(contact.email)}">Kopieer</button>
        </div>
      `);
    }
    if (contact.phone) {
      channels.push(`
        <div class="channel-row">
          <div>
            <span class="channel-label">Telefoon</span>
            <a href="tel:${escapeHtml(contact.phone.replace(/\s+/g, ""))}" class="channel-value">${escapeHtml(contact.phone)}</a>
          </div>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(contact.phone)}">Kopieer</button>
        </div>
      `);
    }
    if (contact.address) {
      channels.push(`
        <div class="channel-row">
          <div>
            <span class="channel-label">Adres</span>
            <span class="channel-value">${escapeHtml(contact.address)}</span>
          </div>
        </div>
      `);
    }
    channels.push(`
      <div class="channel-row">
        <div>
          <span class="channel-label">Regio</span>
          <span class="channel-value">${escapeHtml(contact.location)}</span>
        </div>
      </div>
    `);
    $("#contact-channels").innerHTML = channels.join("");

    if (contact.linkedin) {
      $("#contact-socials").innerHTML = `
        <a href="${escapeHtml(contact.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">LinkedIn ↗</a>
      `;
    }

    $$(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Gekopieerd: ${value}`);
        } catch {
          showToast(`Kopieer handmatig: ${value}`);
        }
      });
    });

    $("#footer-name").textContent = profile.name;
    $("#footer-copy").textContent = `© ${new Date().getFullYear()} · ${profile.role}`;
  }

  /* --------------------------------------------------------------------------
     Event Listeners
     -------------------------------------------------------------------------- */
  function bindEvents() {
    const handlePrint = () => window.print();
    $("#print-btn").addEventListener("click", handlePrint);
    $("#mobile-print-btn").addEventListener("click", () => {
      toggleMobileMenu(false);
      handlePrint();
    });

    const menuBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");
    function toggleMobileMenu(force) {
      const open = typeof force === "boolean" ? force : mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    }
    menuBtn.addEventListener("click", () => toggleMobileMenu());
    $$(".mobile-nav-link").forEach((link) => link.addEventListener("click", () => toggleMobileMenu(false)));

    // View toggle
    $$(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextView = btn.dataset.view;
        if (nextView === state.viewMode) return;
        state.viewMode = nextView;
        $$(".view-btn").forEach((b) => {
          const active = b.dataset.view === nextView;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderProjects();
      });
    });

    // Modal & Lightbox
    $("#modal-close").addEventListener("click", closeProjectModal);
    $("#modal-prev").addEventListener("click", () => stepModal(-1));
    $("#modal-next").addEventListener("click", () => stepModal(1));
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });

    $("#gallery-zoom-btn").addEventListener("click", openLightbox);
    $("#gallery-main-wrap").addEventListener("click", openLightbox);
    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox-zoom-toggle").addEventListener("click", () => {
      state.isLightboxZoomed = !state.isLightboxZoomed;
      updateLightboxZoomUI();
    });
    $("#lightbox-img").addEventListener("click", () => {
      state.isLightboxZoomed = !state.isLightboxZoomed;
      updateLightboxZoomUI();
    });
    $("#lightbox-canvas").addEventListener("click", (e) => {
      if (e.target.id === "lightbox-canvas") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      const lb = $("#lightbox");
      if (!lb.hidden) {
        if (e.key === "Escape") closeLightbox();
        return;
      }
      const modal = $("#project-modal");
      if (modal.hidden) return;
      if (e.key === "Escape") closeProjectModal();
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    });

    // Contactformulier
    const form = $("#contact-form");
    const errorEl = $("#form-error");
    const successEl = $("#form-success");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errorEl.hidden = true;

      const name = $("#input-name").value.trim();
      const email = $("#input-email").value.trim();
      const company = $("#input-company").value.trim();
      const topic = $("#input-topic").value.trim() || "Bericht via portfolio";
      const message = $("#input-message").value.trim();

      if (!name || !email || !message) {
        errorEl.textContent = "Vul alstublieft uw naam, e-mailadres en bericht in.";
        errorEl.hidden = false;
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = "Controleer of het e-mailadres geldig is.";
        errorEl.hidden = false;
        return;
      }

      const subject = `[Portfolio Rudy Devroey] ${topic} — ${name}`;
      const bodyLines = [
        `Naam: ${name}`,
        `E-mail: ${email}`,
        company ? `Bureau / Bedrijf: ${company}` : null,
        `Onderwerp: ${topic}`,
        "",
        "Bericht:",
        message
      ].filter((line) => line !== null);

      const bodyText = bodyLines.join("\n");
      state.lastPreparedText = `${subject}\n\n${bodyText}`;
      state.lastPreparedMailto = `mailto:${encodeURIComponent(data.contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

      $("#mailto-launch-btn").href = state.lastPreparedMailto;
      successEl.hidden = false;
      showToast("Bericht voorbereid.");
    });

    $("#copy-message-btn").addEventListener("click", async () => {
      if (!state.lastPreparedText) return;
      try {
        await navigator.clipboard.writeText(state.lastPreparedText);
        showToast("Berichttekst gekopieerd naar klembord.");
      } catch {
        showToast("Kopiëren mislukt — gebruik de knop 'Open in e-mailapp'.");
      }
    });

    $("#reset-form-btn").addEventListener("click", () => {
      form.reset();
      successEl.hidden = true;
      errorEl.hidden = true;
    });

    // Scroll spy & header
    const header = $("#site-header");
    const sections = $$("main section[id]");
    const navLinks = $$(".main-nav .nav-link");
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      let currentId = "";
      const pos = window.scrollY + 140;
      sections.forEach((sec) => {
        if (pos >= sec.offsetTop) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href").slice(1) === currentId);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px" }
    );
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  renderHero();
  renderFilters();
  renderProjects();
  renderSkillsAndEducation();
  renderAboutAndContact();
  bindEvents();
  initScrollReveal();
})();
