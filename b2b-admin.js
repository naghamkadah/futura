// ParallelMe AI — Multi-Tenant B2B Analytics, Cloud Firestore Sync & Consultation Leads
(function () {
  "use strict";

  const BRAND_KEY = "parallelme_brand_override_v1";
  const DEFAULT_TENANT = "default-org";
  let brandConfig = {
    tenantId: DEFAULT_TENANT,
    brandName: "PARALLELME",
    institutionName: {
      he: "ParallelMe — המרכז להכוונה אקדמית",
      ar: "ParallelMe — مركز التوجيه الأكاديمي",
      en: "ParallelMe — Academic Guidance Hub"
    },
    colors: { bg: "#061b18", mint: "#6be7bd", gold: "#ebc783" },
    tuitionBaseNis: 12203
  };

  let cloudStatus = "connecting"; // "connecting" | "synced" | "local-fallback"
  let lastTrackedKey = "";

  function sanitizeTenant(raw) {
    const clean = String(raw || "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
    return clean || DEFAULT_TENANT;
  }

  function getTenantId() {
    try {
      const scope = window.__pmGetAdminScope && window.__pmGetAdminScope();
      if (scope && scope.role === "tenant" && scope.tenantId) {
        return sanitizeTenant(scope.tenantId);
      }
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("org");
      if (fromUrl) return sanitizeTenant(fromUrl);
    } catch {}
    return sanitizeTenant(brandConfig.tenantId || DEFAULT_TENANT);
  }

  function getStorageKey(tenantId) {
    return `parallelme_b2b_${sanitizeTenant(tenantId)}_v1`;
  }

  function getLang() {
    return (document.documentElement.lang || "he").slice(0, 2);
  }

  function loadLocalData(tenantId) {
    try {
      const raw = localStorage.getItem(getStorageKey(tenantId));
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          sessions: Number(parsed.sessions || 0),
          pdfExports: Number(parsed.pdfExports || 0),
          videoPlays: Number(parsed.videoPlays || 0),
          majorViews: parsed.majorViews || {},
          leads: Array.isArray(parsed.leads) ? parsed.leads : [],
          lastUpdated: parsed.lastUpdated || new Date().toISOString()
        };
      }
    } catch {}
    return {
      sessions: 0,
      pdfExports: 0,
      videoPlays: 0,
      majorViews: {},
      leads: [],
      lastUpdated: new Date().toISOString()
    };
  }

  function saveLocalData(tenantId, data) {
    try {
      data.lastUpdated = new Date().toISOString();
      localStorage.setItem(getStorageKey(tenantId), JSON.stringify(data));
    } catch {}
  }

  async function writeFirestoreDoc(subcollection, payload) {
    const fb = window.__pmFirebase;
    if (!fb) return false;
    const db = fb.getDb && fb.getDb();
    const FS = fb.getFS && fb.getFS();
    if (!db || !FS || !FS.collection || !FS.addDoc) return false;

    const tenantId = getTenantId();
    try {
      const colRef = FS.collection(db, "tenants", tenantId, subcollection);
      await FS.addDoc(colRef, {
        ...payload,
        tenantId,
        createdAt: new Date().toISOString()
      });
      cloudStatus = "synced";
      return true;
    } catch (err) {
      cloudStatus = "local-fallback";
      return false;
    }
  }

  async function fetchTenantCloudData(tenantId) {
    const fb = window.__pmFirebase;
    if (!fb) return null;
    const db = fb.getDb && fb.getDb();
    const FS = fb.getFS && fb.getFS();
    if (!db || !FS || !FS.collection || !FS.getDocs) return null;

    try {
      const eventsSnap = await FS.getDocs(FS.collection(db, "tenants", tenantId, "events"));
      const leadsSnap = await FS.getDocs(FS.collection(db, "tenants", tenantId, "leads"));

      const agg = { sessions: 0, pdfExports: 0, videoPlays: 0, majorViews: {}, leads: [] };
      eventsSnap.forEach((doc) => {
        const d = doc.data() || {};
        if (d.type === "session") agg.sessions += 1;
        else if (d.type === "pdf_export") agg.pdfExports += 1;
        else if (d.type === "video_play") agg.videoPlays += 1;
        else if (d.type === "major_view" && d.major) {
          agg.majorViews[d.major] = (agg.majorViews[d.major] || 0) + 1;
        }
      });

      leadsSnap.forEach((doc) => {
        const d = doc.data() || {};
        agg.leads.push({
          id: doc.id,
          name: d.name || "",
          contact: d.contact || "",
          major1: d.major1 || "",
          major2: d.major2 || "",
          notes: d.notes || "",
          createdAt: d.createdAt || ""
        });
      });

      agg.leads.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      cloudStatus = "synced";
      return agg;
    } catch {
      cloudStatus = "local-fallback";
      return null;
    }
  }

  function recordEvent(type, extra = {}) {
    const tenantId = getTenantId();
    const data = loadLocalData(tenantId);
    if (type === "session") data.sessions += 1;
    else if (type === "pdf_export") data.pdfExports += 1;
    else if (type === "video_play") data.videoPlays += 1;
    else if (type === "major_view" && extra.major) {
      data.majorViews[extra.major] = (data.majorViews[extra.major] || 0) + 1;
    }
    saveLocalData(tenantId, data);
    writeFirestoreDoc("events", { type, ...extra });
  }

  function extractSelectedMajorNames(sel) {
    if (!sel) return { m1Name: "", m2Name: "" };
    const lang = getLang();
    const list = Array.isArray(sel.majors) ? sel.majors : [];
    const pickName = (item) => {
      if (!item) return "";
      if (typeof item === "string") {
        const found = list.find((m) => m.id === item);
        return found ? (found.name?.[lang] || found.name?.he || item) : item;
      }
      return item.name?.[lang] || item.name?.he || item.id || "";
    };
    const arr = Array.isArray(sel.selected) ? sel.selected : [];
    const m1Name = pickName(arr[0] || sel.activeMajor);
    const m2Name = pickName(arr[1]);
    return { m1Name, m2Name };
  }

  function trackCurrentSelection() {
    try {
      const sel = window.pmGetSelection ? window.pmGetSelection() : null;
      const { m1Name, m2Name } = extractSelectedMajorNames(sel);
      const key = `${m1Name}|${m2Name}|${window.location.hash}`;
      if (!m1Name || key === lastTrackedKey) return;
      lastTrackedKey = key;
      recordEvent("major_view", { major: m1Name });
      if (m2Name && m2Name !== m1Name) recordEvent("major_view", { major: m2Name });
    } catch {}
  }

  function applyBrand(cfg) {
    brandConfig = { ...brandConfig, ...cfg };
    window.__pmBrandConfig = brandConfig;
    window.__pmTenantId = getTenantId();
    const root = document.documentElement;
    if (brandConfig.colors) {
      if (brandConfig.colors.bg) root.style.setProperty("--bg", brandConfig.colors.bg);
      if (brandConfig.colors.mint) root.style.setProperty("--mint", brandConfig.colors.mint);
      if (brandConfig.colors.gold) root.style.setProperty("--gold", brandConfig.colors.gold);
    }
    const brandEls = document.querySelectorAll(".brand-name, #brand-title");
    brandEls.forEach((el) => {
      if (brandConfig.brandName) el.textContent = brandConfig.brandName;
    });
  }

  async function initBrandConfig() {
    let base = {};
    try {
      const res = await fetch("brand-config.json?v=2", { cache: "no-store" });
      if (res.ok) base = await res.json();
    } catch {}
    try {
      const override = localStorage.getItem(BRAND_KEY);
      if (override) {
        const parsed = JSON.parse(override);
        base = { ...base, ...parsed, colors: { ...(base.colors || {}), ...(parsed.colors || {}) } };
      }
    } catch {}
    applyBrand(base);
  }

  function openLeadModal() {
    const existing = document.getElementById("pm-lead-modal");
    if (existing) existing.remove();

    const lang = getLang();
    const tenantId = getTenantId();
    const sel = window.pmGetSelection ? window.pmGetSelection() : null;
    const { m1Name, m2Name } = extractSelectedMajorNames(sel);

    const t = {
      he: {
        title: "תיאום ייעוץ אקדמי אישי",
        sub: `הפרטים שלך נשמרים באופן מאובטח עבור מוסד: ${tenantId}`,
        name: "שם מלא",
        contact: "טלפון או אימייל לחזרה",
        notes: "שאלה או העדפה למוסד לימודים (אופציונלי)",
        submit: "שליחת בקשה לייעוץ",
        cancel: "ביטול",
        success: "הבקשה נשלחה בהצלחה! יועץ אקדמי יחזור אליך בהקדם.",
        required: "נא למלא שם מלא ופרטי התקשרות."
      },
      ar: {
        title: "حجز استشارة أكاديمية شخصية",
        sub: `يتم حفظ بياناتك بأمان للمؤسسة التعليمية: ${tenantId}`,
        name: "الاسم الكامل",
        contact: "رقم الهاتف أو البريد الإلكتروني",
        notes: "ملاحظات أو سؤال للمستشار (اختياري)",
        submit: "إرسال طلب الاستشارة",
        cancel: "إلغاء",
        success: "تم إرسال طلبك بنجاح! سيتواصل معك المستشار الأكاديمي قريباً.",
        required: "يرجى إدخال الاسم الكامل ومعلومات التواصل."
      },
      en: {
        title: "Request Academic Consultation",
        sub: `Scoped securely to institution: ${tenantId}`,
        name: "Full Name",
        contact: "Phone or Email",
        notes: "Questions or preferred institutions (optional)",
        submit: "Submit Consultation Request",
        cancel: "Cancel",
        success: "Request submitted! An advisor from this institution will reach out.",
        required: "Please enter your name and contact details."
      }
    }[lang] || {
      title: "תיאום ייעוץ אקדמי אישי",
      sub: `Institution: ${tenantId}`,
      name: "שם מלא",
      contact: "טלפון או אימייל",
      notes: "הערות",
      submit: "שליחה",
      cancel: "ביטול",
      success: "נשלח בהצלחה!",
      required: "נא למלא שם ופרטי התקשרות."
    };

    const overlay = document.createElement("div");
    overlay.id = "pm-lead-modal";
    overlay.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(4,16,14,0.86);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;";
    overlay.innerHTML = `
      <div style="width:100%;max-width:460px;background:#0a2722;border:1px solid rgba(107,231,189,0.35);border-radius:18px;padding:22px;color:#ecfdf5;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,0.5);">
        <h3 style="margin:0 0 6px;color:#ebc783;font-size:1.2rem;">📩 ${t.title}</h3>
        <p style="margin:0 0 14px;font-size:0.85rem;color:#99f6e4;">${t.sub}</p>
        <div style="display:grid;gap:10px;">
          <input id="pm-lead-name" type="text" placeholder="${t.name}" style="padding:10px 12px;border-radius:10px;border:1px solid rgba(107,231,189,0.3);background:#051411;color:#fff;font-size:0.95rem;" />
          <input id="pm-lead-contact" type="text" placeholder="${t.contact}" style="padding:10px 12px;border-radius:10px;border:1px solid rgba(107,231,189,0.3);background:#051411;color:#fff;font-size:0.95rem;" />
          <div style="font-size:0.82rem;color:#6be7bd;background:rgba(107,231,189,0.08);padding:8px 10px;border-radius:8px;">
            🎓 ${m1Name || "—"}${m2Name ? ` / ${m2Name}` : ""}
          </div>
          <textarea id="pm-lead-notes" rows="2" placeholder="${t.notes}" style="padding:10px 12px;border-radius:10px;border:1px solid rgba(107,231,189,0.3);background:#051411;color:#fff;font-size:0.9rem;resize:vertical;"></textarea>
          <div id="pm-lead-msg" style="font-size:0.85rem;min-height:18px;color:#fde68a;"></div>
          <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:4px;">
            <button id="pm-lead-cancel" type="button" style="padding:9px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:transparent;color:#d1fae5;cursor:pointer;">${t.cancel}</button>
            <button id="pm-lead-submit" type="button" style="padding:9px 16px;border-radius:10px;border:0;background:#6be7bd;color:#052e26;font-weight:700;cursor:pointer;">${t.submit}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.querySelector("#pm-lead-cancel").onclick = () => overlay.remove();
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
    overlay.querySelector("#pm-lead-submit").onclick = async () => {
      const name = overlay.querySelector("#pm-lead-name").value.trim();
      const contact = overlay.querySelector("#pm-lead-contact").value.trim();
      const notes = overlay.querySelector("#pm-lead-notes").value.trim();
      const msgEl = overlay.querySelector("#pm-lead-msg");

      if (!name || !contact) {
        msgEl.textContent = t.required;
        return;
      }

      const lead = {
        name,
        contact,
        major1: m1Name,
        major2: m2Name,
        notes,
        lang,
        createdAt: new Date().toISOString()
      };

      const data = loadLocalData(tenantId);
      data.leads.unshift(lead);
      saveLocalData(tenantId, data);
      await writeFirestoreDoc("leads", lead);

      msgEl.style.color = "#6be7bd";
      msgEl.textContent = t.success;
      setTimeout(() => overlay.remove(), 1400);
    };
  }

  function injectConsultationButtons() {
    ["compare", "explore"].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec || sec.querySelector(".pm-lead-cta-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pm-lead-cta-btn";
      btn.style.cssText = "margin:12px auto 4px;display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;border:1px solid rgba(235,199,131,0.55);background:rgba(235,199,131,0.14);color:#ebc783;font-weight:700;font-size:0.92rem;cursor:pointer;";
      const lang = getLang();
      btn.textContent = lang === "ar" ? "📩 اطلب استشارة أكاديمية" : lang === "en" ? "📩 Request Academic Consultation" : "📩 לתיאום ייעוץ אקדמי";
      btn.onclick = openLeadModal;
      const actions = sec.querySelector(".actions, .cta-row, footer") || sec;
      actions.appendChild(btn);
    });
  }

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  }

  function exportTenantCsv(tenantId, data) {
    const rows = [["Section", "Key / Name", "Value / Contact", "Majors", "Timestamp"]];
    rows.push(["Summary", "Tenant ID", tenantId, "", ""]);
    rows.push(["Summary", "Sessions", data.sessions, "", ""]);
    rows.push(["Summary", "PDF Exports", data.pdfExports, "", ""]);
    rows.push(["Summary", "3D Video Plays", data.videoPlays, "", ""]);
    Object.entries(data.majorViews || {}).forEach(([m, count]) => {
      rows.push(["Major View", m, count, "", ""]);
    });
    (data.leads || []).forEach((l) => {
      rows.push(["Student Lead", l.name, l.contact, `${l.major1 || ""} / ${l.major2 || ""}`, l.createdAt || ""]);
    });
    const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, "\"\"")}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parallelme-${tenantId}-analytics.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function openB2bDashboard() {
    const existing = document.getElementById("pm-b2b-modal");
    if (existing) existing.remove();

    const tenantId = getTenantId();
    const localData = loadLocalData(tenantId);

    const overlay = document.createElement("div");
    overlay.id = "pm-b2b-modal";
    overlay.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(3,12,10,0.88);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;";
    overlay.innerHTML = `
      <div style="width:100%;max-width:860px;max-height:92vh;overflow-y:auto;background:#071f1b;border:1px solid rgba(107,231,189,0.35);border-radius:20px;padding:24px;color:#ecfdf5;box-shadow:0 24px 80px rgba(0,0,0,0.6);">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid rgba(107,231,189,0.18);padding-bottom:14px;">
          <div>
            <h2 style="margin:0;color:#ebc783;font-size:1.3rem;">📊 B2B Institution Dashboard</h2>
            <div style="margin-top:4px;font-size:0.85rem;color:#99f6e4;">
              Tenant Scope: <strong style="color:#6be7bd;">${escapeHtml(tenantId)}</strong> ·
              <span id="pm-b2b-sync-badge">⏳ Checking Firestore sync...</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="pm-b2b-csv" type="button" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(107,231,189,0.4);background:rgba(107,231,189,0.14);color:#6be7bd;font-weight:700;cursor:pointer;">⬇️ Export CSV</button>
            <button id="pm-b2b-close" type="button" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:transparent;color:#fff;cursor:pointer;">✕ Close</button>
          </div>
        </div>
        <div id="pm-b2b-body" style="margin-top:16px;">Loading analytics for <strong>${escapeHtml(tenantId)}</strong>...</div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector("#pm-b2b-close").onclick = () => overlay.remove();
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

    const cloudData = await fetchTenantCloudData(tenantId);
    const merged = cloudData ? {
      sessions: Math.max(cloudData.sessions, localData.sessions),
      pdfExports: Math.max(cloudData.pdfExports, localData.pdfExports),
      videoPlays: Math.max(cloudData.videoPlays, localData.videoPlays),
      majorViews: Object.keys(cloudData.majorViews).length ? cloudData.majorViews : localData.majorViews,
      leads: cloudData.leads.length ? cloudData.leads : localData.leads
    } : localData;

    const syncBadge = overlay.querySelector("#pm-b2b-sync-badge");
    if (cloudStatus === "synced") {
      syncBadge.innerHTML = `<span style="color:#6be7bd;">☁️ Firestore Cloud Synced (Isolated to ${escapeHtml(tenantId)})</span>`;
    } else {
      syncBadge.innerHTML = `<span style="color:#fde68a;">💾 Local Cache Active (Enable Firestore /tenants/{tenantId}/* rules for multi-device sync)</span>`;
    }

    overlay.querySelector("#pm-b2b-csv").onclick = () => exportTenantCsv(tenantId, merged);

    const scope = window.__pmGetAdminScope && window.__pmGetAdminScope();
    const isTenantLocked = Boolean(scope && scope.role === "tenant" && scope.tenantId);

    const topMajors = Object.entries(merged.majorViews || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    const maxViews = topMajors[0] ? topMajors[0][1] : 1;

    const leadsRows = (merged.leads || []).slice(0, 20).map((l) => `
      <tr style="border-bottom:1px solid rgba(107,231,189,0.12);">
        <td style="padding:8px 6px;">${escapeHtml(l.name)}</td>
        <td style="padding:8px 6px;color:#6be7bd;">${escapeHtml(l.contact)}</td>
        <td style="padding:8px 6px;">${escapeHtml(l.major1)}${l.major2 ? ` / ${escapeHtml(l.major2)}` : ""}</td>
        <td style="padding:8px 6px;font-size:0.78rem;color:#99f6e4;">${escapeHtml((l.createdAt || "").slice(0, 10))}</td>
      </tr>
    `).join("");

    overlay.querySelector("#pm-b2b-body").innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:18px;">
        <div style="background:rgba(107,231,189,0.08);border:1px solid rgba(107,231,189,0.2);border-radius:14px;padding:14px;">
          <div style="font-size:0.8rem;color:#99f6e4;">Student Sessions</div>
          <div style="font-size:1.6rem;font-weight:800;color:#6be7bd;">${merged.sessions}</div>
        </div>
        <div style="background:rgba(235,199,131,0.08);border:1px solid rgba(235,199,131,0.25);border-radius:14px;padding:14px;">
          <div style="font-size:0.8rem;color:#fde68a;">Consultation Leads</div>
          <div style="font-size:1.6rem;font-weight:800;color:#ebc783;">${(merged.leads || []).length}</div>
        </div>
        <div style="background:rgba(107,231,189,0.08);border:1px solid rgba(107,231,189,0.2);border-radius:14px;padding:14px;">
          <div style="font-size:0.8rem;color:#99f6e4;">PDF Reports</div>
          <div style="font-size:1.6rem;font-weight:800;color:#fff;">${merged.pdfExports}</div>
        </div>
        <div style="background:rgba(107,231,189,0.08);border:1px solid rgba(107,231,189,0.2);border-radius:14px;padding:14px;">
          <div style="font-size:0.8rem;color:#99f6e4;">3D Video Plays</div>
          <div style="font-size:1.6rem;font-weight:800;color:#fff;">${merged.videoPlays}</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;">
        <div style="background:#051512;border:1px solid rgba(107,231,189,0.2);border-radius:14px;padding:16px;">
          <h3 style="margin:0 0 12px;font-size:1rem;color:#ebc783;">🎓 Top Majors (${escapeHtml(tenantId)})</h3>
          ${topMajors.length ? topMajors.map(([m, c]) => `
            <div style="margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:3px;">
                <span>${escapeHtml(m)}</span><span style="color:#6be7bd;">${c}</span>
              </div>
              <div style="height:6px;background:rgba(255,255,255,0.08);border-radius:999px;overflow:hidden;">
                <div style="width:${Math.round((c / maxViews) * 100)}%;height:100%;background:linear-gradient(90deg,#6be7bd,#ebc783);"></div>
              </div>
            </div>
          `).join("") : `<div style="color:#99f6e4;font-size:0.85rem;">No major views recorded for this institution yet.</div>`}
        </div>

        <div style="background:#051512;border:1px solid rgba(107,231,189,0.2);border-radius:14px;padding:16px;">
          <h3 style="margin:0 0 12px;font-size:1rem;color:#ebc783;">🎨 White-Label & Tenant Link</h3>
          <div style="display:grid;gap:8px;font-size:0.85rem;">
            <label>Institution Tenant ID ${isTenantLocked ? `<span style="color:#fde68a;">(🔒 Locked to your institution)</span>` : `(for ?org= link)`}
              <input id="pm-wl-tenant" type="text" value="${escapeHtml(tenantId)}" ${isTenantLocked ? "disabled" : ""} style="width:100%;margin-top:4px;padding:7px 10px;border-radius:8px;border:1px solid rgba(107,231,189,0.3);background:${isTenantLocked ? "#041411" : "#071f1b"};color:${isTenantLocked ? "#99f6e4" : "#fff"};" />
            </label>
            <label>Brand Name
              <input id="pm-wl-brand" type="text" value="${escapeHtml(brandConfig.brandName || "PARALLELME")}" style="width:100%;margin-top:4px;padding:7px 10px;border-radius:8px;border:1px solid rgba(107,231,189,0.3);background:#071f1b;color:#fff;" />
            </label>
            <div style="display:flex;gap:8px;">
              <label style="flex:1;">Accent Mint <input id="pm-wl-mint" type="color" value="${escapeHtml((brandConfig.colors && brandConfig.colors.mint) || "#6be7bd")}" style="width:100%;height:34px;border:0;background:transparent;" /></label>
              <label style="flex:1;">Accent Gold <input id="pm-wl-gold" type="color" value="${escapeHtml((brandConfig.colors && brandConfig.colors.gold) || "#ebc783")}" style="width:100%;height:34px;border:0;background:transparent;" /></label>
            </div>
            <button id="pm-wl-save" type="button" style="padding:8px 12px;border-radius:8px;border:0;background:#ebc783;color:#052e26;font-weight:700;cursor:pointer;">Save & Apply White-Label</button>
          </div>
        </div>
      </div>

      <div style="margin-top:16px;background:#051512;border:1px solid rgba(107,231,189,0.2);border-radius:14px;padding:16px;overflow-x:auto;">
        <h3 style="margin:0 0 10px;font-size:1rem;color:#ebc783;">📩 Student Consultation Leads (${escapeHtml(tenantId)})</h3>
        ${leadsRows ? `
          <table style="width:100%;border-collapse:collapse;font-size:0.86rem;text-align:start;">
            <thead>
              <tr style="border-bottom:1px solid rgba(107,231,189,0.25);color:#99f6e4;">
                <th style="padding:6px;">Student</th>
                <th style="padding:6px;">Contact</th>
                <th style="padding:6px;">Majors</th>
                <th style="padding:6px;">Date</th>
              </tr>
            </thead>
            <tbody>${leadsRows}</tbody>
          </table>
        ` : `<div style="color:#99f6e4;font-size:0.85rem;">No student consultation requests for ${escapeHtml(tenantId)} yet.</div>`}
      </div>
    `;

    overlay.querySelector("#pm-wl-save").onclick = () => {
      const nextTenant = isTenantLocked
        ? tenantId
        : sanitizeTenant(overlay.querySelector("#pm-wl-tenant").value);
      const nextCfg = {
        tenantId: nextTenant,
        brandName: overlay.querySelector("#pm-wl-brand").value.trim() || "PARALLELME",
        colors: {
          ...brandConfig.colors,
          mint: overlay.querySelector("#pm-wl-mint").value,
          gold: overlay.querySelector("#pm-wl-gold").value
        }
      };
      try { localStorage.setItem(BRAND_KEY, JSON.stringify(nextCfg)); } catch {}
      applyBrand(nextCfg);
      const url = new URL(window.location.href);
      url.searchParams.set("org", nextTenant);
      window.history.replaceState({}, "", url.toString());
      openB2bDashboard();
    };
  }

  window.pmOpenB2bDashboard = openB2bDashboard;
  window.pmOpenLeadModal = openLeadModal;
  window.pmTrackEvent = recordEvent;

  window.addEventListener("DOMContentLoaded", () => {
    initBrandConfig().then(() => {
      recordEvent("session");
      injectConsultationButtons();
    });
    window.addEventListener("hashchange", () => {
      setTimeout(trackCurrentSelection, 250);
      setTimeout(injectConsultationButtons, 250);
    });
    document.addEventListener("click", (e) => {
      const target = e.target && e.target.closest ? e.target.closest("button, [data-major]") : null;
      if (!target) return;
      if (target.id === "open-pdf-report" || target.textContent.includes("PDF")) {
        recordEvent("pdf_export");
      } else if (target.id === "video-open-btn" || target.textContent.includes("וידאו")) {
        recordEvent("video_play");
      } else {
        setTimeout(trackCurrentSelection, 300);
      }
    });
  });
})();
