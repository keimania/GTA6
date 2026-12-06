(() => {
  'use strict';

  const STORAGE_KEYS = {
    missions: 'gta6_completed_missions_v1',
    pillars: 'gta6_happy_pillars_v1',
    lastVisited: 'gta6_last_mission_v1',
    theme: 'color-scheme'
  };

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSave(key, value) {
    try {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    } catch {
      // Ignore storage quota / private mode failures gracefully
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Fallback for browsers without scroll-state container queries (Safari / Firefox)
  function initTopBarScrollFallback() {
    if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('container-type', 'scroll-state')) {
      return;
    }
    const bar = document.querySelector('.top-bar');
    if (!bar) return;
    let lastY = window.scrollY;
    window.addEventListener(
      'scroll',
      () => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const y = Math.max(0, Math.min(window.scrollY, maxScroll));
        if (y === lastY) return;
        bar.classList.toggle('is-hidden', y > lastY && y > bar.offsetHeight);
        lastY = y;
      },
      { passive: true }
    );
  }

  // Conditional light-dismiss fallback for <dialog closedby="any">
  function initDialogFallback() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    });
  }

  // Theme management (System / Dark / Light) using meta[name="color-scheme"]
  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme);
    } catch {
      return null;
    }
  }

  function applyTheme(choice) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;
    if (choice === 'dark' || choice === 'light') {
      meta.content = choice;
      try {
        localStorage.setItem(STORAGE_KEYS.theme, choice);
      } catch {}
    } else {
      meta.content = 'light dark';
      try {
        localStorage.removeItem(STORAGE_KEYS.theme);
      } catch {}
    }
    updateThemeButtons();
  }

  function updateThemeButtons() {
    const current = getStoredTheme() || 'system';
    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.themeChoice === current ? 'true' : 'false');
    });
  }

  // Image Lightbox Modal
  function openImageModal(src, title, caption) {
    const dialog = document.getElementById('image-dialog');
    if (!dialog) return;
    const img = document.getElementById('image-dialog-img');
    const heading = document.getElementById('image-dialog-title');
    const cap = document.getElementById('image-dialog-caption');
    if (img) {
      img.src = src;
      img.alt = title || '공략 지도 확대 이미지';
    }
    if (heading) heading.textContent = title || '전술 지도 확대';
    if (cap) cap.textContent = caption || '';
    dialog.showModal();
  }

  function bindImagePreviewButtons(root = document) {
    root.querySelectorAll('[data-zoom-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openImageModal(btn.dataset.zoomSrc, btn.dataset.zoomTitle, btn.dataset.zoomCaption);
      });
    });
  }

  // Settings & Backup Dialog wiring
  function initSettingsDialog() {
    const openBtn = document.getElementById('open-settings-btn');
    const dialog = document.getElementById('settings-dialog');
    if (!openBtn || !dialog) return;

    openBtn.addEventListener('click', () => {
      updateThemeButtons();
      dialog.showModal();
    });

    dialog.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice));
    });

    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.theme) {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.content = e.newValue || 'light dark';
        updateThemeButtons();
      }
    });

    const exportBtn = document.getElementById('export-progress-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const payload = {
          exportedAt: new Date().toISOString(),
          missions: safeParse(STORAGE_KEYS.missions, []),
          pillars: safeParse(STORAGE_KEYS.pillars, []),
          lastVisited: safeParse(STORAGE_KEYS.lastVisited, null)
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'gta6-guide-progress.json';
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const importInput = document.getElementById('import-progress-input');
    const importStatus = document.getElementById('import-status');
    if (importInput) {
      importInput.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          const data = JSON.parse(text);
          if (Array.isArray(data.missions)) safeSave(STORAGE_KEYS.missions, data.missions);
          if (Array.isArray(data.pillars)) safeSave(STORAGE_KEYS.pillars, data.pillars);
          if (data.lastVisited) safeSave(STORAGE_KEYS.lastVisited, data.lastVisited);
          if (importStatus) importStatus.textContent = '진행도 복원 완료! 새로고침하여 반영합니다.';
          setTimeout(() => location.reload(), 600);
        } catch {
          if (importStatus) importStatus.textContent = '올바른 JSON 백업 파일이 아닙니다.';
        }
      });
    }

    const resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        safeSave(STORAGE_KEYS.missions, []);
        safeSave(STORAGE_KEYS.pillars, []);
        safeSave(STORAGE_KEYS.lastVisited, null);
        location.reload();
      });
    }
  }

  // ==================== PAGE: INDEX ====================
  function renderHomePage() {
    const cfg = window.GTA6_DATA?.siteConfig;
    const missions = window.GTA6_DATA?.missions || [];
    if (!cfg) return;

    // Overall progress
    const completedSet = new Set(safeParse(STORAGE_KEYS.missions, []));
    const mainMissions = missions.filter((m) => m.type === 'main');
    const doneMain = mainMissions.filter((m) => completedSet.has(m.id)).length;
    const pct = mainMissions.length ? Math.round((doneMain / mainMissions.length) * 100) : 0;

    const summaryEl = document.getElementById('home-progress-text');
    const barEl = document.getElementById('home-progress-bar');
    if (summaryEl) summaryEl.textContent = `메인 미션 진행률: ${doneMain} / ${mainMissions.length} (${pct}%)`;
    if (barEl) barEl.style.width = `${pct}%`;

    // Continue link
    const continueEl = document.getElementById('continue-mission-link');
    const last = safeParse(STORAGE_KEYS.lastVisited, null);
    if (continueEl && last) {
      const found = missions.find((m) => m.id === last);
      if (found) {
        continueEl.textContent = `이어보기: [${found.order}] ${found.koTitle}`;
        continueEl.href = `./walkthrough.html#${found.id}`;
      }
    }

    // Happy ending 4-pillar checklist
    const pillarHost = document.getElementById('happy-pillars-list');
    if (pillarHost) {
      const donePillars = new Set(safeParse(STORAGE_KEYS.pillars, []));
      pillarHost.innerHTML = cfg.happyEndingPillars
        .map(
          (p) => `
          <label class="pillar-check">
            <input type="checkbox" data-pillar-id="${escapeHtml(p.id)}" ${donePillars.has(p.id) ? 'checked' : ''}>
            <div>
              <div class="pillar-title">${escapeHtml(p.title)}</div>
              <div class="pillar-desc">${escapeHtml(p.short)}</div>
              <div class="pillar-desc">${escapeHtml(p.detail)}</div>
            </div>
          </label>`
        )
        .join('');

      pillarHost.querySelectorAll('input[data-pillar-id]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const set = new Set(safeParse(STORAGE_KEYS.pillars, []));
          if (cb.checked) set.add(cb.dataset.pillarId);
          else set.delete(cb.dataset.pillarId);
          safeSave(STORAGE_KEYS.pillars, [...set]);
        });
      });
    }

    // Major external guides
    const guidesHost = document.getElementById('major-guides-grid');
    if (guidesHost) {
      guidesHost.innerHTML = cfg.majorGuides
        .map((g) => {
          const badgeClass = g.region === 'kr' ? 'tag-main' : g.region === 'us' ? 'tag-side' : 'tag-warn';
          return `
            <a class="ext-card" href="${escapeHtml(g.url)}" target="_blank" rel="noopener noreferrer">
              <div>
                <div class="tag-row">
                  <span class="tag ${badgeClass}">${escapeHtml(g.badge)}</span>
                </div>
                <div class="ext-card-title" style="margin-top:0.35rem">${escapeHtml(g.name)}</div>
                <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.25rem">${escapeHtml(g.desc)}</p>
              </div>
              <span style="font-size:0.82rem;font-weight:700;color:var(--accent-cyan)">새 창에서 열기 ↗</span>
            </a>`;
        })
        .join('');
    }

    // Update log
    const logHost = document.getElementById('update-log-list');
    if (logHost) {
      logHost.innerHTML = cfg.updateLogs
        .map(
          (u) => `
          <div class="card">
            <div class="tag-row">
              <span class="tag tag-happy">${escapeHtml(u.version)}</span>
              <span class="tag tag-neutral">${escapeHtml(u.date)}</span>
            </div>
            <ul class="bullet-list">
              ${u.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
            </ul>
          </div>`
        )
        .join('');
    }
  }

  // ==================== PAGE: WALKTHROUGH ====================
  function renderWalkthroughPage() {
    const chapters = window.GTA6_DATA?.chapters || [];
    const missions = window.GTA6_DATA?.missions || [];
    const host = document.getElementById('walkthrough-chapters-host');
    if (!host) return;

    let activeFilter = 'all';
    let searchQuery = '';

    const completedSet = new Set(safeParse(STORAGE_KEYS.missions, []));

    function updateProgressUI() {
      const mainList = missions.filter((m) => m.type === 'main');
      const doneMain = mainList.filter((m) => completedSet.has(m.id)).length;
      const pct = mainList.length ? Math.round((doneMain / mainList.length) * 100) : 0;
      const txt = document.getElementById('walkthrough-progress-text');
      const bar = document.getElementById('walkthrough-progress-bar');
      if (txt) txt.textContent = `메인 ${doneMain}/${mainList.length} 완료 (${pct}%)`;
      if (bar) bar.style.width = `${pct}%`;
    }

    function matchesFilter(m) {
      if (activeFilter === 'main' && m.type !== 'main') return false;
      if (activeFilter === 'side' && m.type !== 'side') return false;
      if (activeFilter === 'happy' && !m.happyEndingNote) return false;
      if (activeFilter === 'missable' && !m.missableNote && !m.safeCode) return false;
      if (activeFilter === 'todo' && completedSet.has(m.id)) return false;

      if (searchQuery) {
        const haystack = [
          m.koTitle,
          m.enTitle,
          m.region,
          m.character,
          m.happyEndingNote,
          m.missableNote,
          m.safeCode,
          m.reward,
          m.sideReason,
          ...(m.summaryBullets || [])
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(searchQuery)) return false;
      }
      return true;
    }

    function renderMissionCard(m) {
      const isDone = completedSet.has(m.id);
      const isSide = m.type === 'side';
      return `
        <article id="${escapeHtml(m.id)}" class="mission-card ${isSide ? 'is-side' : 'is-main'} ${isDone ? 'is-done' : ''}">
          <div class="mission-top">
            <label class="mission-check-wrap">
              <input type="checkbox" data-mission-id="${escapeHtml(m.id)}" ${isDone ? 'checked' : ''}>
              <div>
                <div class="tag-row" style="margin-bottom:0.2rem">
                  <span class="tag ${isSide ? 'tag-side' : 'tag-main'}">${isSide ? '★ 추천 사이드' : '메인 미션'} ${escapeHtml(m.order)}</span>
                  <span class="tag tag-neutral">${escapeHtml(m.character)}</span>
                  <span class="tag tag-neutral">${escapeHtml(m.region)}</span>
                </div>
                <div class="mission-title-ko">${escapeHtml(m.koTitle)}</div>
                <span class="mission-title-en">${escapeHtml(m.enTitle)}</span>
              </div>
            </label>
          </div>
          ${m.sideReason ? `<div class="callout callout-happy">👍 추천 이유: ${escapeHtml(m.sideReason)}</div>` : ''}
          <ul class="bullet-list">
            ${(m.summaryBullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
          ${m.happyEndingNote ? `<div class="callout callout-happy">${escapeHtml(m.happyEndingNote)}</div>` : ''}
          ${m.missableNote ? `<div class="callout callout-warn">${escapeHtml(m.missableNote)}</div>` : ''}
          ${m.safeCode ? `<div class="tag-row"><span class="tag tag-warn">🔑 금고 번호</span><span class="code-pill">${escapeHtml(m.safeCode)}</span></div>` : ''}
          ${m.reward ? `<div class="tag-row"><span class="tag tag-happy">🎁 보상: ${escapeHtml(m.reward)}</span></div>` : ''}
          ${
            m.mapAsset
              ? `<button type="button" class="map-preview-btn" data-zoom-src="${escapeHtml(m.mapAsset)}" data-zoom-title="${escapeHtml(m.koTitle)} 전술 지도" data-zoom-caption="${escapeHtml(m.enTitle)}">
                  <img src="${escapeHtml(m.mapAsset)}" alt="${escapeHtml(m.koTitle)} 공략 도해" width="960" height="520" loading="lazy">
                  <span class="map-caption"><span>🗺️ 전술 공략 도해 크게 보기</span><span>확대 🔍</span></span>
                </button>`
              : ''
          }
        </article>`;
    }

    function renderAllChapters() {
      const targetHash = location.hash ? location.hash.slice(1) : '';
      let targetChapter = '';
      if (targetHash) {
        const hit = missions.find((m) => m.id === targetHash);
        if (hit) targetChapter = hit.chapter;
      }

      const htmlParts = chapters
        .map((ch, idx) => {
          const list = missions.filter((m) => m.chapter === ch.id && matchesFilter(m));
          if (list.length === 0) return '';
          const shouldOpen =
            Boolean(searchQuery) ||
            activeFilter !== 'all' ||
            ch.id === targetChapter ||
            (!targetChapter && idx === 0);
          return `
            <details class="guide-accordion" id="${escapeHtml(ch.id)}" ${shouldOpen ? 'open' : ''}>
              <summary>
                <span>${escapeHtml(ch.koTitle)} <small style="font-weight:500;color:var(--text-muted)">(${escapeHtml(ch.enTitle)})</small></span>
                <span class="tag tag-neutral">${list.length}개</span>
              </summary>
              <div class="accordion-body">
                <p style="font-size:0.88rem;color:var(--text-muted)">📍 ${escapeHtml(ch.region)} — ${escapeHtml(ch.summary)}</p>
                <div class="grid-host">
                  <div class="card-grid">
                    ${list.map(renderMissionCard).join('')}
                  </div>
                </div>
              </div>
            </details>`;
        })
        .filter(Boolean);

      host.innerHTML =
        htmlParts.length > 0
          ? htmlParts.join('')
          : '<div class="card"><p>검색 또는 필터 조건에 일치하는 미션이 없습니다. 필터를 [전체]로 변경해 보세요.</p></div>';

      host.querySelectorAll('input[data-mission-id]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.missionId;
          if (cb.checked) {
            completedSet.add(id);
            safeSave(STORAGE_KEYS.lastVisited, id);
          } else {
            completedSet.delete(id);
          }
          safeSave(STORAGE_KEYS.missions, [...completedSet]);
          cb.closest('.mission-card')?.classList.toggle('is-done', cb.checked);
          updateProgressUI();
        });
      });

      bindImagePreviewButtons(host);
    }

    // Filter chips
    document.querySelectorAll('[data-mission-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.missionFilter;
        document.querySelectorAll('[data-mission-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderAllChapters();
      });
    });

    // IME-safe search input
    const searchInput = document.getElementById('mission-search-input');
    const searchForm = document.getElementById('mission-search-form');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderAllChapters();
      });
      searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          if (event.isComposing || event.keyCode === 229) return;
          searchQuery = searchInput.value.trim().toLowerCase();
          renderAllChapters();
        }
      });
    }
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (searchInput) {
          searchQuery = searchInput.value.trim().toLowerCase();
          renderAllChapters();
        }
      });
    }

    // Expand / Collapse all chapters
    const toggleAllBtn = document.getElementById('toggle-all-chapters-btn');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const expanded = toggleAllBtn.getAttribute('aria-expanded') === 'true';
        const next = !expanded;
        host.querySelectorAll('details.guide-accordion').forEach((d) => {
          d.open = next;
        });
        toggleAllBtn.setAttribute('aria-expanded', String(next));
        toggleAllBtn.textContent = next ? '모든 챕터 접기' : '모든 챕터 펼치기';
      });
    }

    updateProgressUI();
    renderAllChapters();
  }

  // ==================== PAGE: TIPS ====================
  function renderTipsPage() {
    const tips = window.GTA6_DATA?.tips;
    if (!tips) return;

    const ps5Host = document.getElementById('ps5-controls-grid');
    if (ps5Host) {
      ps5Host.innerHTML = tips.ps5Controls
        .map(
          (item) => `
          <article class="card">
            <div class="tag-row"><span class="tag tag-side">${escapeHtml(item.badge)}</span></div>
            <h3>${escapeHtml(item.title)}</h3>
            <ul class="bullet-list">${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
          </article>`
        )
        .join('');
    }

    const sysHost = document.getElementById('system-rules-grid');
    if (sysHost) {
      sysHost.innerHTML = tips.systemRules
        .map((r) => {
          const cls = r.level === 'critical' ? 'callout-danger' : r.level === 'warn' ? 'callout-warn' : 'card';
          return `
            <article class="${cls === 'card' ? 'card' : 'card'}">
              <h3>${escapeHtml(r.title)}</h3>
              <ul class="bullet-list">${r.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
            </article>`;
        })
        .join('');
    }

    const chTipsHost = document.getElementById('chapter-tips-grid');
    if (chTipsHost) {
      chTipsHost.innerHTML = tips.chapterTips
        .map(
          (ct) => `
          <article class="card">
            <h3>${escapeHtml(ct.chapter)}</h3>
            <ul class="bullet-list">${ct.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
          </article>`
        )
        .join('');
    }

    const safeBody = document.getElementById('safe-codes-tbody');
    if (safeBody) {
      safeBody.innerHTML = tips.safeCodes
        .map(
          (s) => `
          <tr>
            <td><strong>${escapeHtml(s.location)}</strong></td>
            <td>${escapeHtml(s.region)}</td>
            <td><span class="code-pill">${escapeHtml(s.code)}</span></td>
            <td>${escapeHtml(s.note)}</td>
          </tr>`
        )
        .join('');
    }

    const weaponsHost = document.getElementById('missable-weapons-grid');
    if (weaponsHost) {
      weaponsHost.innerHTML = tips.missableWeapons
        .map(
          (w) => `
          <article class="card">
            <div class="tag-row"><span class="tag tag-warn">⚠️ 놓치기 쉬운 한정 무기</span></div>
            <h3>${escapeHtml(w.name)}</h3>
            <p><strong>시기:</strong> ${escapeHtml(w.when)}</p>
            <p><strong>위치:</strong> ${escapeHtml(w.where)}</p>
            <p style="color:var(--text-muted)">${escapeHtml(w.tip)}</p>
          </article>`
        )
        .join('');
    }
  }

  // ==================== PAGE: CULTURE ====================
  function renderCulturePage() {
    const culture = window.GTA6_DATA?.culture;
    if (!culture) return;

    const appsHost = document.getElementById('culture-apps-grid');
    if (appsHost) {
      appsHost.innerHTML = culture.apps
        .map(
          (a) => `
          <article class="card">
            <div class="tag-row">
              <span class="tag tag-main">${escapeHtml(a.category)}</span>
              <span class="tag tag-neutral">원본: ${escapeHtml(a.parodyOf)}</span>
            </div>
            <h3>${escapeHtml(a.koName)}</h3>
            <p>${escapeHtml(a.desc)}</p>
            <div class="callout callout-happy">🇰🇷 한국 유저 팁: ${escapeHtml(a.koreanTip)}</div>
          </article>`
        )
        .join('');
    }

    const mediaHost = document.getElementById('culture-media-grid');
    if (mediaHost) {
      mediaHost.innerHTML = culture.magazinesAndMedia
        .map(
          (m) => `
          <article class="card">
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.desc)}</p>
          </article>`
        )
        .join('');
    }

    const regionsHost = document.getElementById('culture-regions-grid');
    if (regionsHost) {
      regionsHost.innerHTML = culture.regionsAndMemes
        .map(
          (r) => `
          <article class="card">
            <div class="tag-row"><span class="tag tag-side">실제 모델: ${escapeHtml(r.realModel)}</span></div>
            <h3>${escapeHtml(r.koName)}</h3>
            <p>${escapeHtml(r.memePoint)}</p>
          </article>`
        )
        .join('');
    }

    const brandBody = document.getElementById('culture-brands-tbody');
    if (brandBody) {
      brandBody.innerHTML = culture.brands
        .map(
          (b) => `
          <tr>
            <td><strong>${escapeHtml(b.game)}</strong></td>
            <td>${escapeHtml(b.real)}</td>
            <td>${escapeHtml(b.desc)}</td>
          </tr>`
        )
        .join('');
    }
  }

  // ==================== PAGE: ENDINGS ====================
  function renderEndingsPage() {
    const data = window.GTA6_DATA?.endings;
    if (!data) return;

    const happyHost = document.getElementById('happy-ending-detail');
    if (happyHost) {
      happyHost.innerHTML = `
        <div class="tag-row"><span class="tag tag-happy">진엔딩 / 표준 추천 루트</span></div>
        <h3>${escapeHtml(data.happyEnding.title)}</h3>
        <p>${escapeHtml(data.happyEnding.summary)}</p>
        <ul class="bullet-list">${data.happyEnding.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
        <div class="callout callout-happy">✨ 결말 요약: ${escapeHtml(data.happyEnding.outcome)}</div>
      `;
    }

    const branchHost = document.getElementById('ending-branches-list');
    if (branchHost) {
      branchHost.innerHTML = data.branches
        .map((b) => {
          const badgeClass = b.badge === 'best' ? 'tag-happy' : b.badge === 'mixed' ? 'tag-warn' : 'tag-bad';
          const badgeLabel = b.badge === 'best' ? '진엔딩' : b.badge === 'mixed' ? '혼합/우회' : '배드/비극';
          return `
            <article class="card">
              <div class="tag-row"><span class="tag ${badgeClass}">${badgeLabel}</span></div>
              <h3>${escapeHtml(b.name)}</h3>
              <p><strong>달성 조건:</strong> ${escapeHtml(b.conditions)}</p>
              <p style="color:var(--text-muted)"><strong>결과:</strong> ${escapeHtml(b.result)}</p>
            </article>`;
        })
        .join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTopBarScrollFallback();
    initDialogFallback();
    initSettingsDialog();
    bindImagePreviewButtons(document);

    const page = document.body.dataset.page;
    if (page === 'home') renderHomePage();
    if (page === 'walkthrough') renderWalkthroughPage();
    if (page === 'tips') renderTipsPage();
    if (page === 'culture') renderCulturePage();
    if (page === 'endings') renderEndingsPage();
  });
})();
