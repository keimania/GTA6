(() => {
  'use strict';

  const STORAGE_KEYS = {
    missions: 'gta6_completed_missions_v1',
    pillars: 'gta6_happy_pillars_v1',
    missables: 'gta6_missables_v1',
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
          missables: safeParse(STORAGE_KEYS.missables, []),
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
          if (Array.isArray(data.missables)) safeSave(STORAGE_KEYS.missables, data.missables);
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
        safeSave(STORAGE_KEYS.missables, []);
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
        continueEl.href = `./walkthrough.html?open=${encodeURIComponent(found.id)}#${found.id}`;
      }
    }

    // Chapter 1~5 Roadmap Cards
    const chaptersHost = document.getElementById('home-chapters-roadmap');
    const chapters = window.GTA6_DATA?.chapters || [];
    if (chaptersHost && chapters.length) {
      chaptersHost.innerHTML = chapters
        .map((ch) => {
          const chMain = mainMissions.filter((m) => m.chapter === ch.id);
          const chDone = chMain.filter((m) => completedSet.has(m.id)).length;
          const chPct = chMain.length ? Math.round((chDone / chMain.length) * 100) : 0;
          return `
            <article class="card">
              <div class="tag-row" style="justify-content:space-between">
                <span class="tag tag-main">Chapter ${escapeHtml(ch.number)}</span>
                <span class="tag tag-neutral">${chDone} / ${chMain.length} (${chPct}%)</span>
              </div>
              <h3>${escapeHtml(ch.koTitle)}</h3>
              <p style="font-size:0.8rem;color:var(--text-muted);margin-top:-0.25rem">${escapeHtml(ch.enTitle)} · ${escapeHtml(ch.region)}</p>
              <div class="progress-bar-wrap" aria-hidden="true" style="height:7px">
                <div class="progress-bar-fill" style="width:${chPct}%"></div>
              </div>
              <p style="font-size:0.85rem;color:var(--text-main)">${escapeHtml(ch.summary)}</p>
              <a href="./walkthrough.html#${escapeHtml(ch.id)}" style="font-size:0.84rem;font-weight:800;margin-top:auto">이 챕터 공략 열기 →</a>
            </article>`;
        })
        .join('');
    }

    // Missables 8-point checklist
    const missablesHost = document.getElementById('missables-timeline-list');
    if (missablesHost && Array.isArray(cfg.missableTimeline)) {
      const doneMissables = new Set(safeParse(STORAGE_KEYS.missables, []));
      missablesHost.innerHTML = cfg.missableTimeline
        .map(
          (ms) => `
          <label class="pillar-check">
            <input type="checkbox" data-missable-id="${escapeHtml(ms.id)}" ${doneMissables.has(ms.id) ? 'checked' : ''}>
            <div>
              <div class="tag-row" style="margin-bottom:0.2rem"><span class="tag tag-warn">${escapeHtml(ms.when)}</span></div>
              <div class="pillar-title">${escapeHtml(ms.item)}</div>
              <div class="pillar-desc">${escapeHtml(ms.benefit)}</div>
            </div>
          </label>`
        )
        .join('');

      missablesHost.querySelectorAll('input[data-missable-id]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const set = new Set(safeParse(STORAGE_KEYS.missables, []));
          if (cb.checked) set.add(cb.dataset.missableId);
          else set.delete(cb.dataset.missableId);
          safeSave(STORAGE_KEYS.missables, [...set]);
        });
      });
    }

    // Global cross-page search on Home
    const globalInput = document.getElementById('global-search-input');
    const globalForm = document.getElementById('global-search-form');
    const globalResults = document.getElementById('global-search-results');

    function runGlobalSearch() {
      if (!globalInput || !globalResults) return;
      const q = globalInput.value.trim().toLowerCase();
      if (!q) {
        globalResults.hidden = true;
        globalResults.innerHTML = '';
        return;
      }

      const hits = [];

      // Search missions
      for (const m of missions) {
        const text = [m.koTitle, m.enTitle, m.region, m.happyEndingNote, m.missableNote, m.safeCode, m.reward, ...(m.summaryBullets || []), ...(m.steps || []), ...(m.stuckTips || [])].join(' ').toLowerCase();
        if (text.includes(q)) {
          hits.push({
            badge: m.type === 'side' ? '★ 추천 사이드' : `메인 ${m.order}`,
            badgeCls: m.type === 'side' ? 'tag-side' : 'tag-main',
            title: `${m.koTitle} (${m.enTitle})`,
            desc: (m.summaryBullets && m.summaryBullets[0]) || m.region,
            href: `./walkthrough.html?open=${encodeURIComponent(m.id)}#${m.id}`
          });
        }
        if (hits.length >= 8) break;
      }

      // Search tips & safe codes & weapons
      const tips = window.GTA6_DATA?.tips;
      if (tips && hits.length < 12) {
        for (const s of tips.safeCodes || []) {
          if ([s.location, s.region, s.code, s.note].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: `금고 ${s.code}`,
              badgeCls: 'tag-warn',
              title: s.location,
              desc: `${s.region} · 비밀번호: ${s.code}`,
              href: './tips.html#safe-codes-heading'
            });
          }
        }
        for (const w of tips.recommendedWeapons || []) {
          if ([w.name, w.tier, w.where, w.usage].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: w.tier,
              badgeCls: 'tag-happy',
              title: w.name,
              desc: w.where,
              href: './tips.html#weapons-heading'
            });
          }
        }
        for (const mm of tips.moneyMethods || []) {
          if ([mm.phase, mm.title, mm.payout, ...(mm.bullets || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: '💰 돈벌이',
              badgeCls: 'tag-happy',
              title: mm.title,
              desc: mm.payout,
              href: './tips.html#money-heading'
            });
          }
        }
        for (const st of tips.ps5Settings || []) {
          if ([st.badge, st.title, ...(st.bullets || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: '⚙️ PS5 설정',
              badgeCls: 'tag-side',
              title: st.title,
              desc: st.bullets?.[0] || '',
              href: './tips.html#settings-heading'
            });
          }
        }
        for (const grp of tips.controlTables || []) {
          for (const row of grp.rows || []) {
            if ([row.action, row.keys, row.tip].join(' ').toLowerCase().includes(q)) {
              hits.push({
                badge: '🎮 PS5 조작',
                badgeCls: 'tag-main',
                title: `${row.action} → ${row.keys}`,
                desc: row.tip,
                href: './tips.html#keymap-heading'
              });
              if (hits.length >= 14) break;
            }
          }
        }
        for (const sv of tips.survivalAndRobbery || []) {
          if ([sv.badge, sv.title, ...(sv.bullets || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: `💊 ${sv.badge}`,
              badgeCls: 'tag-happy',
              title: sv.title,
              desc: sv.bullets?.[0] || '',
              href: './tips.html#survival-heading'
            });
          }
        }
        for (const st of tips.stealthAndNonLethal || []) {
          if ([st.badge, st.title, ...(st.bullets || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: `🥷 ${st.badge}`,
              badgeCls: 'tag-main',
              title: st.title,
              desc: st.bullets?.[0] || '',
              href: './tips.html#stealth-heading'
            });
          }
        }
        for (const pv of tips.policeAndVehicles || []) {
          if ([pv.badge, pv.title, ...(pv.bullets || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: `🚓 ${pv.badge}`,
              badgeCls: 'tag-side',
              title: pv.title,
              desc: pv.bullets?.[0] || '',
              href: './tips.html#police-heading'
            });
          }
        }
        for (const sr of tips.systemRules || []) {
          if ([sr.title, ...(sr.bullets || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: '🚨 핵심 수칙',
              badgeCls: 'tag-bad',
              title: sr.title,
              desc: sr.bullets?.[0] || '',
              href: './tips.html#system-rules-grid'
            });
          }
        }
        for (const ct of tips.chapterTips || []) {
          if ([ct.chapter, ...(ct.bullets || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: `📌 ${ct.chapter}`,
              badgeCls: 'tag-side',
              title: `${ct.chapter} 무스포 팁`,
              desc: ct.bullets?.[0] || '',
              href: './tips.html#chapter-tips-grid'
            });
          }
        }
        if (tips.cheatsGuide && Array.isArray(tips.cheatsGuide.codes)) {
          for (const ch of tips.cheatsGuide.codes) {
            if ([ch.name, ch.category, ch.input, ch.unlock].join(' ').toLowerCase().includes(q)) {
              hits.push({
                badge: `🕹️ ${ch.category}`,
                badgeCls: 'tag-warn',
                title: `${ch.name} (${ch.input})`,
                desc: ch.unlock,
                href: './tips.html#cheats-heading'
              });
              if (hits.length >= 16) break;
            }
          }
        }
      }

      // Search culture articles, slang, brands
      const culture = window.GTA6_DATA?.culture;
      if (culture && hits.length < 16) {
        for (const a of culture.articles || []) {
          if ([a.tag, a.title, a.subtitle, a.lead, ...(a.points || [])].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: '🇺🇸 문화해설',
              badgeCls: 'tag-side',
              title: a.title,
              desc: a.subtitle,
              href: `./culture.html#${a.id}`
            });
          }
          if (hits.length >= 16) break;
        }
        for (const sl of culture.slang || []) {
          if ([sl.term, sl.origin, sl.meaning].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: '🗣️ 슬랭',
              badgeCls: 'tag-neutral',
              title: sl.term,
              desc: sl.meaning,
              href: './culture.html#culture-slang-heading'
            });
          }
          if (hits.length >= 18) break;
        }
        for (const b of culture.brands || []) {
          if ([b.game, b.real, b.desc].join(' ').toLowerCase().includes(q)) {
            hits.push({
              badge: '🍔 브랜드',
              badgeCls: 'tag-neutral',
              title: `${b.game} ↔ ${b.real}`,
              desc: b.desc,
              href: './culture.html#culture-brands-heading'
            });
          }
          if (hits.length >= 20) break;
        }
      }

      globalResults.hidden = false;
      globalResults.innerHTML = hits.length
        ? hits
            .slice(0, 12)
            .map(
              (h) => `
              <a class="ext-card" href="${escapeHtml(h.href)}" style="padding:0.7rem 0.85rem">
                <div class="tag-row">
                  <span class="tag ${h.badgeCls}">${escapeHtml(h.badge)}</span>
                  <strong style="color:var(--text-strong);font-size:0.92rem">${escapeHtml(h.title)}</strong>
                </div>
                <p style="font-size:0.83rem;color:var(--text-muted)">${escapeHtml(h.desc)}</p>
              </a>`
            )
            .join('')
        : '<div class="card" style="padding:0.7rem"><p style="font-size:0.88rem">일치하는 검색 결과가 없습니다.</p></div>';
    }

    if (globalInput) {
      globalInput.addEventListener('input', runGlobalSearch);
      globalInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          if (event.isComposing || event.keyCode === 229) return;
          runGlobalSearch();
        }
      });
    }
    if (globalForm) {
      globalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runGlobalSearch();
      });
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

    // Patch status brief (2026-12-31)
    const patchHost = document.getElementById('patch-status-host');
    if (patchHost && cfg.patchStatus) {
      const ps = cfg.patchStatus;
      patchHost.innerHTML = `
        <div class="tag-row">
          <span class="tag tag-happy">최신 공식: PS5 ${escapeHtml(ps.latestPs5Version)}</span>
          <span class="tag tag-neutral">배포일: ${escapeHtml(ps.latestPatchDate)}</span>
          <span class="tag tag-side">확인일: ${escapeHtml(ps.checkedDate)}</span>
        </div>
        <p style="font-size:0.9rem"><strong>📦 용량:</strong> ${escapeHtml(ps.downloadSize)}</p>
        <p style="font-size:0.88rem;color:var(--text-muted)"><strong>🌐 멀티·PC 현황:</strong> ${escapeHtml(ps.onlineStatus)}</p>
        <p style="font-size:0.88rem;color:var(--text-muted)"><strong>🏆 최신 이슈:</strong> ${escapeHtml(ps.awardsNote)}</p>
        <div class="callout callout-danger">${escapeHtml(ps.fakePatchWarning)}</div>
        <div class="grid-host">
          <div class="card-grid three-col">
            ${(ps.highlights || [])
              .map(
                (h) => `
                <article class="card">
                  <div class="tag-row">
                    <span class="tag tag-main">${escapeHtml(h.version)}</span>
                    <span class="tag tag-neutral">${escapeHtml(h.date)}</span>
                  </div>
                  <p style="font-size:0.85rem">${escapeHtml(h.summary)}</p>
                </article>`
              )
              .join('')}
          </div>
        </div>
      `;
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
          m.trigger,
          ...(m.summaryBullets || []),
          ...(m.steps || []),
          ...(m.stuckTips || [])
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
      const stepCount = (m.steps || []).length;
      return `
        <article id="${escapeHtml(m.id)}" class="mission-card ${isSide ? 'is-side' : 'is-main'} ${isDone ? 'is-done' : ''}">
          <div class="mission-top">
            <div class="mission-check-wrap" style="flex:1">
              <input type="checkbox" aria-label="${escapeHtml(m.koTitle)} 완료 체크" data-mission-id="${escapeHtml(m.id)}" ${isDone ? 'checked' : ''}>
              <button type="button" class="mission-open-trigger" data-open-mission="${escapeHtml(m.id)}">
                <div class="tag-row" style="margin-bottom:0.2rem">
                  <span class="tag ${isSide ? 'tag-side' : 'tag-main'}">${isSide ? '★ 추천 사이드' : '메인 미션'} ${escapeHtml(m.order)}</span>
                  <span class="tag tag-neutral">${escapeHtml(m.character)}</span>
                  <span class="tag tag-neutral">${escapeHtml(m.region)}</span>
                </div>
                <div class="mission-title-ko">${escapeHtml(m.koTitle)}</div>
                <span class="mission-title-en">${escapeHtml(m.enTitle)}</span>
              </button>
            </div>
          </div>
          ${m.sideReason ? `<div class="callout callout-happy">👍 추천 이유: ${escapeHtml(m.sideReason)}</div>` : ''}
          <ul class="bullet-list">
            ${(m.summaryBullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
          ${m.happyEndingNote ? `<div class="callout callout-happy">${escapeHtml(m.happyEndingNote)}</div>` : ''}
          ${m.missableNote ? `<div class="callout callout-warn">${escapeHtml(m.missableNote)}</div>` : ''}
          ${m.safeCode ? `<div class="tag-row"><span class="tag tag-warn">🔑 금고 번호</span><span class="code-pill">${escapeHtml(m.safeCode)}</span></div>` : ''}
          ${m.reward ? `<div class="tag-row"><span class="tag tag-happy">🎁 보상: ${escapeHtml(m.reward)}</span></div>` : ''}
          <div class="mission-footer-row">
            <span style="font-size:0.8rem;color:var(--text-muted)">${stepCount ? `단계별 상세 공략 ${stepCount}스텝 · 막힘 방지 팁` : '상세 공략 보기'}</span>
            <button type="button" class="detail-open-btn" data-open-mission="${escapeHtml(m.id)}">📖 상세 공략 보기</button>
          </div>
        </article>`;
    }

    function openMissionModal(missionId) {
      const dialog = document.getElementById('mission-dialog');
      const titleEl = document.getElementById('mission-dialog-title');
      const bodyEl = document.getElementById('mission-dialog-body');
      if (!dialog || !bodyEl) return;

      const idx = missions.findIndex((item) => item.id === missionId);
      if (idx === -1) return;
      const m = missions[idx];
      const prevM = idx > 0 ? missions[idx - 1] : null;
      const nextM = idx < missions.length - 1 ? missions[idx + 1] : null;
      const isSide = m.type === 'side';
      const isDone = completedSet.has(m.id);

      if (titleEl) {
        titleEl.textContent = `[${m.order}] ${m.koTitle}`;
      }

      bodyEl.innerHTML = `
        <div class="tag-row" style="justify-content:space-between;align-items:center">
          <div class="tag-row">
            <span class="tag ${isSide ? 'tag-side' : 'tag-main'}">${isSide ? '★ 추천 사이드' : '메인 미션'}</span>
            <span class="tag tag-neutral">조작: ${escapeHtml(m.character)}</span>
            <span class="tag tag-neutral">지역: ${escapeHtml(m.region)}</span>
          </div>
          <button type="button" id="modal-toggle-done-btn" class="${isDone ? 'btn-primary' : 'btn-secondary'}" style="min-height:38px;padding:0.35rem 0.75rem;font-size:0.84rem">
            ${isDone ? '✅ 완료됨 (해제)' : '⬜ 완료 체크'}
          </button>
        </div>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-top:-0.35rem">영문 원명: <strong>${escapeHtml(m.enTitle)}</strong></p>

        ${m.trigger ? `<div class="detail-block"><h2>🎯 시작 조건 및 사전 준비</h2><p style="font-size:0.9rem">${escapeHtml(m.trigger)}</p></div>` : ''}
        ${m.sideReason ? `<div class="callout callout-happy">👍 추천 이유: ${escapeHtml(m.sideReason)}</div>` : ''}
        ${m.happyEndingNote ? `<div class="callout callout-happy">${escapeHtml(m.happyEndingNote)}</div>` : ''}
        ${m.missableNote ? `<div class="callout callout-warn">${escapeHtml(m.missableNote)}</div>` : ''}
        ${m.safeCode ? `<div class="tag-row"><span class="tag tag-warn">🔑 고정 금고 번호</span><span class="code-pill">${escapeHtml(m.safeCode)}</span></div>` : ''}
        ${m.reward ? `<div class="tag-row"><span class="tag tag-happy">🎁 주요 보상: ${escapeHtml(m.reward)}</span></div>` : ''}

        <div class="detail-block">
          <h2>📋 막힘 없는 단계별 상세 공략</h2>
          <ol class="step-list">
            ${(m.steps && m.steps.length ? m.steps : m.summaryBullets || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          </ol>
        </div>

        ${
          m.stuckTips && m.stuckTips.length
            ? `<div class="detail-block">
                <h2>💡 막힘 방지 &amp; PS5 전투·조작 팁</h2>
                <ul class="bullet-list">${m.stuckTips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
              </div>`
            : ''
        }

        ${
          m.mapAsset
            ? `<button type="button" class="map-preview-btn" data-zoom-src="${escapeHtml(m.mapAsset)}" data-zoom-title="${escapeHtml(m.koTitle)} 전술 지도" data-zoom-caption="${escapeHtml(m.enTitle)}">
                <img src="${escapeHtml(m.mapAsset)}" alt="${escapeHtml(m.koTitle)} 전술 지도" width="960" height="520" loading="lazy">
                <span class="map-caption"><span>🗺️ 전술 공략 도해 전체 화면 확대</span><span>확대 🔍</span></span>
              </button>`
            : ''
        }

        <div class="modal-nav-footer">
          ${prevM ? `<button type="button" class="btn-secondary" data-jump-mission="${escapeHtml(prevM.id)}" style="font-size:0.84rem;min-height:40px">⬅️ 이전: ${escapeHtml(prevM.koTitle)}</button>` : '<span></span>'}
          ${nextM ? `<button type="button" class="btn-primary" data-jump-mission="${escapeHtml(nextM.id)}" style="font-size:0.84rem;min-height:40px">다음: ${escapeHtml(nextM.koTitle)} ➡️</button>` : '<span></span>'}
        </div>
      `;

      const toggleBtn = document.getElementById('modal-toggle-done-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          if (completedSet.has(m.id)) {
            completedSet.delete(m.id);
          } else {
            completedSet.add(m.id);
            safeSave(STORAGE_KEYS.lastVisited, m.id);
          }
          safeSave(STORAGE_KEYS.missions, [...completedSet]);
          const cardCb = host.querySelector(`input[data-mission-id="${CSS.escape(m.id)}"]`);
          if (cardCb) {
            cardCb.checked = completedSet.has(m.id);
            cardCb.closest('.mission-card')?.classList.toggle('is-done', cardCb.checked);
          }
          updateProgressUI();
          openMissionModal(m.id);
        });
      }

      bodyEl.querySelectorAll('[data-jump-mission]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openMissionModal(btn.dataset.jumpMission);
          bodyEl.scrollTop = 0;
        });
      });

      bindImagePreviewButtons(bodyEl);
      if (!dialog.open) dialog.showModal();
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

      host.querySelectorAll('[data-open-mission]').forEach((btn) => {
        btn.addEventListener('click', () => openMissionModal(btn.dataset.openMission));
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

    // Auto-open mission detail modal when navigated via explicit ?open=<missionId>
    const params = new URLSearchParams(location.search);
    const openId = params.get('open');
    if (openId && missions.some((m) => m.id === openId)) {
      const ch = missions.find((m) => m.id === openId)?.chapter;
      if (ch) {
        const chEl = document.getElementById(ch);
        if (chEl) chEl.open = true;
      }
      openMissionModal(openId);
    }
  }

  // ==================== PAGE: TIPS ====================
  function renderTipsPage() {
    const tips = window.GTA6_DATA?.tips;
    if (!tips) return;

    const introEl = document.getElementById('tips-intro-note');
    if (introEl) introEl.textContent = tips.introNote || '';

    const chipsHost = document.getElementById('tips-category-chips');
    const cheatChipsHost = document.getElementById('cheats-category-chips');
    let activeCat = 'all';
    let activeCheatGroup = 'all';
    let query = '';

    if (chipsHost && Array.isArray(tips.categories)) {
      chipsHost.innerHTML = tips.categories
        .map(
          (c, i) =>
            `<button type="button" class="chip-btn" data-tips-cat="${escapeHtml(c.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${escapeHtml(c.label)}</button>`
        )
        .join('');

      chipsHost.querySelectorAll('[data-tips-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.tipsCat;
          chipsHost.querySelectorAll('[data-tips-cat]').forEach((b) => {
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          renderFiltered();
        });
      });
    }

    if (cheatChipsHost && Array.isArray(tips.cheatsGuide?.groups)) {
      cheatChipsHost.innerHTML = tips.cheatsGuide.groups
        .map(
          (g, i) =>
            `<button type="button" class="chip-btn" data-cheat-group="${escapeHtml(g.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${escapeHtml(g.label)}</button>`
        )
        .join('');

      cheatChipsHost.querySelectorAll('[data-cheat-group]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCheatGroup = btn.dataset.cheatGroup;
          cheatChipsHost.querySelectorAll('[data-cheat-group]').forEach((b) => {
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          renderFiltered();
        });
      });
    }

    const matchText = (parts) => !query || parts.join(' ').toLowerCase().includes(query);

    function renderFiltered() {
      // Section visibility by category chip
      document.querySelectorAll('[data-tip-section]').forEach((sec) => {
        const key = sec.dataset.tipSection;
        sec.hidden = activeCat !== 'all' && activeCat !== key;
      });

      // 1. PS5 initial recommended settings
      const settingsHost = document.getElementById('ps5-settings-grid');
      if (settingsHost) {
        const items = (tips.ps5Settings || []).filter((s) =>
          matchText([s.badge, s.title, ...(s.bullets || [])])
        );
        settingsHost.innerHTML = items.length
          ? items
              .map(
                (s) => `
                <article class="card">
                  <div class="tag-row"><span class="tag tag-main">${escapeHtml(s.badge)}</span></div>
                  <h3>${escapeHtml(s.title)}</h3>
                  <ul class="bullet-list">${(s.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
                </article>`
              )
              .join('')
          : '<div class="card"><p>검색어에 맞는 PS5 설정 항목이 없습니다.</p></div>';
      }

      // 2. Full PS5 DualSense control tables (collapsible native <details>, no headings inside <summary>)
      const keymapHost = document.getElementById('control-tables-host');
      if (keymapHost) {
        const groups = (tips.controlTables || [])
          .map((g) => ({
            group: g.group,
            rows: (g.rows || []).filter((r) => matchText([g.group, r.action, r.keys, r.tip]))
          }))
          .filter((g) => g.rows.length > 0);

        keymapHost.innerHTML = groups.length
          ? groups
              .map(
                (g) => `
                <details class="guide-accordion" open>
                  <summary>
                    <span>${escapeHtml(g.group)}</span>
                    <span class="tag tag-neutral">${g.rows.length}개 조작</span>
                  </summary>
                  <div class="accordion-body accordion-body-flush">
                    <div class="table-wrap table-wrap-flush">
                      <table>
                        <thead>
                          <tr>
                            <th scope="col">동작 / 기능</th>
                            <th scope="col">PS5 듀얼센스 입력</th>
                            <th scope="col">실전 활용 팁</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${g.rows
                            .map(
                              (r) => `
                              <tr>
                                <td><strong>${escapeHtml(r.action)}</strong></td>
                                <td><span class="kbd-pill">${escapeHtml(r.keys)}</span></td>
                                <td>${escapeHtml(r.tip)}</td>
                              </tr>`
                            )
                            .join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </details>`
              )
              .join('')
          : '<div class="card"><p>검색어에 맞는 PS5 조작 항목이 없습니다.</p></div>';
      }

      // 3. Survival, healing, armor, partner & store robbery
      const survivalHost = document.getElementById('survival-robbery-grid');
      if (survivalHost) {
        const items = (tips.survivalAndRobbery || []).filter((s) =>
          matchText([s.badge, s.title, ...(s.bullets || [])])
        );
        survivalHost.innerHTML = items.length
          ? items
              .map(
                (s) => `
                <article class="card">
                  <div class="tag-row"><span class="tag tag-happy">${escapeHtml(s.badge)}</span></div>
                  <h3>${escapeHtml(s.title)}</h3>
                  <ul class="bullet-list">${(s.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
                </article>`
              )
              .join('')
          : '<div class="card"><p>검색어에 맞는 생존·상점 털이 팁이 없습니다.</p></div>';
      }

      // 4. Money methods & rules
      const moneyHost = document.getElementById('money-methods-grid');
      if (moneyHost) {
        const items = (tips.moneyMethods || []).filter((m) =>
          matchText([m.phase, m.title, m.payout, m.efficiency, ...(m.bullets || [])])
        );
        moneyHost.innerHTML = items.length
          ? items
              .map(
                (m) => `
                <article class="card">
                  <div class="tag-row">
                    <span class="tag tag-main">${escapeHtml(m.phase)}</span>
                    <span class="tag tag-happy">${escapeHtml(m.payout)}</span>
                    <span class="tag tag-neutral">효율: ${escapeHtml(m.efficiency)}</span>
                  </div>
                  <h3>${escapeHtml(m.title)}</h3>
                  <ul class="bullet-list">${(m.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
                </article>`
              )
              .join('')
          : '<div class="card"><p>검색어에 맞는 돈벌이 항목이 없습니다.</p></div>';
      }

      const moneyRulesHost = document.getElementById('money-rules-grid');
      if (moneyRulesHost) {
        const items = (tips.moneyRules || []).filter((r) => matchText([r.title, ...(r.bullets || [])]));
        moneyRulesHost.innerHTML = items
          .map(
            (r) => `
            <article class="card">
              <div class="tag-row"><span class="tag ${r.level === 'critical' ? 'tag-bad' : 'tag-warn'}">${r.level === 'critical' ? '🚨 자금 보호 필수' : '⚠️ 주의사항'}</span></div>
              <h3>${escapeHtml(r.title)}</h3>
              <ul class="bullet-list">${(r.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
            </article>`
          )
          .join('');
      }

      // 2. Weapons system & recommended
      const wpSysHost = document.getElementById('weapon-system-grid');
      if (wpSysHost) {
        const items = (tips.weaponSystem || []).filter((w) => matchText([w.badge, w.title, ...(w.bullets || [])]));
        wpSysHost.innerHTML = items
          .map(
            (w) => `
            <article class="card">
              <div class="tag-row"><span class="tag tag-side">${escapeHtml(w.badge)}</span></div>
              <h3>${escapeHtml(w.title)}</h3>
              <ul class="bullet-list">${(w.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
            </article>`
          )
          .join('');
      }

      const recWpHost = document.getElementById('recommended-weapons-grid');
      if (recWpHost) {
        const items = (tips.recommendedWeapons || []).filter((w) =>
          matchText([w.name, w.tier, w.where, w.usage])
        );
        recWpHost.innerHTML = items.length
          ? items
              .map(
                (w) => `
                <article class="card">
                  <div class="tag-row"><span class="tag tag-warn">⭐ ${escapeHtml(w.tier)}</span></div>
                  <h3>${escapeHtml(w.name)}</h3>
                  <p><strong>📍 획득처:</strong> ${escapeHtml(w.where)}</p>
                  <div class="callout callout-happy">💡 활용법: ${escapeHtml(w.usage)}</div>
                </article>`
              )
              .join('')
          : '<div class="card"><p>검색어에 맞는 추천 무기가 없습니다.</p></div>';
      }

      // 3. Stealth & Non-lethal
      const stealthHost = document.getElementById('stealth-tips-grid');
      if (stealthHost) {
        const items = (tips.stealthAndNonLethal || []).filter((s) =>
          matchText([s.badge, s.title, ...(s.bullets || [])])
        );
        stealthHost.innerHTML = items.length
          ? items
              .map(
                (s) => `
                <article class="card">
                  <div class="tag-row"><span class="tag ${s.badge.includes('❤️') ? 'tag-happy' : 'tag-main'}">${escapeHtml(s.badge)}</span></div>
                  <h3>${escapeHtml(s.title)}</h3>
                  <ul class="bullet-list">${(s.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
                </article>`
              )
              .join('')
          : '<div class="card"><p>검색어에 맞는 잠입·비살상 팁이 없습니다.</p></div>';
      }

      // 3.5 Police BOLO, vehicles, stats & permanent buffs
      const policeHost = document.getElementById('police-vehicles-grid');
      if (policeHost) {
        const items = (tips.policeAndVehicles || []).filter((p) =>
          matchText([p.badge, p.title, ...(p.bullets || [])])
        );
        policeHost.innerHTML = items.length
          ? items
              .map(
                (p) => `
                <article class="card">
                  <div class="tag-row"><span class="tag ${p.badge.includes('히든') ? 'tag-warn' : 'tag-side'}">${escapeHtml(p.badge)}</span></div>
                  <h3>${escapeHtml(p.title)}</h3>
                  <ul class="bullet-list">${(p.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
                </article>`
              )
              .join('')
          : '<div class="card"><p>검색어에 맞는 경찰·차량·스탯 팁이 없습니다.</p></div>';
      }

      // System rules
      const sysHost = document.getElementById('system-rules-grid');
      if (sysHost) {
        const items = (tips.systemRules || []).filter((r) => matchText([r.title, ...(r.bullets || [])]));
        sysHost.innerHTML = items
          .map(
            (r) => `
            <article class="card">
              <h3>${escapeHtml(r.title)}</h3>
              <ul class="bullet-list">${(r.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
            </article>`
          )
          .join('');
      }

      // 5. Safe codes, missable weapons, chapter tips
      const safeBody = document.getElementById('safe-codes-tbody');
      if (safeBody) {
        const items = (tips.safeCodes || []).filter((s) =>
          matchText([s.location, s.region, s.code, s.note])
        );
        safeBody.innerHTML = items.length
          ? items
              .map(
                (s) => `
                <tr>
                  <td><strong>${escapeHtml(s.location)}</strong></td>
                  <td>${escapeHtml(s.region)}</td>
                  <td><span class="code-pill">${escapeHtml(s.code)}</span></td>
                  <td>${escapeHtml(s.note)}</td>
                </tr>`
              )
              .join('')
          : '<tr><td colspan="4">검색어에 해당하는 금고 정보가 없습니다.</td></tr>';
      }

      const weaponsHost = document.getElementById('missable-weapons-grid');
      if (weaponsHost) {
        const items = (tips.missableWeapons || []).filter((w) =>
          matchText([w.name, w.when, w.where, w.tip])
        );
        weaponsHost.innerHTML = items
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

      const chTipsHost = document.getElementById('chapter-tips-grid');
      if (chTipsHost) {
        const items = (tips.chapterTips || []).filter((ct) => matchText([ct.chapter, ...(ct.bullets || [])]));
        chTipsHost.innerHTML = items
          .map(
            (ct) => `
            <article class="card">
              <h3>${escapeHtml(ct.chapter)}</h3>
              <ul class="bullet-list">${(ct.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
            </article>`
          )
          .join('');
      }

      // 6. PS5 61-Cheat guide & verified code table
      const cheatsGuideHost = document.getElementById('cheats-guide-host');
      if (cheatsGuideHost && tips.cheatsGuide) {
        const cg = tips.cheatsGuide;
        cheatsGuideHost.innerHTML = `
          <div class="tag-row">
            <span class="tag tag-main">총 ${(cg.codes || []).length}종 전체 수록 (스토리 엔딩 후 해금)</span>
            <span class="tag tag-warn">세션 한정 트로피·저장 정지</span>
          </div>
          <p>${escapeHtml(cg.intro)}</p>
          <ul class="bullet-list">${(cg.howToUse || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
        `;
      }

      const cheatsBody = document.getElementById('cheats-codes-tbody');
      const cheatsCountNote = document.getElementById('cheats-count-note');
      if (cheatsBody && tips.cheatsGuide) {
        const allCodes = tips.cheatsGuide.codes || [];
        const items = allCodes.filter((c) => {
          if (activeCheatGroup === 'instant' && !c.instant) return false;
          if (activeCheatGroup !== 'all' && activeCheatGroup !== 'instant' && c.group !== activeCheatGroup) return false;
          return matchText([c.name, c.category, c.input, c.unlock]);
        });
        if (cheatsCountNote) {
          cheatsCountNote.textContent = `표시 중: ${items.length} / ${allCodes.length}종 · 스마트폰(↑) + L1·R1 홀드 + 방향키 입력`;
        }
        cheatsBody.innerHTML = items.length
          ? items
              .map(
                (c) => `
                <tr>
                  <td><strong>${escapeHtml(c.name)}</strong></td>
                  <td><span class="tag ${c.instant ? 'tag-happy' : c.group === 'vehicle' ? 'tag-main' : c.group === 'filter' ? 'tag-side' : 'tag-neutral'}">${escapeHtml(c.category)}</span></td>
                  <td><span class="kbd-pill">${escapeHtml(c.input)}</span></td>
                  <td>${escapeHtml(c.unlock)}</td>
                </tr>`
              )
              .join('')
          : '<tr><td colspan="4">검색어 또는 선택한 분류에 해당하는 치트 코드가 없습니다.</td></tr>';
      }
    }

    const searchInput = document.getElementById('tips-search-input');
    const searchForm = document.getElementById('tips-search-form');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLowerCase();
        renderFiltered();
      });
      searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          if (event.isComposing || event.keyCode === 229) return;
          query = searchInput.value.trim().toLowerCase();
          renderFiltered();
        }
      });
    }
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (searchInput) {
          query = searchInput.value.trim().toLowerCase();
          renderFiltered();
        }
      });
    }

    renderFiltered();
  }

  // ==================== PAGE: CULTURE ====================
  function renderCulturePage() {
    const culture = window.GTA6_DATA?.culture;
    if (!culture) return;

    const introEl = document.getElementById('culture-intro-note');
    if (introEl) introEl.textContent = culture.introNote || '';

    const chipsHost = document.getElementById('culture-category-chips');
    const articlesHost = document.getElementById('culture-articles-host');
    const countNote = document.getElementById('culture-count-note');
    const slangBody = document.getElementById('culture-slang-tbody');
    const brandBody = document.getElementById('culture-brands-tbody');

    let activeCategory = 'all';
    let query = '';

    if (chipsHost && Array.isArray(culture.categories)) {
      chipsHost.innerHTML = culture.categories
        .map(
          (c, i) =>
            `<button type="button" class="chip-btn" data-culture-cat="${escapeHtml(c.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${escapeHtml(c.label)}</button>`
        )
        .join('');

      chipsHost.querySelectorAll('[data-culture-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cultureCat;
          chipsHost.querySelectorAll('[data-culture-cat]').forEach((b) => {
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          renderFiltered();
        });
      });
    }

    function renderFiltered() {
      const articles = (culture.articles || []).filter((a) => {
        if (activeCategory !== 'all' && a.category !== activeCategory) return false;
        if (query) {
          const text = [a.tag, a.title, a.subtitle, a.lead, a.gameLink, ...(a.points || [])].join(' ').toLowerCase();
          if (!text.includes(query)) return false;
        }
        return true;
      });

      if (countNote) countNote.textContent = `총 ${articles.length}편의 심층 아티클 표시 중`;

      if (articlesHost) {
        articlesHost.innerHTML =
          articles.length > 0
            ? articles
                .map(
                  (a) => `
                  <article class="essay-card" id="${escapeHtml(a.id)}">
                    <div class="tag-row">
                      <span class="tag ${a.category === 'nc-fl' ? 'tag-main' : a.category === 'law' ? 'tag-warn' : 'tag-side'}">${escapeHtml(a.tag)}</span>
                    </div>
                    <h3>${escapeHtml(a.title)}</h3>
                    <div class="essay-subtitle">${escapeHtml(a.subtitle)}</div>
                    <p class="essay-lead">${escapeHtml(a.lead)}</p>
                    <ul class="essay-points">
                      ${(a.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                    </ul>
                    <div class="essay-gamelink">🎮 작중 연결 지점: ${escapeHtml(a.gameLink)}</div>
                  </article>`
                )
                .join('')
            : '<div class="card"><p>검색 조건에 일치하는 해설 아티클이 없습니다.</p></div>';
      }

      if (slangBody) {
        const slangs = (culture.slang || []).filter((s) => {
          if (!query) return true;
          return [s.term, s.origin, s.meaning].join(' ').toLowerCase().includes(query);
        });
        slangBody.innerHTML = slangs.length
          ? slangs
              .map(
                (s) => `
                <tr>
                  <td><strong>${escapeHtml(s.term)}</strong></td>
                  <td><span class="tag tag-neutral">${escapeHtml(s.origin)}</span></td>
                  <td>${escapeHtml(s.meaning)}</td>
                </tr>`
              )
              .join('')
          : '<tr><td colspan="3">검색어에 해당하는 슬랭이 없습니다.</td></tr>';
      }

      if (brandBody) {
        const brands = (culture.brands || []).filter((b) => {
          if (!query) return true;
          return [b.game, b.real, b.desc].join(' ').toLowerCase().includes(query);
        });
        brandBody.innerHTML = brands.length
          ? brands
              .map(
                (b) => `
                <tr>
                  <td><strong>${escapeHtml(b.game)}</strong></td>
                  <td>${escapeHtml(b.real)}</td>
                  <td>${escapeHtml(b.desc)}</td>
                </tr>`
              )
              .join('')
          : '<tr><td colspan="3">검색어에 해당하는 브랜드가 없습니다.</td></tr>';
      }
    }

    const searchInput = document.getElementById('culture-search-input');
    const searchForm = document.getElementById('culture-search-form');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLowerCase();
        renderFiltered();
      });
      searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          if (event.isComposing || event.keyCode === 229) return;
          query = searchInput.value.trim().toLowerCase();
          renderFiltered();
        }
      });
    }
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (searchInput) {
          query = searchInput.value.trim().toLowerCase();
          renderFiltered();
        }
      });
    }

    renderFiltered();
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

    const pillarDiveHost = document.getElementById('pillar-deepdive-grid');
    if (pillarDiveHost && Array.isArray(data.pillarDeepDive)) {
      pillarDiveHost.innerHTML = data.pillarDeepDive
        .map(
          (p) => `
          <article class="card">
            <div class="tag-row"><span class="tag tag-main">${escapeHtml(p.badge)}</span></div>
            <h3>${escapeHtml(p.title)}</h3>
            <ul class="bullet-list">${(p.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
          </article>`
        )
        .join('');
    }

    const matrixBody = document.getElementById('ending-matrix-tbody');
    if (matrixBody && Array.isArray(data.branches)) {
      matrixBody.innerHTML = data.branches
        .map((b) => {
          const badgeClass = b.badge === 'best' ? 'tag-happy' : b.badge === 'mixed' ? 'tag-warn' : 'tag-bad';
          return `
            <tr>
              <td><strong>${escapeHtml(b.name)}</strong></td>
              <td><span class="tag ${badgeClass}">${escapeHtml(b.route || '')}</span></td>
              <td>${escapeHtml(b.survivors || '')}</td>
              <td>${escapeHtml(b.conditions)}</td>
            </tr>`;
        })
        .join('');
    }

    const branchHost = document.getElementById('ending-branches-list');
    if (branchHost) {
      branchHost.innerHTML = data.branches
        .map((b) => {
          const badgeClass = b.badge === 'best' ? 'tag-happy' : b.badge === 'mixed' ? 'tag-warn' : 'tag-bad';
          const badgeLabel = b.badge === 'best' ? '진엔딩' : b.badge === 'mixed' ? '혼합/우회' : '배드/비극';
          return `
            <article class="card">
              <div class="tag-row">
                <span class="tag ${badgeClass}">${badgeLabel}</span>
                ${b.route ? `<span class="tag tag-neutral">${escapeHtml(b.route)}</span>` : ''}
              </div>
              <h3>${escapeHtml(b.name)}</h3>
              <p><strong>달성 조건:</strong> ${escapeHtml(b.conditions)}</p>
              <p style="color:var(--text-muted)"><strong>결과:</strong> ${escapeHtml(b.result)}</p>
            </article>`;
        })
        .join('');
    }

    const postHost = document.getElementById('postgame-100-host');
    if (postHost && data.postGame100) {
      const pg = data.postGame100;
      postHost.innerHTML = `
        <div class="tag-row"><span class="tag tag-side">골드 트로피: A Long Road (35개 과제)</span><span class="tag tag-happy">영구 소실 0개</span></div>
        <h3>${escapeHtml(pg.title)}</h3>
        <p>${escapeHtml(pg.summary)}</p>
        <div class="detail-block" style="margin-top:0.35rem">
          <h2>🔴 스킵 불가! 100% 전수 채워야 하는 과제</h2>
          <ul class="bullet-list">${(pg.strictItems || []).map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
        </div>
        <div class="detail-block" style="margin-top:0.35rem">
          <h2>🟢 여유 버퍼 제공! 일부만 채워도 인정되는 과제</h2>
          <ul class="bullet-list">${(pg.lenientItems || []).map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
        </div>
      `;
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
