/**
 * inline-editor.js — Visual Page & Model Editor for Adriel Ventura's Portfolio
 *
 * Features in Admin Mode (Cmd/Ctrl+Shift+E or footer "Admin Mode"):
 *  - Edit page <title>, header site-name, headings, paragraphs, and list items in-place
 *  - Reorder, add, or delete <section> blocks inside <main>
 *  - Personalize accent color, background theme, and font pairing
 *  - On models.html: add new .glb/.stl 3D models (uploads to assets/models/), edit, or delete
 *  - Save & Publish commits clean static HTML directly to GitHub (AdrielVent/adriel-portfolio)
 */

(function () {
  "use strict";

  const STORAGE_KEY = "gh_pat_portfolio";
  const REPO_OWNER = "AdrielVent";
  const REPO_NAME = "adriel-portfolio";
  let githubUser = null;
  let hasPendingChanges = false;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  async function init() {
    setupLoginTrigger();
    setupKeyboardShortcut();

    const token = localStorage.getItem(STORAGE_KEY);
    if (token) {
      const valid = await verifyToken(token);
      if (valid) {
        enableAdminMode();
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }

  async function verifyToken(token) {
    try {
      const res = await fetch("https://api.github.com/user", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.v3+json"
        }
      });
      if (!res.ok) return false;
      const user = await res.json();
      if (user.login && user.login.toLowerCase() === REPO_OWNER.toLowerCase()) {
        githubUser = user.login;
        return true;
      }
      alert(`Access denied: Logged in as @${user.login}, but only @${REPO_OWNER} can edit this portfolio.`);
      return false;
    } catch {
      return false;
    }
  }

  function setupLoginTrigger() {
    const footerWrap = document.querySelector(".site-footer .wrap");
    if (!footerWrap || document.getElementById("admin-login-btn")) return;

    const p = document.createElement("p");
    p.className = "meta admin-trigger-wrap";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "admin-login-btn";
    btn.className = "admin-trigger-btn";
    btn.textContent = "Admin Mode";
    btn.setAttribute("aria-label", "Log into direct on-page editor");
    btn.addEventListener("click", showLoginModal);
    p.appendChild(btn);
    footerWrap.appendChild(p);
  }

  function setupKeyboardShortcut() {
    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        if (document.body.classList.contains("is-admin-mode")) {
          disableAdminMode();
        } else {
          showLoginModal();
        }
      }
    });
  }

  function showLoginModal() {
    if (localStorage.getItem(STORAGE_KEY)) {
      enableAdminMode();
      return;
    }

    const overlay = document.createElement("div");
    overlay.className = "admin-modal-overlay";
    overlay.id = "admin-modal";
    overlay.innerHTML = `
      <div class="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
        <h3 id="admin-modal-title">On-Page Portfolio Editor</h3>
        <p>Enter your <strong>GitHub Personal Access Token</strong> with <code>repo</code> write permissions to edit pages, sections, titles, and 3D models directly:</p>
        <input type="password" id="admin-pat-input" placeholder="ghp_..." autocomplete="off" />
        <div class="admin-modal-btns">
          <button type="button" class="admin-exit-btn" id="admin-cancel-btn">Cancel</button>
          <button type="button" class="admin-save-btn" id="admin-confirm-btn">Log In</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById("admin-pat-input");
    input.focus();

    document.getElementById("admin-cancel-btn").onclick = () => overlay.remove();
    document.getElementById("admin-confirm-btn").onclick = async () => {
      const token = input.value.trim();
      if (!token) return;
      const btn = document.getElementById("admin-confirm-btn");
      btn.disabled = true;
      btn.textContent = "Verifying...";
      const ok = await verifyToken(token);
      if (ok) {
        localStorage.setItem(STORAGE_KEY, token);
        overlay.remove();
        enableAdminMode();
      } else {
        btn.disabled = false;
        btn.textContent = "Log In";
        alert("Invalid token or insufficient permissions.");
      }
    };
  }

  function enableAdminMode() {
    document.body.classList.add("is-admin-mode");
    renderAdminDock();
    makeFieldsEditable();
    attachSectionControls();
  }

  function disableAdminMode() {
    if (hasPendingChanges && !confirm("You have unsaved changes. Exit Admin Mode anyway?")) {
      return;
    }
    document.body.classList.remove("is-admin-mode");
    document.getElementById("admin-dock")?.remove();
    document.querySelectorAll(".admin-section-bar").forEach((el) => el.remove());
    revertFieldsEditable();
    hasPendingChanges = false;
  }

  function renderAdminDock() {
    if (document.getElementById("admin-dock")) return;
    const isModelsPage =
      window.location.pathname.endsWith("models.html") || Boolean(document.getElementById("models-app"));

    const bar = document.createElement("div");
    bar.id = "admin-dock";
    bar.innerHTML = `
      <div class="admin-dock-left">
        <span class="admin-badge">Edit Mode</span>
        <span class="admin-msg" id="admin-dock-msg">Click any text to edit. Use section bars to move/delete.</span>
      </div>
      <div class="admin-dock-actions">
        <button type="button" class="admin-btn" id="admin-edit-title">Page Title</button>
        <button type="button" class="admin-btn" id="admin-add-section">+ Section</button>
        ${isModelsPage ? '<button type="button" class="admin-btn" id="admin-add-model">+ 3D Model</button>' : ""}
        <button type="button" class="admin-btn" id="admin-theme-btn">Theme</button>
        <button type="button" class="admin-save-btn" id="admin-dock-save">Save &amp; Publish</button>
        <button type="button" class="admin-exit-btn" id="admin-dock-exit">Exit</button>
      </div>
    `;
    document.body.appendChild(bar);

    document.getElementById("admin-edit-title").onclick = showTitleModal;
    document.getElementById("admin-add-section").onclick = addNewSection;
    if (isModelsPage) {
      document.getElementById("admin-add-model").onclick = showAddModelModal;
    }
    document.getElementById("admin-theme-btn").onclick = showThemeModal;
    document.getElementById("admin-dock-save").onclick = saveCurrentPageEdits;
    document.getElementById("admin-dock-exit").onclick = disableAdminMode;
  }

  function markDirty(note) {
    hasPendingChanges = true;
    const msg = document.getElementById("admin-dock-msg");
    if (msg) msg.textContent = note || "Unsaved changes — click 'Save & Publish' to push to GitHub.";
  }

  function makeFieldsEditable() {
    const selectors = [
      ".site-name",
      "main h1",
      "main h2",
      "main h3",
      "main p",
      "main li > div",
      "#model-title-display",
      "#model-context",
      "#model-problem",
      "#model-contribution",
      "#model-specs-body td"
    ];
    document.querySelectorAll(selectors.join(", ")).forEach((el) => {
      if (el.closest(".admin-section-bar") || el.closest("#admin-dock")) return;
      el.setAttribute("data-editable", "true");
      el.setAttribute("contenteditable", "true");
      if (!el.dataset.boundEdit) {
        el.dataset.boundEdit = "1";
        el.addEventListener("input", () => markDirty());
      }
    });
  }

  function revertFieldsEditable() {
    document.querySelectorAll('[data-editable="true"]').forEach((el) => {
      el.removeAttribute("contenteditable");
      el.removeAttribute("data-editable");
    });
  }

  function attachSectionControls() {
    const main = document.querySelector("main");
    if (!main) return;
    document.querySelectorAll(".admin-section-bar").forEach((el) => el.remove());

    const sections = Array.from(main.querySelectorAll(":scope > section"));
    sections.forEach((sec, idx) => {
      const bar = document.createElement("div");
      bar.className = "admin-section-bar";
      const heading = sec.querySelector("h1, h2")?.textContent?.trim() || `Section ${idx + 1}`;
      bar.innerHTML = `
        <span>${escapeHtml(heading)}</span>
        <button type="button" class="admin-sec-btn" data-act="up">Move Up</button>
        <button type="button" class="admin-sec-btn" data-act="down">Move Down</button>
        <button type="button" class="admin-sec-btn danger" data-act="del">Delete</button>
      `;
      bar.querySelector('[data-act="up"]').onclick = () => {
        if (sec.previousElementSibling && sec.previousElementSibling.tagName === "SECTION") {
          main.insertBefore(sec, sec.previousElementSibling);
          attachSectionControls();
          markDirty("Section moved up — click 'Save & Publish'.");
        }
      };
      bar.querySelector('[data-act="down"]').onclick = () => {
        if (sec.nextElementSibling && sec.nextElementSibling.tagName === "SECTION") {
          main.insertBefore(sec.nextElementSibling, sec);
          attachSectionControls();
          markDirty("Section moved down — click 'Save & Publish'.");
        }
      };
      bar.querySelector('[data-act="del"]').onclick = () => {
        if (confirm(`Delete section "${heading}"?`)) {
          sec.remove();
          attachSectionControls();
          markDirty("Section deleted — click 'Save & Publish'.");
        }
      };
      sec.prepend(bar);
    });
  }

  function addNewSection() {
    const main = document.querySelector("main");
    if (!main) return;
    const sec = document.createElement("section");
    sec.className = "section wrap";
    sec.innerHTML = `
      <div class="section-head">
        <h2>New Section</h2>
        <p>Subtitle</p>
      </div>
      <p>Click here to write your content.</p>
    `;
    main.appendChild(sec);
    makeFieldsEditable();
    attachSectionControls();
    sec.scrollIntoView({ behavior: "smooth" });
    markDirty("Added new section — click 'Save & Publish'.");
  }

  function showTitleModal() {
    const overlay = document.createElement("div");
    overlay.className = "admin-modal-overlay";
    overlay.innerHTML = `
      <div class="admin-modal" role="dialog" aria-modal="true">
        <h3>Edit Page Title</h3>
        <label for="admin-page-title-input">Browser Tab &amp; SEO Title</label>
        <input type="text" id="admin-page-title-input" value="${escapeHtml(document.title)}" />
        <div class="admin-modal-btns">
          <button type="button" class="admin-exit-btn" id="t-cancel">Cancel</button>
          <button type="button" class="admin-save-btn" id="t-apply">Apply</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.getElementById("t-cancel").onclick = () => overlay.remove();
    document.getElementById("t-apply").onclick = () => {
      const val = document.getElementById("admin-page-title-input").value.trim();
      if (val) {
        document.title = val;
        const og = document.querySelector('meta[property="og:title"]');
        if (og) og.setAttribute("content", val);
        markDirty("Page title updated — click 'Save & Publish'.");
      }
      overlay.remove();
    };
  }

  function showThemeModal() {
    const overlay = document.createElement("div");
    overlay.className = "admin-modal-overlay";
    overlay.innerHTML = `
      <div class="admin-modal" role="dialog" aria-modal="true">
        <h3>Personalize Page Theme</h3>
        <label for="theme-accent">Accent Color</label>
        <input type="color" id="theme-accent" value="#1e40af" />
        <label for="theme-bg">Background Preset</label>
        <select id="theme-bg">
          <option value="default">Default (Paper White)</option>
          <option value="warm">Warm Cream (#faf7f2)</option>
          <option value="cool">Cool Slate (#f4f7fb)</option>
          <option value="dark">Dark Mode (#0f172a)</option>
        </select>
        <div class="admin-modal-btns">
          <button type="button" class="admin-exit-btn" id="th-cancel">Cancel</button>
          <button type="button" class="admin-save-btn" id="th-apply">Apply Theme</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.getElementById("th-cancel").onclick = () => overlay.remove();
    document.getElementById("th-apply").onclick = () => {
      const accent = document.getElementById("theme-accent").value;
      const bgPreset = document.getElementById("theme-bg").value;
      const bgMap = {
        default: { bg: "#ffffff", text: "#111827" },
        warm: { bg: "#faf7f2", text: "#1c1917" },
        cool: { bg: "#f4f7fb", text: "#0f172a" },
        dark: { bg: "#0f172a", text: "#f1f5f9" }
      };
      const chosen = bgMap[bgPreset] || bgMap.default;
      let styleTag = document.getElementById("portfolio-theme");
      if (!styleTag) {
        styleTag = document.createElement("style");
        styleTag.id = "portfolio-theme";
        document.head.appendChild(styleTag);
      }
      styleTag.textContent = `:root { --accent: ${accent}; } body { background: ${chosen.bg}; color: ${chosen.text}; }`;
      markDirty("Theme applied — click 'Save & Publish'.");
      overlay.remove();
    };
  }

  function showAddModelModal() {
    const overlay = document.createElement("div");
    overlay.className = "admin-modal-overlay";
    overlay.innerHTML = `
      <div class="admin-modal" role="dialog" aria-modal="true">
        <h3>Add New 3D Model (.glb / .stl)</h3>
        <label for="m-title">Model Title</label>
        <input type="text" id="m-title" placeholder="e.g. Avionics Bracket v2" />
        <label for="m-meta">Context / Date</label>
        <input type="text" id="m-meta" placeholder="e.g. Personal Project · Dec 2026" />
        <label for="m-desc">Description</label>
        <textarea id="m-desc" rows="3" placeholder="Problem, design approach, and outcome..."></textarea>
        <label for="m-file">3D File (.glb or .stl)</label>
        <input type="file" id="m-file" accept=".glb,.gltf,.stl" />
        <div class="admin-modal-btns">
          <button type="button" class="admin-exit-btn" id="m-cancel">Cancel</button>
          <button type="button" class="admin-save-btn" id="m-upload">Upload &amp; Add</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.getElementById("m-cancel").onclick = () => overlay.remove();
    document.getElementById("m-upload").onclick = async () => {
      const title = document.getElementById("m-title").value.trim();
      const meta = document.getElementById("m-meta").value.trim();
      const desc = document.getElementById("m-desc").value.trim();
      const file = document.getElementById("m-file").files[0];
      if (!title || !file) {
        alert("Please provide a title and select a .glb or .stl file.");
        return;
      }
      const token = localStorage.getItem(STORAGE_KEY);
      const btn = document.getElementById("m-upload");
      btn.disabled = true;
      btn.textContent = "Uploading...";
      try {
        const buf = await file.arrayBuffer();
        const b64 = arrayBufferToBase64(buf);
        const path = `assets/models/${file.name}`;
        await githubPutFile(token, path, b64, `Add 3D model ${file.name} via inline editor`, true);

        const list = document.querySelector(".models-noscript-list") || document.querySelector("main");
        const sec = document.createElement("section");
        sec.className = "section wrap";
        sec.innerHTML = `
          <div class="section-head">
            <h2>${escapeHtml(title)}</h2>
            <p>${escapeHtml(meta)}</p>
          </div>
          <p>${escapeHtml(desc)} (<a href="${escapeHtml(path)}">${escapeHtml(file.name)}</a>)</p>
        `;
        if (list && list.tagName === "MAIN") list.appendChild(sec);
        else document.querySelector("main")?.appendChild(sec);

        makeFieldsEditable();
        attachSectionControls();
        markDirty(`Uploaded ${file.name} — click 'Save & Publish' to save page.`);
        overlay.remove();
      } catch (err) {
        alert("Upload failed: " + err.message);
        btn.disabled = false;
        btn.textContent = "Upload & Add";
      }
    };
  }

  async function saveCurrentPageEdits() {
    const token = localStorage.getItem(STORAGE_KEY);
    if (!token) {
      alert("Session expired. Please log in again.");
      return;
    }

    const saveBtn = document.getElementById("admin-dock-save");
    const msg = document.getElementById("admin-dock-msg");
    saveBtn.disabled = true;
    saveBtn.textContent = "Publishing...";

    try {
      let pagePath = window.location.pathname.replace(/^\/adriel-portfolio\/?/, "");
      if (!pagePath || pagePath.endsWith("/")) pagePath += "index.html";

      const clone = document.documentElement.cloneNode(true);
      clone.querySelector("body")?.classList.remove("is-admin-mode");
      clone.querySelector("#admin-dock")?.remove();
      clone.querySelectorAll(".admin-section-bar, .admin-modal-overlay").forEach((el) => el.remove());
      clone.querySelectorAll('[data-editable="true"]').forEach((el) => {
        el.removeAttribute("contenteditable");
        el.removeAttribute("data-editable");
        el.removeAttribute("data-bound-edit");
      });

      const html = "<!doctype html>\n" + clone.outerHTML;
      const b64 = btoa(unescape(encodeURIComponent(html)));
      await githubPutFile(token, pagePath, b64, `Update ${pagePath} via on-page editor`, true);

      hasPendingChanges = false;
      if (msg) msg.textContent = "Published to GitHub! Live site updates in ~30s.";
    } catch (err) {
      alert("Save failed: " + err.message);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "Save & Publish";
    }
  }

  async function githubPutFile(token, path, base64Content, message, isBase64) {
    const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`;
    let sha = undefined;
    const getRes = await fetch(apiUrl, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.v3+json" }
    });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    }
    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.v3+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
        content: isBase64 ? base64Content : btoa(unescape(encodeURIComponent(base64Content))),
        sha
      })
    });
    if (!putRes.ok) {
      const err = await putRes.json();
      throw new Error(err.message || `GitHub API error ${putRes.status}`);
    }
  }

  function arrayBufferToBase64(buffer) {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
