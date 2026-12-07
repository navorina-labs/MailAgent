/**
 * Shared nav (thirdweb-style dropdowns), docs sidebar, and footer.
 */
(function () {
  const GITHUB = "https://github.com/navorina-labs/AgentsOS";
  const PORTFOLIO = "https://alexyoung33rd.com/";
  const CONTACT = "hello@webmailagent.com";
  const KEY_REQUEST = "/get-key.html";
  const LOGO_SVG = `<svg viewBox="3 3 18 18" fill="none" stroke="#4353FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.48 11.42A7.5 7.5 0 1 1 12.58 4.52"/><circle cx="17.3" cy="6.7" r="2.6" fill="#4353FF" stroke="none"/></svg>`;

  const NAV_DROPDOWNS = [
    {
      id: "product",
      label: "Product",
      items: [
        { href: "/#agents", label: "Agent catalog", desc: "Mail, context, design, marketing, and safety" },
        { href: "/dashboard.html", label: "Mail Agent", desc: "Production email and QA agent" },
        { href: "/#features", label: "Features", desc: "OTP, magic links, safe CTAs" },
        { href: "/#qa", label: "QA / Playwright", desc: "Isolated inboxes per CI worker" },
        { href: "/#workspace", label: "Workspace Agent", desc: "Summarize, draft, policy-gated send" },
        { href: "/#mcp", label: "MCP tools", desc: "49 agent tools for QA and mail" },
        { href: "/dashboard.html", label: "Dashboard", desc: "Plan, inboxes, keys, billing" },
        { href: "/workspace.html", label: "Workspace", desc: "Gmail triage, rules, monitors, drafts" },
      ],
    },
    {
      id: "developers",
      label: "Developers",
      items: [
        { href: "/docs/", label: "API reference", desc: "REST endpoints and schemas" },
        { href: "/docs/agents.html", label: "AI agents", desc: "Cursor, Codex, remote MCP" },
        { href: "/docs/integrate.html", label: "Self-host", desc: "Deploy on Cloudflare Workers" },
        { href: "https://api.webmailagent.com/v1/openapi.json", label: "OpenAPI", desc: "Machine-readable spec", external: true },
      ],
    },
    {
      id: "resources",
      label: "Resources",
      items: [
        { href: "/docs/qa.html", label: "QA guide", desc: "Playwright, labels, simulate" },
        { href: "/docs/autotests.html", label: "Autotests", desc: "Contract tests without SMTP" },
        { href: "/docs/agent-skills.html", label: "Agent Skills", desc: "Install mailagent skill" },
        { href: "/status.html", label: "Status", desc: "Hosted API availability" },
      ],
    },
  ];

  /** App sidebar nav — Resend / Vercel pattern (Mobbin refs). */
  const CONSOLE_ITEMS = [
    {
      id: "dashboard",
      href: "/dashboard.html",
      label: "Overview",
      icon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg>`,
    },
    {
      id: "workspace",
      href: "/workspace.html",
      label: "Workspace",
      icon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 4.5h11v7a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-7Z"/><path d="M2.5 4.5 8 8.5l5.5-4"/></svg>`,
    },
    {
      id: "audit",
      href: "/audit.html",
      label: "Logs",
      icon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3h10v10H3z"/><path d="M5.5 6.5h5M5.5 9h5"/></svg>`,
    },
    {
      id: "debug",
      href: "/debug.html",
      label: "Debug",
      icon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6.5 3.5 3 7l3.5 3.5M9.5 3.5 13 7l-3.5 3.5"/></svg>`,
    },
    {
      id: "agent-runs",
      href: "/agent-runs.html",
      label: "Runs",
      icon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 3.5v9M4 8h6.5l-2.5-2.5L10.5 8l-2.5 2.5"/></svg>`,
    },
  ];

  /** Docs sidebar: guides + entry points into console (not full tool list). */
  const DOC_SECTIONS = [
    {
      title: "Start",
      items: [
        { id: "api", href: "/docs/", label: "API reference" },
        { id: "integrate", href: "/docs/integrate.html", label: "Self-host" },
      ],
    },
    {
      title: "Console",
      items: [
        { id: "dashboard", href: "/dashboard.html", label: "Dashboard" },
        { id: "workspace", href: "/workspace.html", label: "Workspace" },
      ],
    },
    {
      title: "Guides",
      items: [
        { id: "agents", href: "/docs/agents.html", label: "AI agents" },
        { id: "agent-skills", href: "/docs/agent-skills.html", label: "Agent Skills" },
        { id: "autotests", href: "/docs/autotests.html", label: "Autotests" },
        { id: "codex", href: "/docs/codex.html", label: "OpenAI Codex" },
        { id: "oauth-idp", href: "/docs/oauth-idp.html", label: "MCP OAuth (IdP)" },
        { id: "teams", href: "/docs/teams.html", label: "Teams & keys" },
        { id: "qa", href: "/docs/qa.html", label: "QA / Playwright" },
        { id: "scoped-keys", href: "/docs/scoped-keys.html", label: "Scoped keys" },
        { id: "webhooks", href: "/docs/webhooks.html", label: "Signed webhooks" },
        { id: "raw-mime", href: "/docs/raw-mime.html", label: "Raw MIME" },
        { id: "attachments", href: "/docs/attachments.html", label: "Attachments" },
        { id: "custom-domain", href: "/docs/custom-domain.html", label: "Custom domain" },
        { id: "dedicated-domains", href: "/docs/dedicated-domains.html", label: "Dedicated Resend" },
        { id: "outbound", href: "/docs/outbound.html", label: "Outbound send" },
        { id: "billing", href: "/docs/billing.html", label: "Billing" },
        { id: "enterprise", href: "/docs/enterprise.html", label: "Enterprise" },
        { id: "sla", href: "/docs/sla.html", label: "SLA (draft)" },
        { id: "security", href: "/docs/security.html", label: "Security" },
        { id: "qa-troubleshoot", href: "/docs/qa-troubleshooting.html", label: "Troubleshooting" },
      ],
    },
  ];

  const body = document.body;
  const mode = body.dataset.site || "marketing";
  const docId = body.dataset.doc || "";
  const path = location.pathname.replace(/\/$/, "") || "/";
  const primaryMain = document.querySelector("main");

  if (primaryMain) {
    if (!primaryMain.id) primaryMain.id = "main-content";
    if (!primaryMain.hasAttribute("tabindex")) primaryMain.setAttribute("tabindex", "-1");
    if (!document.querySelector(".skip-link")) {
      body.insertAdjacentHTML(
        "afterbegin",
        `<a class="skip-link" href="#${primaryMain.id}">Skip to main content</a>`,
      );
    }
  }

  function isActive(href) {
    const h = href.replace(/\/$/, "") || "/";
    const pathNorm = path.replace(/\.html$/, "");
    const hNorm = h.replace(/\.html$/, "");
    if (hNorm === "/docs" && (pathNorm === "/docs" || path.endsWith("/docs/index.html"))) return true;
    return path === h || path.endsWith(h) || pathNorm === hNorm;
  }

  function navLink(href, label) {
    const cur = isActive(href);
    return `<a href="${href}"${cur ? ' aria-current="page"' : ""}>${label}</a>`;
  }

  function renderDropdown(group) {
    const items = group.items
      .map((item) => {
        const ext = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a class="nav-dropdown-item" href="${item.href}"${ext} role="menuitem"><strong>${item.label}</strong><span>${item.desc}</span></a>`;
      })
      .join("");
    return `<div class="nav-dropdown" data-dropdown="${group.id}">
      <button type="button" class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true" aria-controls="nav-panel-${group.id}">
        ${group.label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="nav-dropdown-panel" id="nav-panel-${group.id}" role="menu">${items}</div>
    </div>`;
  }

  /** Panel in the Genius concept 2 layout: a light top bar, one centred column, a dark dock. */
  function renderAppNav() {
    return `<header class="c2-top" id="site-header">
      <div class="c2-top__in">
        <a href="/dashboard.html" class="c2-brand">
          <span class="logo-mark">${LOGO_SVG}</span>
          <span>Mail Agent</span>
        </a>
        <div class="c2-top__end">
          <a class="c2-link" href="/docs/">Docs</a>
          <a class="c2-icb" href="${GITHUB}" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
          </a>
          <details class="c2-acct">
            <summary class="c2-me" aria-label="API key and session">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="5.5" cy="10.5" r="3"/><path d="m7.6 8.4 5.9-5.9M11.5 4.5l1.5 1.5"/></svg>
            </summary>
            <div class="c2-menu"><div id="app-session-slot"></div></div>
          </details>
        </div>
      </div>
    </header>`;
  }

  function renderAppDock() {
    const links = CONSOLE_ITEMS.map((item) => {
      const cur = docId === item.id || isActive(item.href);
      return `<a href="${item.href}" class="c2-dock__a${cur ? " is-active" : ""}"${cur ? ' aria-current="page"' : ""} aria-label="${item.label}" data-label="${item.label}">${item.icon}</a>`;
    }).join("");
    return `<nav class="c2-dock" aria-label="Console">${links}</nav>`;
  }

  function renderNavLinks() {
    if (mode === "marketing") {
      return `${navLink("/#product", "Product")}
        ${navLink("/#compare", "Compare")}
        ${navLink("/#pricing", "Pricing")}
        ${navLink("/docs/", "Docs")}
        ${navLink("/term", "Terminal")}`;
    }
    return `${navLink("/docs/", "Docs")}
      ${navLink("/docs/integrate.html", "Self-host")}
      ${navLink("/docs/agents.html", "Agents")}
      ${navLink("/dashboard.html", "Dashboard")}
      ${navLink("/workspace.html", "Workspace")}`;
  }

  function renderNav() {
    if (mode === "app") return renderAppNav();

    const navCtas = mode === "marketing"
      ? `<a class="btn btn-sm btn-primary btn-nav-console" href="${KEY_REQUEST}" data-analytics-event="mailagent_key_requested" data-analytics-surface="navigation">Get API key</a>`
      : `<a class="btn btn-sm btn-primary btn-nav-console" href="/dashboard.html">Open Mail Agent</a>`;
    const links = renderNavLinks();
    const brandName = "Mail Agent";

    return `<header class="nav" id="site-header">
      <div class="nav-inner site-container">
        <div class="nav-start">
          <a href="/" class="logo">
            <span class="logo-mark">${LOGO_SVG}</span>
            ${brandName}
          </a>
        </div>
        <nav class="nav-links" id="nav-links" aria-label="Primary">${links}</nav>
        <div class="nav-end">
          <div class="nav-actions">
            <a class="btn btn-sm btn-ghost nav-github" href="${GITHUB}" rel="noopener noreferrer">GitHub</a>
            ${navCtas}
          </div>
          <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-links" id="nav-toggle">
            <span class="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
        <div class="nav-mobile-actions" id="nav-mobile-actions">
          <a class="btn btn-sm btn-ghost" href="${GITHUB}" rel="noopener noreferrer">GitHub</a>
          ${navCtas}
        </div>
      </div>
    </header>`;
  }

  function renderSidebarLinks(items, linkClass) {
    return items
      .map((item) => {
        const cur = docId === item.id || isActive(item.href);
        const cls = [linkClass, cur ? "is-active" : ""].filter(Boolean).join(" ");
        return `<li><a href="${item.href}"${cls ? ` class="${cls}"` : ""}${cur ? ' aria-current="page"' : ""}>${item.label}</a></li>`;
      })
      .join("");
  }

  function renderSidebarSection(title, items) {
    return `<div class="doc-sidebar-group"><p class="doc-sidebar-title">${title}</p><ul>${renderSidebarLinks(items, "")}</ul></div>`;
  }

  function renderDocSidebar() {
    return DOC_SECTIONS.map((section) => renderSidebarSection(section.title, section.items)).join("");
  }

  function renderAppFooter() {
    return "";
  }

  /** Full landing footer — single source for all pages. */
  function renderFooterInner() {
    return `<div class="footer-inner">
        <div class="footer-col">
          <h4>Mail Agent</h4>
          <ul>
            <li><a href="/#product">Product</a></li>
            <li><a href="/#trust">Safe in CI</a></li>
            <li><a href="/#compare">Compare</a></li>
            <li><a href="/#pricing">Pricing</a></li>
            <li><a href="/#faq">FAQ</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Developers</h4>
          <ul>
            <li><a href="/docs/">API reference</a></li>
            <li><a href="/docs/agents.html">MCP and AI agents</a></li>
            <li><a href="/docs/qa.html">Playwright and Cypress</a></li>
            <li><a href="/docs/autotests.html">Autotests</a></li>
            <li><a href="/docs/integrate.html">Self-host</a></li>
            <li><a href="https://api.webmailagent.com/v1/openapi.json" rel="noopener noreferrer">OpenAPI</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Console</h4>
          <ul>
            <li><a href="/dashboard.html">Hosted console</a></li>
            <li><a href="/status.html">Service status</a></li>
            <li><a href="/docs/security.html">Security</a></li>
            <li><a href="mailto:${CONTACT}">${CONTACT}</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Project</h4>
          <ul>
            <li><a href="${GITHUB}" rel="noopener noreferrer">AgentsOS on GitHub</a></li>
            <li><a href="${GITHUB}/tree/main/agents/mail-agent" rel="noopener noreferrer">Mail Agent source</a></li>
            <li><a href="${GITHUB}/blob/main/LICENSE" rel="noopener noreferrer">MIT License</a></li>
            <li><a href="/privacy.html">Privacy</a></li>
            <li><a href="/terms.html">Terms</a></li>
          </ul>
        </div>
      </div>`;
  }

  function renderFooterLegal() {
    return `<div class="footer-legal">
        <p class="footer-legal-copy">
          © Mail Agent, part of AgentsOS
        </p>
        <p class="footer-legal-copy">
          Made by
          <a href="${PORTFOLIO}" target="_blank" rel="noopener noreferrer">Alexander Young</a>
        </p>
      </div>`;
  }

  function renderFooterWordmark() {
    return `<a href="/" class="footer-wordmark-link" aria-label="Mail Agent home">
        <span class="footer-wordmark" id="footerWordmark">Mail Agent</span>
      </a>`;
  }

  function renderFooter() {
    return `<footer class="footer">
      <div class="site-container">
        ${renderFooterInner()}
        ${renderFooterLegal()}
        ${renderFooterWordmark()}
      </div>
    </footer>`;
  }

  /** Wordmark: split letters + in-view gradient reveal. */
  function initFooterWordmark() {
    const footer = document.querySelector(".footer");
    const logo = footer?.querySelector("#footerWordmark");
    if (!logo || logo.dataset.split === "1") return;

    const text = (logo.textContent || "").trim();
    if (!text) return;
    logo.dataset.split = "1";
    logo.textContent = "";
    logo.setAttribute("aria-hidden", "true");
    logo.style.setProperty("--char-count", String(text.length));
    for (let i = 0; i < text.length; i++) {
      const ch = document.createElement("span");
      ch.className = "footer-wordmark-char";
      ch.textContent = text.charAt(i);
      ch.style.setProperty("--char-i", String(i));
      logo.appendChild(ch);
    }

    const link = footer.querySelector(".footer-wordmark-link");

    function bindInview() {
      if (logo.classList.contains("is-inview")) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        logo.classList.add("is-inview");
        return;
      }
      const target = link || logo;
      if (typeof IntersectionObserver === "undefined") {
        logo.classList.add("is-inview");
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              logo.classList.add("is-inview");
              observer.disconnect();
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px" }
      );
      observer.observe(target);
    }

    bindInview();
    const fit = () => fitFooterWordmarkWidth(logo, link);
    requestAnimationFrame(fit);
    if (document.fonts?.ready) {
      document.fonts.ready.then(fit).catch(() => {});
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => fitFooterWordmarkWidth(logo, link), 120);
    });
  }

  /** Увеличивает font-size wordmark до ширины контейнера, без разрыва между буквами. */
  function fitFooterWordmarkWidth(logo, link) {
    if (!logo || !link) return;
    logo.style.fontSize = "";
    const avail = link.clientWidth;
    const width = logo.scrollWidth;
    if (!avail || !width || width >= avail) return;
    const base = parseFloat(getComputedStyle(logo).fontSize);
    if (!Number.isFinite(base) || base <= 0) return;
    logo.style.fontSize = `${base * (avail / width) * 0.985}px`;
  }

  /** WAI-ARIA menu button: keyboard nav, focus return, Escape. */
  function initNavDropdowns() {
    const header = document.getElementById("site-header");
    const dropdowns = header?.querySelectorAll(".nav-dropdown") ?? [];
    if (!header) return;

    const desktop = () => window.matchMedia("(min-width: 900px)").matches;
    let keyboardOpened = null;

    function menuItems(dropdown) {
      return [...dropdown.querySelectorAll(".nav-dropdown-item")];
    }

    function closeDropdown(dropdown, restoreFocus) {
      if (!dropdown) return;
      dropdown.classList.remove("is-open");
      const trigger = dropdown.querySelector(".nav-dropdown-trigger");
      trigger?.setAttribute("aria-expanded", "false");
      if (restoreFocus && keyboardOpened === dropdown) {
        trigger?.focus();
        keyboardOpened = null;
      }
    }

    function closeAll(except, restoreFocus) {
      dropdowns.forEach((dropdown) => {
        if (dropdown === except) return;
        closeDropdown(dropdown, restoreFocus);
      });
    }

    function openDropdown(dropdown, { focusItem, fromKeyboard }) {
      closeAll(dropdown, false);
      dropdown.classList.add("is-open");
      const trigger = dropdown.querySelector(".nav-dropdown-trigger");
      trigger?.setAttribute("aria-expanded", "true");
      if (fromKeyboard) keyboardOpened = dropdown;
      const items = menuItems(dropdown);
      if (focusItem && items.length) items[0].focus();
    }

    function focusMenuItem(items, current, delta) {
      if (!items.length) return;
      const idx = items.indexOf(current);
      const next = items[(idx + delta + items.length) % items.length];
      next?.focus();
    }

    dropdowns.forEach((dropdown) => {
      const trigger = dropdown.querySelector(".nav-dropdown-trigger");
      const panel = dropdown.querySelector(".nav-dropdown-panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", (event) => {
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (finePointer && desktop()) return;
        event.preventDefault();
        event.stopPropagation();
        const open = !dropdown.classList.contains("is-open");
        if (open) openDropdown(dropdown, { focusItem: true, fromKeyboard: true });
        else closeDropdown(dropdown, true);
      });

      trigger.addEventListener("keydown", (event) => {
        const items = menuItems(dropdown);
        if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openDropdown(dropdown, { focusItem: true, fromKeyboard: true });
          return;
        }
        if (event.key === "ArrowUp") {
          event.preventDefault();
          openDropdown(dropdown, { focusItem: false, fromKeyboard: true });
          if (items.length) items[items.length - 1].focus();
        }
      });

      panel.addEventListener("keydown", (event) => {
        const panelItems = menuItems(dropdown);
        const current = document.activeElement;
        switch (event.key) {
          case "ArrowDown":
            event.preventDefault();
            focusMenuItem(panelItems, current, 1);
            break;
          case "ArrowUp":
            event.preventDefault();
            focusMenuItem(panelItems, current, -1);
            break;
          case "Home":
            event.preventDefault();
            panelItems[0]?.focus();
            break;
          case "End":
            event.preventDefault();
            panelItems[panelItems.length - 1]?.focus();
            break;
          case "Escape":
            event.preventDefault();
            closeDropdown(dropdown, true);
            break;
          case "Tab":
            closeDropdown(dropdown, false);
            break;
          default:
            break;
        }
      });

      menuItems(dropdown).forEach((item) => {
        item.setAttribute("tabindex", "-1");
      });
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest(".nav-dropdown")) return;
      closeAll(null, true);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      const mobileMenuWasOpen = header?.classList.contains("is-open");
      dropdowns.forEach((dropdown) => closeDropdown(dropdown, true));
      header?.classList.remove("is-open");
      const navToggle = document.getElementById("nav-toggle");
      navToggle?.setAttribute("aria-expanded", "false");
      if (mobileMenuWasOpen) navToggle?.focus();
    });
  }

  function initNavScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const sync = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
  }

  function initHeroCodeTabs() {
    const tablist = document.querySelector(".hero-code-tabs");
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const activate = (nextTab, { focus = false } = {}) => {
      tabs.forEach((tab) => {
        const selected = tab === nextTab;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        if (!panel) return;
        panel.hidden = !selected;
        panel.classList.toggle("is-active", selected);
      });
      if (focus) nextTab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        activate(tabs[nextIndex], { focus: true });
      });
    });
  }

  const navMount = document.getElementById("site-nav");
  if (navMount) {
    navMount.outerHTML = renderNav();
    if (mode === "app") {
      document.body.classList.add("app-c2");
      if (!document.querySelector(".c2-dock")) document.body.insertAdjacentHTML("beforeend", renderAppDock());
      // close the session menu on a click outside it
      const acct = document.querySelector(".c2-acct");
      document.addEventListener("click", (event) => {
        if (acct?.open && !acct.contains(event.target)) acct.open = false;
      });
    } else {
      initNavDropdowns();
      initNavScroll();
    }
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (toggle && links && header) {
      toggle.addEventListener("click", () => {
        const open = header.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });

      header.addEventListener("click", (event) => {
        if (!event.target.closest("a") || !header.classList.contains("is-open")) return;
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    }
  }

  initHeroCodeTabs();

  const sideMount = document.getElementById("site-doc-nav");
  if (sideMount && mode === "docs") {
    sideMount.innerHTML = renderDocSidebar();
  }

  const footMount = document.getElementById("site-footer");
  if (footMount) {
    footMount.outerHTML = mode === "app" ? renderAppFooter() : renderFooter();
    if (mode !== "app") initFooterWordmark();
  }
})();
