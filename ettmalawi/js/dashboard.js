/* ================================================
   dashboard.js — All Page Components
   ETT Malawi · Ujamaa Pamodzi Africa
   ================================================ */

"use strict";

const { useState: useSt, useEffect: useEff, useRef: useR } = React;

/* ══════════════════════════════════════════════
   SIDEBAR
══════════════════════════════════════════════ */
function Sidebar({ page, setPage, user, onLogout, open, onClose }) {
  const groups = user ? (NAV_GROUPS[user.role] || []) : PUBLIC_NAV;
  const rc     = user ? ROLE_CFG[user.role] : null;
  const [isMobile, setIsMobile] = useSt(window.innerWidth <= 820);

  useEff(() => {
    const h = () => setIsMobile(window.innerWidth <= 820);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);

  if (page !== "dashboard" || !open) return null;

  return React.createElement(React.Fragment, null,
    /* Backdrop */
    React.createElement("div", { className: "sidebar-backdrop", onClick: onClose }),

    /* Panel */
    React.createElement("div", {
      className: "sidebar-panel",
      style: isMobile ? {
        top: 0, left: 0, bottom: 0, right: "auto",
        width: "78vw", maxWidth: 300, maxHeight: "none",
        flexDirection: "column", flexWrap: "nowrap",
        borderRadius: "0 16px 16px 0",
        animation: "slideInLeft .25s ease"
      } : {}
    },

      /* Mobile brand header */
      isMobile && React.createElement("div", { className: "sidebar-brand" },
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 9 } },
          React.createElement(AfricaLogo, { size: 30 }),
          React.createElement("div", null,
            React.createElement("div", { style: { fontSize: 13, fontWeight: 800, color: "#fff" } }, APP_NAME),
            React.createElement("div", { style: { fontSize: 9, color: "rgba(255,255,255,.5)" } }, "Ujamaa Pamodzi Africa")
          )
        ),
        React.createElement("button", { className: "sidebar-close-btn", onClick: onClose }, "✕")
      ),

      /* Nav */
      React.createElement("nav", { className: "sidebar-nav" },
        ...groups.map(g =>
          React.createElement("div", { key: g.group, className: "sidebar-nav-group" },
            isMobile && React.createElement("div", { className: "sidebar-group-label" }, g.group),
            ...g.items.map(item =>
              React.createElement("div", {
                key: item.id,
                className: "sidebar-nav-item",
                onClick: () => { setPage(item.id); onClose(); }
              },
                React.createElement("span", { className: "nav-icon" }, item.i),
                item.l
              )
            ),
            isMobile && React.createElement("div", { className: "sidebar-group-divider" })
          )
        )
      ),

      /* Mobile footer */
      isMobile && React.createElement("div", { className: "sidebar-footer" },
        !user
          ? React.createElement(Btn, { full: true, onClick: () => { setPage("login"); onClose(); } }, "Sign In")
          : React.createElement("div", null,
              React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 9 } },
                React.createElement("div", {
                  style: { width: 30, height: 30, borderRadius: "50%", background: OR, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }
                }, user.avatar),
                React.createElement("div", { style: { minWidth: 0 } },
                  React.createElement("div", { style: { fontSize: 11.5, fontWeight: 700, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, user.name),
                  React.createElement(Badge, { text: rc.label, color: rc.color, bg: rc.bg })
                )
              ),
              React.createElement("button", {
                onClick: () => { onLogout(); onClose(); },
                style: { width: "100%", padding: 6, borderRadius: 6, border: "none", background: OR_PALE, color: OR_D, fontSize: 11.5, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }
              }, "Sign Out"),
              React.createElement("button", {
                style: { width: "100%", padding: 5, borderRadius: 6, border: "none", background: "rgba(220,38,38,.16)", color: "#fca5a5", fontSize: 11, cursor: "pointer", fontFamily: "inherit", marginTop: 5 }
              }, "🆘 Helpline: 116")
            )
      )
    )
  );
}

/* ══════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════ */
function Dashboard({ user, reports, setPage }) {
  const currentUser = user || { role: "viewer", name: "Public Viewer", district: null };
  const isPublic    = !user;

  const my = (currentUser.role === "data_entry" || currentUser.role === "tot")
    ? reports.filter(r => r.submitted_by === currentUser.name)
    : currentUser.role === "district_coordinator"
    ? reports.filter(r => r.district === currentUser.district)
    : reports;

  const pending  = my.filter(r => r.status === "pending").length;
  const approved = my.filter(r => r.status === "approved").length;
  const students = my.reduce((a, r) => a + r.boys + r.girls, 0);
  const rc       = ROLE_CFG[currentUser.role];

  /* ── Yearly tracking data ── */
  const YEARLY_DATA = [
    { year: "2023", schools: 116,  teachers: 228,  learners: 45600,   targetSchools: 225,   targetLearners: 45000 },
    { year: "2024", schools: 357,  teachers: 727,  learners: 145400,  targetSchools: 950,   targetLearners: 190000 },
    { year: "2025", schools: 975,  teachers: 1973, learners: 395000,  targetSchools: 3000,  targetLearners: 600000, current: true },
    { year: "2026", schools: 18,   teachers: 36,   learners: 7200,    targetSchools: 6000,  targetLearners: 1200000 },
    { year: "2027", schools: 0,    teachers: 0,    learners: 0,       targetSchools: 10000, targetLearners: 2000000, planned: true },
  ];

  const SUMMARY_BADGES = [
    { label: "Total Clusters", value: "393", color: "#854f0b", pale: "#faeeda" },
    { label: "ToTs",           value: "722", color: "#185fa5", pale: "#e6f1fb" },
    { label: "Total Meetings", value: "371", color: "#0f6e56", pale: "#e1f5ee" },
    { label: "Senior ToTs",    value: "9",   color: "#534ab7", pale: "#eeedfe" },
  ];

  const C_BLUE  = "#378ADD", C_AMBER = "#BA7517", C_GREEN = "#1D9E75";
  const C_GRID  = "rgba(0,0,0,0.05)", C_TICK = "#9ca3af";
  const chartRefs = useR({});

  useEff(() => {
    if (typeof Chart === "undefined") return;
    const kill = id => { if (chartRefs.current[id]) { chartRefs.current[id].destroy(); delete chartRefs.current[id]; } };

    const mkLine = (ctx, labels, datasets) => new Chart(ctx, {
      type: "line",
      data: { labels, datasets: datasets.map(d => ({ fill: true, tension: 0.35, pointRadius: 5, pointHoverRadius: 7, ...d })) },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: C_TICK, font: { size: 11 } } },
          y: { grid: { color: C_GRID  }, ticks: { color: C_TICK, font: { size: 11 } } },
        }
      }
    });

    const mkBar = (ctx, labels, datasets) => new Chart(ctx, {
      type: "bar",
      data: { labels, datasets: datasets.map(d => ({ borderRadius: 3, ...d })) },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: C_TICK, font: { size: 10 } } },
          y: { grid: { color: C_GRID  }, ticks: { color: C_TICK, font: { size: 10 } } },
        }
      }
    });

    const lineCtx = document.getElementById("up-line-learners");
    if (lineCtx) {
      kill("line-learners");
      chartRefs.current["line-learners"] = mkLine(lineCtx, YEARLY_DATA.map(d => d.year), [
        { label: "Actual learners", data: YEARLY_DATA.map(d => d.learners), borderColor: C_BLUE, backgroundColor: "rgba(55,138,221,0.08)", pointBackgroundColor: C_BLUE },
        { label: "Target learners", data: YEARLY_DATA.map(d => d.targetLearners), borderColor: C_AMBER, backgroundColor: "rgba(186,117,23,0.06)", borderDash: [5,4], pointBackgroundColor: C_AMBER },
      ]);
    }

    const barYearCtx = document.getElementById("up-bar-year");
    if (barYearCtx) {
      kill("bar-year");
      chartRefs.current["bar-year"] = mkBar(barYearCtx, YEARLY_DATA.map(d => d.year), [
        { label: "Schools reached",  data: YEARLY_DATA.map(d => d.schools),  backgroundColor: C_BLUE  },
        { label: "Teachers trained", data: YEARLY_DATA.map(d => d.teachers), backgroundColor: C_GREEN },
      ]);
    }

    return () => Object.keys(chartRefs.current).forEach(kill);
  }, []);

  const S = {
    card:    { background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: "18px 20px", boxSizing: "border-box" },
    label:   { fontSize: 11, color: "#9ca3af", marginBottom: 3 },
    value:   { fontSize: 22, fontWeight: 700, color: "#111827" },
    sub:     { fontSize: 10, color: "#c4c4c4", marginTop: 2 },
    hr:      { border: "none", borderTop: "1px solid #f3f4f6", margin: "10px 0" },
    dot:     c => ({ width: 9, height: 9, borderRadius: 2, background: c, display: "inline-block", marginRight: 4 }),
    box:     h => ({ position: "relative", width: "100%", height: h }),
    eyebrow: { fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.4, color: "#9ca3af", marginBottom: 4 },
  };

  const LegendRow = ({ items }) => React.createElement("div", { style: { display: "flex", gap: 14, fontSize: 11, color: "#6b7280", flexWrap: "wrap", marginBottom: 10 } },
    ...items.map(([label, color]) => React.createElement("span", { key: label },
      React.createElement("span", { style: S.dot(color) }), label
    ))
  );

  return React.createElement("div", null,

    /* Hero Banner */
    React.createElement("div", { className: "hero-banner" },
      React.createElement("div", { className: "hero-orb" }),
      React.createElement("div", { style: { position: "relative", display: "flex", flexDirection: "column", alignItems: "center" } },
        React.createElement("div", { className: "hero-eyebrow" }, user ? "Welcome back" : "ETT Malawi National Program Dashboard"),
        React.createElement("h1", { className: "hero-title" }, user ? currentUser.name : "Empowering Safer Schools Across Malawi"),
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, flexWrap: "wrap", marginBottom: 24 } },
          React.createElement("span", { style: { background: OR_PALE, color: OR_D, padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 } },
            "🌍 " + (user ? rc.label : "Public access")
          ),
          currentUser.district && React.createElement("span", { style: { fontSize: 12, color: "#6b7280" } }, "📍 " + currentUser.district)
        ),
        React.createElement("div", { className: "hero-actions" },
          isPublic
            ? React.createElement(React.Fragment, null,
                React.createElement(Btn, { onClick: () => setPage("maps") }, "View Coverage Map"),
                React.createElement(Btn, { onClick: () => setPage("impact"), variant: "secondary" }, "Impact Stories"),
                React.createElement(Btn, { onClick: () => setPage("submit"), variant: "ghost" }, "Report a Concern"),
                React.createElement(Btn, { onClick: () => setPage("login"), style: { background: OR, color: "#fff" } }, "Staff Login")
              )
            : React.createElement(React.Fragment, null,
                React.createElement(Btn, { onClick: () => setPage("submit") }, "Submit Report"),
                can(user.role, "approveReport") && pending > 0 &&
                  React.createElement(Btn, { onClick: () => setPage("reports"), style: { background: OR, color: "#fff" } }, `Review (${pending})`),
                can(user.role, "manageUsers") &&
                  React.createElement(Btn, { onClick: () => setPage("users"), style: { background: OR, color: "#fff" } }, "Manage Users")
              )
        )
      )
    ),

    /* Stat strip */
    React.createElement("div", { className: "stat-strip" },
      isPublic
        ? React.createElement(React.Fragment, null,
            React.createElement(StatCard, { icon: "👨‍🎓", label: "Learners Reached", value: "107,080+" }),
            React.createElement(StatCard, { icon: "🏫", label: "Schools Covered",  value: "975" }),
            React.createElement(StatCard, { icon: "📍", label: "Districts Active",  value: "15" }),
            React.createElement(StatCard, { icon: "🎓", label: "TOTs Trained",      value: "722+" }),
            React.createElement(StatCard, { icon: "📘", label: "Sessions Conducted",value: "1,240+" }),
            React.createElement(StatCard, { icon: "🌍", label: "Coverage Progress", value: "69%" })
          )
        : React.createElement(React.Fragment, null,
            React.createElement(StatCard, { icon: "📋", label: "Reports",  value: my.length }),
            React.createElement(StatCard, { icon: "⏳", label: "Pending",  value: pending }),
            React.createElement(StatCard, { icon: "✅", label: "Approved", value: approved }),
            React.createElement(StatCard, { icon: "👨‍🎓", label: "Students", value: students })
          )
    ),

    /* Program Impact (public only) */
    isPublic && React.createElement(Card, { style: { marginBottom: 24 } },
      React.createElement(SH, { title: "Program Impact Across Malawi" }),
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18 } },
        ...[
          { icon: "👦", title: "Boys Empowerment", text: "Helping boys become respectful and responsible young men.", color: "#e8f4f8" },
          { icon: "👧", title: "Girls Empowerment", text: "Building confidence, safety awareness and leadership skills.", color: "#fdf2f8" },
          { icon: "🌍", title: "Community Protection", text: "Supporting safer schools and communities across Malawi.", color: "#f0f9f0" },
        ].map(item =>
          React.createElement("div", {
            key: item.title,
            style: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 20, padding: 20, display: "flex", alignItems: "flex-start", gap: 16, boxSizing: "border-box" }
          },
            React.createElement("div", { style: { width: 52, minWidth: 52, height: 52, borderRadius: 16, background: item.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 } }, item.icon),
            React.createElement("div", { style: { flex: 1, minWidth: 0 } },
              React.createElement("div", { style: { fontWeight: 700, fontSize: 16, marginBottom: 6, color: "#111827" } }, item.title),
              React.createElement("div", { style: { fontSize: 13.5, lineHeight: 1.55, color: "#6b7280" } }, item.text)
            )
          )
        )
      )
    ),

    /* Main Grid */
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 20, alignItems: "start" } },

      /* Recent Reports table */
      !isPublic && React.createElement(Card, { style: { overflow: "hidden", padding: "20px 0 0 0" } },
        React.createElement("div", { style: { padding: "0 20px" } },
          React.createElement(SH, { title: "Recent Reports",
            action: React.createElement(Btn, { size: "sm", variant: "secondary", onClick: () => setPage(user.role === "data_entry" ? "my_reports" : "reports") }, "View All →")
          })
        ),
        React.createElement("div", { style: { overflowX: "auto" } },
          React.createElement("table", { className: "data-table", style: { minWidth: 700 } },
            React.createElement(TH, { cols: ["School","District","Curriculum","Students","Status","Date"] }),
            React.createElement("tbody", null,
              ...my.slice(0,5).map(r =>
                React.createElement("tr", { key: r.id },
                  React.createElement("td", { style: { padding: "14px 12px", fontWeight: 600 } }, r.school),
                  React.createElement("td", { style: { padding: "14px 12px", color: "#6b7280" } }, r.district),
                  React.createElement("td", { style: { padding: "14px 12px" } }, React.createElement(Badge, { text: r.curriculum })),
                  React.createElement("td", { style: { padding: "14px 12px", fontWeight: 500 } }, r.boys + r.girls),
                  React.createElement("td", { style: { padding: "14px 12px" } }, React.createElement(Pill, { s: r.status })),
                  React.createElement("td", { style: { padding: "14px 12px", color: "#9ca3af", fontSize: 11 } }, r.submitted_at)
                )
              ),
              my.length === 0 && React.createElement("tr", null,
                React.createElement("td", { colSpan: 6, style: { padding: 48, textAlign: "center", color: "#9ca3af" } }, "📭 No reports yet")
              )
            )
          )
        )
      ),

      /* Numbers Tracking Tool */
      React.createElement("div", { style: { marginTop: 0, width: "100%" } },
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 16 } },
          React.createElement("div", null,
            React.createElement("div", { style: S.eyebrow }, "Ujamaa Pamodzi · Numbers Tracking Tool"),
            React.createElement("div", { style: { fontSize: 20, fontWeight: 800, color: "#111827" } }, "Transition to Scale-Up")
          ),
          React.createElement("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } },
            ...SUMMARY_BADGES.map(b =>
              React.createElement("span", { key: b.label, style: { background: b.pale, color: b.color, padding: "4px 12px", borderRadius: 999, fontSize: 11, fontWeight: 700 } },
                `${b.value} ${b.label}`
              )
            )
          )
        ),

        /* Yearly cards */
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginBottom: 24 } },
          ...YEARLY_DATA.map(d =>
            React.createElement("div", { key: d.year, style: { ...S.card, border: d.current ? "1.5px solid #378ADD" : "1px solid #f0f0f0", background: d.planned ? "#fafafa" : "#fff" } },
              React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 } },
                React.createElement("span", { style: { fontSize: 13, fontWeight: 700, color: d.planned ? "#c4c4c4" : "#185fa5" } }, d.year),
                d.current && React.createElement("span", { style: { fontSize: 9, fontWeight: 700, background: "#e6f1fb", color: "#185fa5", padding: "2px 7px", borderRadius: 999 } }, "Current"),
                d.planned && React.createElement("span", { style: { fontSize: 9, fontWeight: 700, background: "#f3f4f6", color: "#9ca3af", padding: "2px 7px", borderRadius: 999 } }, "Planned")
              ),
              React.createElement("div", { style: S.label }, "Schools reached"),
              React.createElement("div", { style: { ...S.value, fontSize: 18, color: d.planned ? "#c4c4c4" : "#111827" } }, d.schools.toLocaleString()),
              React.createElement("hr", { style: S.hr }),
              React.createElement("div", { style: S.label }, "Teachers trained"),
              React.createElement("div", { style: { ...S.value, fontSize: 18 } }, d.teachers.toLocaleString()),
              React.createElement("hr", { style: S.hr }),
              React.createElement("div", { style: S.label }, "Learners trained"),
              React.createElement("div", { style: { ...S.value, fontSize: 18 } }, d.learners.toLocaleString()),
              React.createElement("div", { style: S.sub }, `target ${d.targetSchools.toLocaleString()} schools · ${d.targetLearners.toLocaleString()} learners`)
            )
          )
        ),

        /* Charts */
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 20, marginBottom: 20 } },
          React.createElement("div", { style: S.card },
            React.createElement("div", { style: { fontSize: 13, fontWeight: 700, marginBottom: 2 } }, "Learners Trained vs Target"),
            React.createElement("div", { style: { fontSize: 11, color: "#9ca3af", marginBottom: 10 } }, "Actual vs target across all years"),
            React.createElement(LegendRow, { items: [["Actual learners", C_BLUE], ["Target", C_AMBER]] }),
            React.createElement("div", { style: S.box(200) }, React.createElement("canvas", { id: "up-line-learners" }))
          ),
          React.createElement("div", { style: S.card },
            React.createElement("div", { style: { fontSize: 13, fontWeight: 700, marginBottom: 2 } }, "Schools Reached & Teachers Trained"),
            React.createElement("div", { style: { fontSize: 11, color: "#9ca3af", marginBottom: 10 } }, "Annual totals across transition period"),
            React.createElement(LegendRow, { items: [["Schools reached", C_BLUE], ["Teachers trained", C_GREEN]] }),
            React.createElement("div", { style: S.box(200) }, React.createElement("canvas", { id: "up-bar-year" }))
          )
        )
      )
    ),

    /* Bottom panels */
    React.createElement("div", { style: { marginTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 } },

      /* Quick Actions */
      React.createElement(Card, { style: { padding: 20 } },
        React.createElement(SH, { title: "Quick Actions" }),
        React.createElement("div", { style: { display: "grid", gap: 12, marginTop: 8 } },
          React.createElement(Btn, { onClick: () => setPage("submit"), full: true, style: { padding: "12px 16px" } }, "📝 " + (user ? "Submit Report" : "Report Case")),
          user && React.createElement(Btn, { variant: "secondary", onClick: () => setPage("curriculum"), full: true, style: { padding: "12px 16px" } }, "📘 Curriculum"),
          React.createElement(Btn, { variant: "ghost", onClick: () => setPage("maps"), full: true, style: { padding: "12px 16px" } }, "🗺️ View Maps"),
          user && React.createElement(Btn, { variant: "ghost", onClick: () => setPage("analytics"), full: true, style: { padding: "12px 16px" } }, "📊 Analytics")
        )
      ),

      /* Emergency Contacts */
      React.createElement(Card, { style: { background: "linear-gradient(135deg,#fff7ef 0%,#fffbf5 100%)", border: "1px solid #fde7cf", padding: 20, position: "relative", overflow: "hidden" } },
        React.createElement("div", { style: { position: "absolute", top: -20, right: -20, fontSize: 80, opacity: 0.08, pointerEvents: "none" } }, "🆘"),
        React.createElement("div", { style: { fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1, color: "#92400e", marginBottom: 14 } }, "⚡ Emergency Contacts"),
        React.createElement("div", { style: { fontSize: 14, lineHeight: 2, color: "#374151" } },
          React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 6 } }, React.createElement("span", { style: { fontSize: 18 } }, "🆘"), React.createElement("span", null, React.createElement("b", null, "Child Helpline:"), " 116")),
          React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 6 } }, React.createElement("span", { style: { fontSize: 18 } }, "👮"), React.createElement("span", null, React.createElement("b", null, "VSU Police:"), " 997")),
          React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, React.createElement("span", { style: { fontSize: 18 } }, "📧"), React.createElement("span", null, React.createElement("b", null, "Email:"), " info@ujamaa.mw"))
        )
      ),

      /* Districts by Region */
      React.createElement(Card, null,
        React.createElement(SH, { title: "Districts by Region",
          action: React.createElement(Btn, { size: "sm", variant: "secondary", onClick: () => setPage("districts") }, "View All →")
        }),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr", gap: 14 } },
          ...[
            { r: "Northern", active: "6/6", ds: ["Chitipa","Karonga","Rumphi","Nkhata Bay","Mzimba","Likoma"] },
            { r: "Central",  active: "6/9", ds: ["Lilongwe","Dowa","Kasungu","Dedza","Ntcheu","Nkhotakota"] },
            { r: "Southern", active: "10/13", ds: ["Blantyre","Zomba","Mangochi","Thyolo","Mulanje","Balaka"] },
          ].map(g =>
            React.createElement("div", { key: g.r },
              React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, marginBottom: 7 } },
                React.createElement("span", null, g.r),
                React.createElement("span", { style: { color: OR } }, g.active)
              ),
              React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 } },
                ...g.ds.map(d =>
                  React.createElement("span", { key: d, onClick: () => setPage("districts"), style: { padding: "4px 9px", borderRadius: 7, fontSize: 11, fontWeight: 600, background: OR_PALE, color: OR_D, cursor: "pointer" } }, d)
                )
              )
            )
          )
        )
      )
    )
  );
}

/* ══════════════════════════════════════════════
   SUBMIT REPORT
══════════════════════════════════════════════ */
function SubmitReport({ user, onSubmit, showToast }) {
  const isPublic = !user;
  const assignedCluster = user?.role === "tot" ? CLUSTERS.find(c => c.id === user.clusterId) : null;
  const E = isPublic
    ? { school: "", district: "", zone: "", boys: "", girls: "", curriculum: "Harassment or intimidation", session: "", challenges: "", success: "" }
    : { school: "", district: user?.district || "", zone: assignedCluster?.name || "", boys: "", girls: "", curriculum: "HIM", session: "", challenges: "", success: "" };
  const [f, setF] = useSt(E);
  const [done, setDone] = useSt(false);
  const s = k => e => setF(p => ({ ...p, [k]: e.target.value }));

  const submit = () => {
    if (isPublic) {
      if (!f.school || !f.district || !f.session) { showToast("Please fill in the required case details"); return; }
      onSubmit({ ...f, boys: parseInt(f.boys)||0, girls: parseInt(f.girls)||0, zone: f.zone||"Not specified", status: "pending", submitted_by: "Public case report", submitted_at: new Date().toISOString().split("T")[0] });
      setDone(true); showToast("Case report sent for safe review"); return;
    }
    if (!f.school || !f.district || !f.zone || !f.session) { showToast("⚠️ Please fill in all required fields"); return; }
    onSubmit({ ...f, boys: parseInt(f.boys)||0, girls: parseInt(f.girls)||0, status: "pending", submitted_by: user.name, submitted_at: new Date().toISOString().split("T")[0] });
    setDone(true); showToast("✅ Report submitted — awaiting review");
  };

  if (done) return React.createElement("div", { style: { maxWidth: 440, margin: "0 auto", textAlign: "center", padding: 36 } },
    React.createElement("div", { style: { fontSize: 52, marginBottom: 10 } }, "✅"),
    React.createElement("h2", { style: { margin: "0 0 8px" } }, isPublic ? "Case Report Sent" : "Report Submitted!"),
    React.createElement("p", { style: { color: "#6b7280", fontSize: 13, marginBottom: 18 } },
      isPublic ? "Thank you. If someone is in immediate danger, call Child Helpline 116 or VSU Police 997 now." : "Pending review by your District Coordinator or National Admin."
    ),
    React.createElement("div", { style: { display: "flex", gap: 8, justifyContent: "center" } },
      React.createElement(Btn, { onClick: () => { setF(E); setDone(false); } }, isPublic ? "Report Another Case" : "Submit Another"),
      React.createElement(Btn, { variant: "secondary", onClick: () => setDone(false) }, "Back")
    )
  );

  if (isPublic) return React.createElement("div", { style: { maxWidth: 760, margin: "0 auto" } },
    React.createElement(Kicker, { text: "Safe Reporting" }),
    React.createElement("h1", { style: { margin: "0 0 4px", fontSize: 23, fontWeight: 800, color: BLACK } }, "Report a Case"),
    React.createElement("p", { style: { margin: "0 0 14px", color: "#4b5563", fontSize: 13, lineHeight: 1.6 } }, "Use this page to report suspected or confirmed SGBV concerns safely."),
    React.createElement(Card, { style: { background: BLACK, color: "#fff", border: "none", marginBottom: 14 } },
      React.createElement("div", { style: { fontSize: 12.5, lineHeight: 1.7 } },
        React.createElement("b", null, "You can report:"), " sexual harassment, assault, defilement, exploitation, coercion, threats, bullying, unsafe school routes, online abuse, forced relationships, child marriage concerns."
      ),
      React.createElement("div", { style: { fontSize: 11.5, color: "rgba(255,255,255,.68)", marginTop: 8 } }, "Emergency: Child Helpline 116 · VSU Police 997")
    ),
    React.createElement(Card, null,
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 } },
        React.createElement(FInput, { label: "Where did it happen? *", placeholder: "School, community, route, or online", value: f.school, onChange: s("school") }),
        React.createElement(FSelect, { label: "District *", value: f.district, onChange: s("district") },
          React.createElement("option", { value: "" }, "Select district..."),
          ...DISTRICT_LIST.map(d => React.createElement("option", { key: d }, d))
        )
      ),
      React.createElement(FSelect, { label: "What are you reporting? *", value: f.curriculum, onChange: s("curriculum") },
        ...["Harassment or intimidation","Sexual assault or attempted assault","Defilement or abuse of a child","Exploitation, coercion, or transactional sex","Threats, stalking, or retaliation","Online abuse or image-based abuse","Unsafe school route or unsafe learning space","Forced relationship or child marriage concern","Need referral, counselling, or protection support","Other SGBV concern"].map(x => React.createElement("option", { key: x }, x))
      ),
      React.createElement(FSelect, { label: "Who is affected?", value: f.zone, onChange: s("zone") },
        ...["Prefer not to say","Girl learner","Boy learner","Young woman","Young man","Adult woman","Adult man","Group of learners","Other / unknown"].map(x => React.createElement("option", { key: x, value: x }, x))
      ),
      React.createElement(FArea, { label: "What happened? *", placeholder: "Briefly describe what happened, when, and whether the person is safe.", value: f.session, onChange: s("session") }),
      React.createElement(FArea, { label: "Immediate support needed", placeholder: "Medical help, police/VSU, counselling, safe transport, referral.", value: f.challenges, onChange: s("challenges") }),
      React.createElement(FArea, { label: "Contact or follow-up note", placeholder: "Optional. Safe contact method or preference.", value: f.success, onChange: s("success") }),
      React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 4 } },
        React.createElement(Btn, { onClick: submit }, "Send Case Report"),
        React.createElement(Btn, { variant: "secondary", onClick: () => setF(E) }, "Reset")
      )
    )
  );

  return React.createElement("div", { style: { maxWidth: 640, margin: "0 auto" } },
    React.createElement(Kicker, { text: "Field Reporting" }),
    React.createElement("h1", { style: { margin: "0 0 4px", fontSize: 21, fontWeight: 700 } }, "Submit Session Report"),
    React.createElement("p", { style: { margin: "0 0 14px", color: "#6b7280", fontSize: 13 } },
      assignedCluster ? `Record attendance for ${assignedCluster.name}.` : "Record attendance, session details, challenges and successes."
    ),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 } },
      ...[["12","Schools Reported"],["4","Clusters Active"],["21","Reports Submitted"]].map(([v,l]) =>
        React.createElement("div", { key: l, style: { background: OR_PALE, borderRadius: 8, padding: 9, textAlign: "center" } },
          React.createElement("div", { style: { fontSize: 20, fontWeight: 700, color: OR } }, v),
          React.createElement("div", { style: { fontSize: 10, color: OR_D } }, l)
        )
      )
    ),
    React.createElement(Card, null,
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 } },
        React.createElement(FInput, { label: "School Name *", placeholder: "e.g. Kawale Primary", value: f.school, onChange: s("school") }),
        React.createElement(FSelect, { label: "District *", value: f.district, onChange: s("district") },
          React.createElement("option", { value: "" }, "Select district…"),
          ...DISTRICT_LIST.map(d => React.createElement("option", { key: d }, d))
        )
      ),
      React.createElement(FInput, { label: assignedCluster ? "Assigned Cluster *" : "Education Zone *", value: f.zone, onChange: s("zone"), readOnly: !!assignedCluster }),
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 } },
        React.createElement(FInput, { label: "Number of Boys", type: "number", placeholder: "0", min: "0", value: f.boys, onChange: s("boys") }),
        React.createElement(FInput, { label: "Number of Girls", type: "number", placeholder: "0", min: "0", value: f.girls, onChange: s("girls") })
      ),
      React.createElement(FSelect, { label: "Curriculum *", value: f.curriculum, onChange: s("curriculum") },
        React.createElement("option", { value: "HIM" }, "HIM — Hero in Me (Boys)"),
        React.createElement("option", { value: "GESD" }, "GESD — Girls Empowerment"),
        React.createElement("option", { value: "Combined" }, "Combined Session")
      ),
      React.createElement(FSelect, { label: "Session Conducted *", value: f.session, onChange: s("session") },
        React.createElement("option", { value: "" }, "Select session…"),
        ...(SESSION_LISTS[f.curriculum] || []).map(x => React.createElement("option", { key: x }, x))
      ),
      React.createElement(FArea, { label: "Challenges Faced", placeholder: "Any challenges, low attendance, resource gaps…", value: f.challenges, onChange: s("challenges") }),
      React.createElement(FArea, { label: "Success Stories", placeholder: "Positive outcomes, memorable moments…", value: f.success, onChange: s("success") }),
      React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 4 } },
        React.createElement(Btn, { onClick: submit }, "📤 Submit Report"),
        React.createElement(Btn, { variant: "secondary", onClick: () => setF(E) }, "Reset")
      )
    )
  );
}

/* ══════════════════════════════════════════════
   MAPS PAGE
══════════════════════════════════════════════ */
function MapsPage({ setPage, user, focus }) {
  const [selectedRegion,  setSelectedRegion]  = useSt("All");
  const [selectedCluster, setSelectedCluster] = useSt(null);
  const [showLegend,      setShowLegend]      = useSt(true);
  const mapRef = useR(null);

  const clustersWithCoords = CLUSTERS.map(c => {
    const district = DISTRICTS.find(d => d.name === c.district);
    return { ...c, region: district?.r || "Central", lat: DISTRICT_INFO[c.district]?.lat || -13.5, lng: DISTRICT_INFO[c.district]?.lng || 34 };
  });

  const filteredClusters = selectedRegion === "All" ? clustersWithCoords : clustersWithCoords.filter(c => c.region === selectedRegion);

  const flyToCluster = cluster => { if (mapRef.current) mapRef.current.flyTo([cluster.lat, cluster.lng], 9, { duration: 2 }); };

  useEff(() => {
    if (!window.L) return;
    const map = L.map("ett-map", { zoomControl: true }).setView([-13.5, 34], 6);
    mapRef.current = map;
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", { attribution: "© OpenStreetMap contributors © CARTO" }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);

    filteredClusters.forEach(cluster => {
      const color = cluster.progress >= 80 ? "#16a34a" : cluster.progress >= 60 ? "#ea580c" : "#dc2626";
      const marker = L.circleMarker([cluster.lat, cluster.lng], { radius: 11, fillColor: color, color: "#fff", weight: 2, fillOpacity: 0.9 }).addTo(map);
      marker.bindPopup(`<div style="min-width:220px;font-family:Arial"><h3 style="margin:0 0 6px;font-size:15px">${cluster.name}</h3><div style="font-size:12px;color:#555;margin-bottom:8px">${cluster.district} District</div><div style="margin-bottom:6px"><b>Schools:</b> ${cluster.schools}</div><div style="margin-bottom:6px"><b>Students:</b> ${cluster.students}</div><div style="margin-bottom:10px"><b>Progress:</b> ${cluster.progress}%</div><button onclick="window.openClusterModal(${cluster.id})" style="width:100%;border:none;background:#ea6c0a;color:white;padding:8px;border-radius:8px;cursor:pointer;font-weight:bold">View Details</button></div>`);
      marker.on("click", () => flyToCluster(cluster));
    });

    DISTRICTS.forEach(district => {
      const coords = DISTRICT_INFO[district.name];
      if (!coords) return;
      L.circleMarker([coords.lat, coords.lng], { radius: 5, fillColor: "#111827", color: "#fff", weight: 1, fillOpacity: 0.9 }).addTo(map).bindTooltip(district.name);
    });

    CLUSTER_SCHOOLS.forEach(cg => {
      const cluster = clustersWithCoords.find(c => c.id === cg.clusterId);
      if (!cluster) return;
      const pts = [];
      cg.schools.forEach(school => {
        pts.push([school.lat, school.lng]);
        L.circleMarker([school.lat, school.lng], { radius: 7, fillColor: "#2563eb", color: "#fff", weight: 2, fillOpacity: 1 }).addTo(map).bindPopup(`<div style="font-family:Arial"><b>${school.name}</b><br/>Cluster: ${cluster.name}</div>`);
        L.polyline([[cluster.lat, cluster.lng],[school.lat, school.lng]], { color: "#94a3b8", weight: 2, opacity: 0.7, dashArray: "5,5" }).addTo(map);
      });
      if (pts.length > 1) L.polyline(pts, { color: "#2563eb", weight: 3, opacity: 0.5 }).addTo(map);
    });

    return () => map.remove();
  }, [selectedRegion]);

  window.openClusterModal = id => setSelectedCluster(clustersWithCoords.find(c => c.id === id));

  return React.createElement("div", null,
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "320px 1fr", gap: 14 }, "data-map-grid": "" },

      /* Sidebar */
      React.createElement("div", { style: { background: "#fff", borderRadius: 16, border: "1px solid #eee", padding: 16, maxHeight: "82vh", overflowY: "auto", boxShadow: "0 10px 24px rgba(0,0,0,.06)" } },
        React.createElement("h2", { style: { marginTop: 0 } }, "Malawi Clusters"),
        React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 } },
          ...["All","Northern","Central","Southern"].map(region =>
            React.createElement("button", { key: region, onClick: () => setSelectedRegion(region), style: { border: "none", background: selectedRegion === region ? "#ea6c0a" : "#f3f4f6", color: selectedRegion === region ? "#fff" : "#111", padding: "8px 12px", borderRadius: 20, cursor: "pointer", fontWeight: 700 } }, region)
          )
        ),
        React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10 } },
          ...filteredClusters.map(cluster =>
            React.createElement("div", { key: cluster.id, onClick: () => { flyToCluster(cluster); setSelectedCluster(cluster); }, style: { padding: 14, borderRadius: 12, border: "1px solid #eee", cursor: "pointer" } },
              React.createElement("div", { style: { fontWeight: 700 } }, cluster.name),
              React.createElement("div", { style: { fontSize: 12, color: "#666", marginTop: 4 } }, cluster.district)
            )
          )
        )
      ),

      /* Map */
      React.createElement("div", { style: { position: "relative" } },
        React.createElement("div", { id: "ett-map" }),
        React.createElement("div", { style: { position: "absolute", top: 14, right: 14, zIndex: 1000 } },
          React.createElement("button", { onClick: () => setShowLegend(!showLegend), style: { background: "#fff", border: "none", padding: "10px 14px", borderRadius: 10, fontWeight: 700, cursor: "pointer" } }, "Legend"),
          showLegend && React.createElement("div", { style: { marginTop: 10, background: "#fff", padding: 14, borderRadius: 12, width: 180 } },
            ...[{ color: "#16a34a", label: "High Progress" },{ color: "#ea580c", label: "Medium Progress" },{ color: "#dc2626", label: "Low Progress" }].map(item =>
              React.createElement("div", { key: item.label, style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 10 } },
                React.createElement("div", { style: { width: 14, height: 14, borderRadius: "50%", background: item.color } }),
                React.createElement("span", null, item.label)
              )
            )
          )
        )
      )
    ),

    selectedCluster && React.createElement(Modal, { title: selectedCluster.name, onClose: () => setSelectedCluster(null), width: 500 },
      React.createElement("div", { style: { display: "grid", gap: 16 } },
        React.createElement("div", null, React.createElement("b", null, "District: "), selectedCluster.district),
        React.createElement("div", null, React.createElement("b", null, "Schools: "),  selectedCluster.schools),
        React.createElement("div", null, React.createElement("b", null, "Students: "), selectedCluster.students),
        React.createElement("div", null, React.createElement("b", null, "Progress: "), `${selectedCluster.progress}%`)
      )
    )
  );
}

/* ══════════════════════════════════════════════
   CLUSTERS
══════════════════════════════════════════════ */
function ClustersPage({ user, onOpenMap, setPage }) {
  const list = user.role === "tot"
    ? CLUSTERS.filter(c => c.id === user.clusterId)
    : user.role === "district_coordinator"
    ? CLUSTERS.filter(c => c.district === user.district)
    : CLUSTERS;

  return React.createElement("div", null,
    React.createElement(Kicker, { text: user.role === "tot" ? "My Assigned Cluster" : "Cluster Management" }),
    React.createElement("h1", { style: { margin: "0 0 6px", fontSize: 24, fontWeight: 800, color: BLACK } }, user.role === "tot" ? "My School Cluster" : "School Clusters"),
    React.createElement("p", { style: { margin: "0 0 14px", fontSize: 12.5, color: "#6b7280" } }, "Select a cluster to view its location on the live Malawi map."),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(135px,1fr))", gap: 9, marginBottom: 16 } },
      React.createElement(StatCard, { icon: "🏫", label: "Clusters",  value: 127 }),
      React.createElement(StatCard, { icon: "🏛️", label: "Schools",   value: 378 }),
      React.createElement(StatCard, { icon: "👨‍🎓", label: "Students", value: "7,620" }),
      React.createElement(StatCard, { icon: "📈", label: "Avg Progress", value: "69%" })
    ),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(245px,1fr))", gap: 9 } },
      ...list.map(c =>
        React.createElement(Card, { key: c.id, style: { borderLeft: `4px solid ${OR}`, cursor: "pointer" }, onClick: () => onOpenMap({ type: "cluster", id: c.id, name: c.name, ts: Date.now() }) },
          React.createElement("div", { style: { display: "flex", justifyContent: "space-between", gap: 8, alignItems: "flex-start" } },
            React.createElement("div", { style: { fontWeight: 800, fontSize: 13.5, marginBottom: 2, color: BLACK } }, c.name),
            React.createElement(Badge, { text: user.role === "tot" ? "Assigned" : "Map", color: OR_D, bg: OR_PALE })
          ),
          React.createElement("div", { style: { fontSize: 11.5, color: "#6b7280", marginBottom: 9 } }, `📍 ${c.district} · Lead: ${c.lead}`),
          React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 5, marginBottom: 9 } },
            ...[["Schools",c.schools],["Students",c.students.toLocaleString()],["Trained",c.trained]].map(([l,v]) =>
              React.createElement("div", { key: l, style: { textAlign: "center", background: "#fafaf9", borderRadius: 6, padding: "5px 4px" } },
                React.createElement("div", { style: { fontSize: 15, fontWeight: 700, color: OR } }, v),
                React.createElement("div", { style: { fontSize: 9.5, color: "#9ca3af" } }, l)
              )
            )
          ),
          React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6b7280", marginBottom: 3 } },
            React.createElement("span", null, "Progress"),
            React.createElement("span", { style: { fontWeight: 700, color: OR } }, `${c.progress}%`)
          ),
          React.createElement(ProgBar, { pct: c.progress }),
          user.role === "tot" && React.createElement(Btn, { size: "sm", style: { marginTop: 10 }, onClick: e => { e.stopPropagation(); setPage("submit"); } }, "Submit Cluster Report")
        )
      )
    )
  );
}

/* ══════════════════════════════════════════════
   DISTRICTS
══════════════════════════════════════════════ */
function DistrictsPage({ user, onOpenMap }) {
  const [region, setRegion] = useSt("all");
  const filtered = DISTRICTS.filter(d => (region === "all" || d.r === region) && (!(user?.role === "tot") || d.name === user.district));

  return React.createElement("div", null,
    React.createElement(Kicker, { text: "All 28 Districts" }),
    React.createElement("h1", { style: { margin: "0 0 6px", fontSize: 24, fontWeight: 800, color: BLACK } }, user?.role === "tot" ? "My District" : "Implementing Districts"),
    React.createElement("p", { style: { margin: "0 0 14px", fontSize: 12.5, color: "#6b7280" } }, "Select a district to open it on the live Malawi map."),
    React.createElement(FilterBar, { options: ["all","Northern","Central","Southern"].map(r => ({ v: r, l: r === "all" ? "All Regions" : r })), active: region, onChange: setRegion }),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 9 } },
      ...filtered.map(d => {
        const pct = d.schools ? Math.round(d.cov / d.schools * 100) : 0;
        const col = d.s === "Active" ? OR_D : d.s === "Completed" ? "#065f46" : "#6b7280";
        const bg  = d.s === "Active" ? OR_PALE : d.s === "Completed" ? "#d1fae5" : "#f3f4f6";
        return React.createElement(Card, { key: d.name, style: { cursor: "pointer", borderLeft: `4px solid ${col}` }, onClick: () => onOpenMap({ type: "district", name: d.name, ts: Date.now() }) },
          React.createElement("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 5 } },
            React.createElement("div", null,
              React.createElement("div", { style: { fontWeight: 700, fontSize: 13, color: OR } }, d.name),
              React.createElement("div", { style: { fontSize: 10, color: "#9ca3af" } }, d.r)
            ),
            React.createElement(Badge, { text: d.s, color: col, bg })
          ),
          React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, marginBottom: 7 } },
            ...[["TOTs",d.tots],["Schools",d.schools]].map(([l,v]) =>
              React.createElement("div", { key: l, style: { textAlign: "center", background: "#fafaf9", borderRadius: 5, padding: "5px 3px" } },
                React.createElement("div", { style: { fontSize: 14, fontWeight: 700, color: OR } }, v),
                React.createElement("div", { style: { fontSize: 9.5, color: "#9ca3af" } }, l)
              )
            )
          ),
          React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6b7280", marginBottom: 3 } },
            React.createElement("span", null, "Coverage"),
            React.createElement("span", { style: { fontWeight: 700 } }, `${d.cov}/${d.schools} (${pct}%)`)
          ),
          React.createElement(ProgBar, { pct })
        );
      })
    )
  );
}

/* ══════════════════════════════════════════════
   TRAININGS
══════════════════════════════════════════════ */
function TrainingsPage() {
  const [filt, setFilt] = useSt("all");
  const pm = { active: { c: OR_D, bg: OR_PALE }, upcoming: { c: "#92400e", bg: "#fef9c3" }, completed: { c: "#6b7280", bg: "#f3f4f6" } };
  const visible = filt === "all" ? TRAININGS : TRAININGS.filter(t => t.s === filt);

  return React.createElement("div", null,
    React.createElement(Kicker, { text: "Training Management" }),
    React.createElement("h1", { style: { margin: "0 0 13px", fontSize: 21, fontWeight: 700 } }, "Current Trainings"),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 9, marginBottom: 14 } },
      React.createElement(StatCard, { icon: "▶️", label: "In Progress", value: 2 }),
      React.createElement(StatCard, { icon: "⏰", label: "Upcoming",    value: 2 }),
      React.createElement(StatCard, { icon: "✅", label: "Completed",   value: 2, color: "#15803d" })
    ),
    React.createElement(FilterBar, { options: ["all","active","upcoming","completed"].map(x => ({ v: x, l: x.charAt(0).toUpperCase()+x.slice(1) })), active: filt, onChange: setFilt }),
    React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 9 } },
      ...visible.map(t => {
        const pct = t.s === "completed" ? 100 : t.s === "upcoming" ? 0 : Math.round((t.day/6)*100);
        const m   = pm[t.s];
        return React.createElement(Card, { key: t.name },
          React.createElement("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 9 } },
            React.createElement("div", null,
              React.createElement("div", { style: { fontWeight: 700, fontSize: 13, marginBottom: 2 } }, t.name),
              React.createElement("div", { style: { fontSize: 11, color: "#9ca3af", display: "flex", flexWrap: "wrap", gap: 8 } },
                React.createElement("span", null, `📍 ${t.loc} · ${t.dates}`),
                React.createElement("span", null, `👤 ${t.pax} participants`)
              ),
              React.createElement("div", { style: { fontSize: 11, color: "#9ca3af", marginTop: 2 } }, `🏛️ ${t.venue} · 👩‍🏫 ${t.trainers}`)
            ),
            React.createElement(Badge, { text: t.s === "active" ? "In Progress" : t.s.charAt(0).toUpperCase()+t.s.slice(1), color: m.c, bg: m.bg })
          ),
          t.s !== "upcoming" && React.createElement("div", null,
            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 11, color: "#9ca3af", marginBottom: 3 } },
              React.createElement("span", null, t.s === "completed" ? "Complete" : `Day ${t.day} of 6`),
              React.createElement("span", null, `${pct}%`)
            ),
            React.createElement(ProgBar, { pct }),
            React.createElement("div", { style: { display: "flex", gap: 4, marginTop: 7 } },
              ...[1,2,3,4,5,6].map(n => {
                const cls = t.s === "completed" ? "done" : n < t.day ? "done" : n === t.day ? "today" : "";
                const bg  = cls === "done" ? OR : cls === "today" ? OR_D : "#f1f5f9";
                const col = cls ? "#fff" : "#9ca3af";
                return React.createElement("div", { key: n, style: { width: 22, height: 22, borderRadius: "50%", background: bg, color: col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, border: `2px solid ${cls ? bg : "#e5e7eb"}` } }, n);
              })
            )
          )
        );
      })
    )
  );
}

/* ══════════════════════════════════════════════
   ETT TRAINING PAGE
══════════════════════════════════════════════ */
function ETTPage() {
  return React.createElement("div", null,
    React.createElement(Kicker, { text: "Program Overview" }),
    React.createElement("h1", { style: { margin: "0 0 4px", fontSize: 21, fontWeight: 700 } }, "Empowerment Transformation Training"),
    React.createElement("p", { style: { margin: "0 0 14px", color: "#6b7280", fontSize: 13 } }, "A 6-day teacher training program by Ujamaa Pamodzi Africa fighting SGBV through education."),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 9, marginBottom: 16 } },
      ...[
        ["🛡️","Prevent SGBV","Equip students to recognize and prevent sexual and gender-based violence"],
        ["👩‍🏫","Empower Teachers","Train educators to deliver age-appropriate SGBV prevention in schools"],
        ["⚖️","Promote Equality","Challenge harmful gender norms and stereotypes in schools"],
        ["🏡","Safe Spaces","Create supportive environments where all students can thrive"],
        ["🤝","Community","Connect schools through cluster-based implementation"],
        ["✨","Transformation","Foster lasting behavioral change through education"],
      ].map(([i,t,d]) =>
        React.createElement(Card, { key: t },
          React.createElement("div", { style: { fontSize: 22, marginBottom: 7 } }, i),
          React.createElement("div", { style: { fontWeight: 700, fontSize: 12.5, marginBottom: 3 } }, t),
          React.createElement("div", { style: { fontSize: 11, color: "#6b7280", lineHeight: 1.5 } }, d)
        )
      )
    ),
    React.createElement(Card, null,
      React.createElement(SH, { title: "6-Day Training Curriculum" }),
      React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 7 } },
        ...[
          ["1","Foundations of SGBV Awareness","Definitions, types, root causes. Gender norms. Malawi's Gender Equality Act."],
          ["2","Empowerment Through Education","Practical strategies teachers apply immediately in classrooms."],
          ["3","Identifying & Responding to SGBV","Identify cases and respond through established referral pathways."],
          ["4","Teaching the ETT Curriculum","Deliver ETT content through interactive, age-appropriate methods."],
          ["5","Community Engagement & Cluster Formation","Form school clusters and engage communities as partners."],
          ["6","Implementation Planning & Graduation","Complete plans and officially launch school clusters."],
        ].map(([n,t,d]) =>
          React.createElement("div", { key: n, style: { display: "flex", gap: 11, padding: 10, borderRadius: 9, border: "1px solid #e5e7eb" } },
            React.createElement("div", { style: { width: 28, height: 28, borderRadius: "50%", background: OR, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 } }, n),
            React.createElement("div", null,
              React.createElement("div", { style: { fontWeight: 700, fontSize: 12.5, marginBottom: 2 } }, t),
              React.createElement("div", { style: { fontSize: 11.5, color: "#6b7280" } }, d)
            )
          )
        )
      )
    )
  );
}

/* ══════════════════════════════════════════════
   CURRICULUM
══════════════════════════════════════════════ */
function CurriculumPage() {
  const [tab, setTab] = useSt("him");
  const [sel, setSel] = useSt(null);
  const sessions = tab === "him" ? HIM_SESSIONS : GESD_SESSIONS;
  const ac  = tab === "him" ? "#2563a8" : "#a82563";
  const abg = tab === "him" ? "#e8f0fb" : "#fbe8f0";
  const hbg = tab === "him" ? "#1a3a5c" : "#5c1a3a";

  return React.createElement("div", null,
    React.createElement(Kicker, { text: "Digital Curriculum Panel" }),
    React.createElement("h1", { style: { margin: "0 0 4px", fontSize: 21, fontWeight: 700 } }, "Student Curriculum"),
    React.createElement("p", { style: { margin: "0 0 14px", color: "#6b7280", fontSize: 13 } }, "Click any session to explore content and objectives."),
    React.createElement("div", { style: { display: "flex", borderBottom: "2px solid #e5e7eb", marginBottom: 16 } },
      ...[["him","🦸 Hero in Me (HIM) — Boys"],["gesd","👧 GESD — Girls"]].map(([k,l]) =>
        React.createElement("button", { key: k, onClick: () => setTab(k), style: { padding: "9px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", color: tab===k ? ac : "#9ca3af", background: "none", border: "none", borderBottom: `3px solid ${tab===k ? ac : "transparent"}`, marginBottom: -2 } }, l)
      )
    ),
    React.createElement("div", { style: { background: hbg, borderRadius: 10, padding: "18px 22px", color: "#fff", marginBottom: 14 } },
      React.createElement("h2", { style: { margin: "0 0 3px", fontSize: 18, fontWeight: 700 } }, tab==="him" ? "Hero in Me (HIM)" : "GESD — Girls Empowerment & Safety"),
      React.createElement("p", { style: { margin: "0 0 10px", opacity: .6, fontSize: 12 } }, tab==="him" ? "Boys' Empowerment & SGBV Prevention · 6 Topics" : "Girls' Empowerment & SGBV Prevention · 6 Sessions"),
      React.createElement("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } },
        ...(tab==="him" ? ["👦 Boys","6 Topics","Peer Leadership","Care·Safety·Growth·Confidence"] : ["👧 Girls","6 Sessions","Safe Space Learning","SMEVB Framework"]).map(b =>
          React.createElement("span", { key: b, style: { background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.18)", borderRadius: 20, padding: "3px 9px", fontSize: 10.5, fontWeight: 700 } }, b)
        )
      )
    ),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(238px,1fr))", gap: 9 } },
      ...sessions.map((s, i) =>
        React.createElement("div", { key: i, onClick: () => setSel(s), style: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, overflow: "hidden", cursor: "pointer" } },
          React.createElement("div", { style: { height: 4, background: hbg } }),
          React.createElement("div", { style: { padding: 13 } },
            React.createElement("div", { style: { fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: .8, color: ac, marginBottom: 3 } }, s.num),
            React.createElement("div", { style: { fontSize: 13, fontWeight: 700, marginBottom: 5 } }, s.title),
            React.createElement("div", { style: { fontSize: 11, color: "#6b7280", lineHeight: 1.5, marginBottom: 9 } }, s.desc.substring(0,95)+"…"),
            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 7, borderTop: "1px solid #f3f4f6" } },
              React.createElement("span", { style: { fontSize: 10, color: "#9ca3af" } }, `⏱ ${s.dur}`),
              React.createElement("span", { style: { padding: "2px 8px", borderRadius: 5, fontSize: 10, fontWeight: 700, background: abg, color: ac } }, "View →")
            )
          )
        )
      )
    ),
    sel && React.createElement(Modal, { title: `${sel.num}: ${sel.title}`, onClose: () => setSel(null) },
      React.createElement("div", { style: { background: abg, color: ac, fontStyle: "italic", fontWeight: 700, fontSize: 13, padding: "8px 12px", borderRadius: 7, marginBottom: 11 } }, sel.desc),
      React.createElement("div", { style: { background: abg, color: ac, padding: "6px 11px", borderRadius: 7, fontSize: 12, fontWeight: 700, marginBottom: 11 } }, `⏱ Duration: ${sel.dur}`),
      sel.pledge && React.createElement("div", { style: { marginBottom: 11 } },
        React.createElement("div", { style: { fontSize: 10.5, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: .7, marginBottom: 5 } }, "🗣️ Shout-Out / Pledge"),
        React.createElement("div", { style: { background: "#f9fafb", borderLeft: `3px solid ${ac}`, borderRadius: "0 7px 7px 0", padding: "9px 12px", fontSize: 12, lineHeight: 1.9, color: "#374151", fontStyle: "italic" } },
          ...sel.pledge.split("/").map((l,i) => React.createElement("div", { key: i }, l.trim()))
        )
      ),
      React.createElement("div", null,
        React.createElement("div", { style: { fontSize: 10.5, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: .7, marginBottom: 5 } }, "Learning Objectives"),
        React.createElement("ul", { style: { paddingLeft: 16, margin: 0 } },
          ...sel.objectives.map((o,i) => React.createElement("li", { key: i, style: { fontSize: 12, color: "#374151", lineHeight: 1.8 } }, o))
        )
      )
    )
  );
}

/* ══════════════════════════════════════════════
   ANALYTICS
══════════════════════════════════════════════ */
function AnalyticsPage({ reports }) {
  const byStatus = { approved: 0, pending: 0, rejected: 0 };
  const byCurr   = { HIM: 0, GESD: 0, Combined: 0 };
  const byDist   = {};
  let boys = 0, girls = 0;
  reports.forEach(r => {
    byStatus[r.status] = (byStatus[r.status]||0) + 1;
    byCurr[r.curriculum] = (byCurr[r.curriculum]||0) + 1;
    byDist[r.district]   = (byDist[r.district]||0) + 1;
    boys  += r.boys;
    girls += r.girls;
  });

  const Bar = ({ label, value, max, color = OR }) =>
    React.createElement("div", { style: { marginBottom: 10 } },
      React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 } },
        React.createElement("span", { style: { fontWeight: 600 } }, label),
        React.createElement("span", { style: { color: OR, fontWeight: 700 } }, value)
      ),
      React.createElement(ProgBar, { pct: max ? Math.round(value/max*100) : 0, color })
    );

  return React.createElement("div", null,
    React.createElement(Kicker, { text: "Analytics" }),
    React.createElement("h1", { style: { margin: "0 0 13px", fontSize: 21, fontWeight: 700 } }, "Program Analytics"),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(135px,1fr))", gap: 9, marginBottom: 16 } },
      React.createElement(StatCard, { icon: "📋", label: "Total Reports", value: reports.length }),
      React.createElement(StatCard, { icon: "👦", label: "Boys Reached",  value: boys,  color: "#1e40af" }),
      React.createElement(StatCard, { icon: "👧", label: "Girls Reached", value: girls, color: "#a82563" }),
      React.createElement(StatCard, { icon: "🎓", label: "Total Students",value: boys+girls })
    ),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 12 } },
      React.createElement(Card, null,
        React.createElement(SH, { title: "Report Status" }),
        ...Object.entries(byStatus).map(([k,v]) => React.createElement(Bar, { key: k, label: k.charAt(0).toUpperCase()+k.slice(1), value: v, max: reports.length, color: k==="approved" ? "#15803d" : k==="rejected" ? "#dc2626" : OR }))
      ),
      React.createElement(Card, null,
        React.createElement(SH, { title: "By Curriculum" }),
        ...Object.entries(byCurr).map(([k,v]) => React.createElement(Bar, { key: k, label: k, value: v, max: reports.length }))
      ),
      React.createElement(Card, null,
        React.createElement(SH, { title: "By District" }),
        ...Object.entries(byDist).map(([k,v]) => React.createElement(Bar, { key: k, label: k, value: v, max: Math.max(...Object.values(byDist)) }))
      )
    ),
    React.createElement(Card, null,
      React.createElement(SH, { title: "Regional Summary" }),
      React.createElement("table", { className: "data-table" },
        React.createElement(TH, { cols: ["Region","Districts","TOTs","Schools","Clusters","Coverage"] }),
        React.createElement("tbody", null,
          ...[["Northern","6/6","249","83","28","70%"],["Central","6/9","384","128","44","61%"],["Southern","10/13","501","167","55","73%"]].map(([r,...v]) =>
            React.createElement("tr", { key: r, style: { borderBottom: "1px solid #f3f4f6" } },
              React.createElement("td", { style: { padding: "7px 9px", fontWeight: 700 } }, r),
              ...v.map((x,i) => React.createElement("td", { key: i, style: { padding: "7px 9px", color: "#374151" } }, x))
            )
          )
        )
      )
    )
  );
}

/* ══════════════════════════════════════════════
   REPORTS PAGE
══════════════════════════════════════════════ */
function ReportsPage({ user, reports, onUpdateStatus, showToast }) {
  const [filt,   setFilt]   = useSt("all");
  const [search, setSearch] = useSt("");
  const [sel,    setSel]    = useSt(null);

  const visible = reports.filter(r => {
    if (user.role === "district_coordinator" && r.district !== user.district) return false;
    if ((user.role === "data_entry" || user.role === "tot") && r.submitted_by !== user.name) return false;
    if (filt !== "all" && r.status !== filt) return false;
    const q = search.toLowerCase();
    if (q && !r.school.toLowerCase().includes(q) && !r.district.toLowerCase().includes(q)) return false;
    return true;
  });

  return React.createElement("div", null,
    React.createElement(Kicker, { text: "Reporting" }),
    React.createElement("h1", { style: { margin: "0 0 13px", fontSize: 21, fontWeight: 700 } }, user.role === "data_entry" ? "My Reports" : "All Session Reports"),
    React.createElement(Card, null,
      React.createElement(FilterBar, {
        options: ["all","pending","approved","rejected"].map(x => ({ v: x, l: `${x.charAt(0).toUpperCase()+x.slice(1)} (${reports.filter(r => x==="all" || r.status===x).length})` })),
        active: filt, onChange: setFilt, search, onSearch: setSearch, searchPlaceholder: "Search school or district…"
      }),
      React.createElement("div", { style: { overflowX: "auto" } },
        React.createElement("table", { className: "data-table" },
          React.createElement(TH, { cols: ["School","District","Curriculum","Session","Students","Status","Date","Actions"] }),
          React.createElement("tbody", null,
            ...visible.map(r =>
              React.createElement("tr", { key: r.id },
                React.createElement("td", { style: { padding: "7px 9px", fontWeight: 600 } }, r.school),
                React.createElement("td", { style: { padding: "7px 9px", color: "#6b7280" } }, r.district),
                React.createElement("td", { style: { padding: "7px 9px" } }, React.createElement(Badge, { text: r.curriculum })),
                React.createElement("td", { style: { padding: "7px 9px", color: "#6b7280", fontSize: 11, maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, r.session),
                React.createElement("td", { style: { padding: "7px 9px" } }, r.boys + r.girls),
                React.createElement("td", { style: { padding: "7px 9px" } }, React.createElement(Pill, { s: r.status })),
                React.createElement("td", { style: { padding: "7px 9px", color: "#9ca3af", fontSize: 11 } }, r.submitted_at),
                React.createElement("td", { style: { padding: "7px 9px" } },
                  React.createElement("div", { style: { display: "flex", gap: 4 } },
                    React.createElement(Btn, { size: "sm", variant: "ghost", onClick: () => setSel(r) }, "View"),
                    can(user.role, "approveReport") && r.status === "pending" && React.createElement(React.Fragment, null,
                      React.createElement(Btn, { size: "sm", variant: "success", onClick: () => { onUpdateStatus(r.id,"approved"); showToast("✅ Approved"); } }, "✓"),
                      React.createElement(Btn, { size: "sm", variant: "danger",  onClick: () => { onUpdateStatus(r.id,"rejected"); showToast("Report rejected"); } }, "✗")
                    )
                  )
                )
              )
            ),
            visible.length === 0 && React.createElement("tr", null,
              React.createElement("td", { colSpan: 8, style: { padding: 20, textAlign: "center", color: "#9ca3af" } }, "No reports found")
            )
          )
        )
      )
    ),
    sel && React.createElement(Modal, { title: `Report: ${sel.school}`, onClose: () => setSel(null) },
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 13 } },
        ...[["School",sel.school],["District",sel.district],["Zone",sel.zone],["Curriculum",sel.curriculum],["Boys",sel.boys],["Girls",sel.girls],["Total",sel.boys+sel.girls],["By",sel.submitted_by],["Date",sel.submitted_at]].map(([l,v]) =>
          React.createElement("div", { key: l },
            React.createElement("div", { style: { fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase" } }, l),
            React.createElement("div", { style: { fontSize: 13, fontWeight: 600, marginTop: 2 } }, v)
          )
        )
      ),
      sel.challenges && React.createElement("div", { style: { marginBottom: 9 } },
        React.createElement("div", { style: { fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", marginBottom: 3 } }, "Challenges"),
        React.createElement("div", { style: { fontSize: 12.5, background: "#fef9c3", padding: "7px 10px", borderRadius: 6 } }, sel.challenges)
      ),
      sel.success && React.createElement("div", { style: { marginBottom: 13 } },
        React.createElement("div", { style: { fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", marginBottom: 3 } }, "Success Stories"),
        React.createElement("div", { style: { fontSize: 12.5, background: "#d1fae5", padding: "7px 10px", borderRadius: 6 } }, sel.success)
      ),
      React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
        React.createElement(Pill, { s: sel.status }),
        can(user.role, "approveReport") && sel.status === "pending" && React.createElement("div", { style: { display: "flex", gap: 7 } },
          React.createElement(Btn, { variant: "success", onClick: () => { onUpdateStatus(sel.id,"approved"); setSel(null); showToast("✅ Approved"); } }, "✅ Approve"),
          React.createElement(Btn, { variant: "danger",  onClick: () => { onUpdateStatus(sel.id,"rejected"); setSel(null); showToast("Rejected"); } }, "Reject")
        )
      )
    )
  );
}

/* ══════════════════════════════════════════════
   USER MANAGEMENT
══════════════════════════════════════════════ */
function UsersPage({ user: cu, showToast }) {
  const [users, setUsers]   = useSt(USERS_INIT.map(u => ({...u})));
  const [showAdd, setShowAdd] = useSt(false);
  const [filt,   setFilt]   = useSt("all");
  const [search, setSearch] = useSt("");
  const [nf, setNf] = useSt({ first: "", last: "", email: "", role: "data_entry", district: "" });
  const sn = k => e => setNf(p => ({...p, [k]: e.target.value}));

  if (!can(cu.role, "manageUsers")) return React.createElement("div", { style: { padding: 48, textAlign: "center", color: "#9ca3af" } }, "🔒 Access denied. National Admin only.");

  const visible = users.filter(u => {
    if (filt !== "all" && u.role !== filt) return false;
    const q = search.toLowerCase();
    if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) return false;
    return true;
  });

  const addUser = () => {
    if (!nf.first || !nf.last || !nf.email) { showToast("⚠️ Fill in name and email"); return; }
    setUsers(p => [{ id: Date.now().toString(), email: nf.email, password: "temp123", role: nf.role, name: `${nf.first} ${nf.last}`, district: nf.district||null, avatar: (nf.first[0]+nf.last[0]).toUpperCase(), status: "pending" }, ...p]);
    setShowAdd(false);
    setNf({ first:"", last:"", email:"", role:"data_entry", district:"" });
    showToast(`✅ ${nf.first} ${nf.last} added — pending activation`);
  };

  const cols = ["#ea6c0a","#2563a8","#15803d","#7c3aed","#dc2626","#0891b2"];

  return React.createElement("div", null,
    React.createElement("div", { style: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16 } },
      React.createElement("div", null,
        React.createElement(Kicker, { text: "Admin" }),
        React.createElement("h1", { style: { margin: 0, fontSize: 21, fontWeight: 700 } }, "User Management")
      ),
      React.createElement(Btn, { onClick: () => setShowAdd(true) }, "➕ Add User")
    ),
    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 9, marginBottom: 14 } },
      React.createElement(StatCard, { icon: "👥", label: "Total Users", value: users.length }),
      React.createElement(StatCard, { icon: "✅", label: "Active",      value: users.filter(u=>u.status==="active").length, color: "#15803d" }),
      React.createElement(StatCard, { icon: "⏳", label: "Pending",     value: users.filter(u=>u.status==="pending").length, color: "#f59e0b" }),
      React.createElement(StatCard, { icon: "📍", label: "Districts",   value: [...new Set(users.filter(u=>u.district).map(u=>u.district))].length })
    ),
    React.createElement(Card, null,
      React.createElement(FilterBar, {
        options: ["all","admin","tot","data_entry","district_coordinator","viewer"].map(x => ({ v: x, l: x==="all" ? "All" : `${ROLE_CFG[x]?.label||x} (${(x==="all"?users:users.filter(u=>u.role===x)).length})` })),
        active: filt, onChange: setFilt, search, onSearch: setSearch, searchPlaceholder: "Search users…"
      }),
      React.createElement("div", { style: { overflowX: "auto" } },
        React.createElement("table", { className: "data-table" },
          React.createElement(TH, { cols: ["User","Role","District","Status","Actions"] }),
          React.createElement("tbody", null,
            ...visible.map((u,i) => {
              const rc = ROLE_CFG[u.role];
              return React.createElement("tr", { key: u.id },
                React.createElement("td", { style: { padding: "8px 9px" } },
                  React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } },
                    React.createElement("div", { style: { width: 28, height: 28, borderRadius: "50%", background: cols[i%cols.length], color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 } }, u.avatar),
                    React.createElement("div", null,
                      React.createElement("div", { style: { fontWeight: 700, fontSize: 12 } }, u.name),
                      React.createElement("div", { style: { fontSize: 10.5, color: "#9ca3af" } }, u.email)
                    )
                  )
                ),
                React.createElement("td", { style: { padding: "8px 9px" } }, React.createElement(Badge, { text: rc?.label||u.role, color: rc?.color||"#6b7280", bg: rc?.bg||"#f3f4f6" })),
                React.createElement("td", { style: { padding: "8px 9px", fontSize: 12, color: "#6b7280" } }, u.district||"—"),
                React.createElement("td", { style: { padding: "8px 9px" } },
                  React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12 } },
                    React.createElement("span", { style: { width: 7, height: 7, borderRadius: "50%", background: u.status==="active" ? "#22c55e" : u.status==="pending" ? "#f59e0b" : "#d1d5db", display: "inline-block" } }),
                    u.status.charAt(0).toUpperCase()+u.status.slice(1)
                  )
                ),
                React.createElement("td", { style: { padding: "8px 9px" } },
                  React.createElement("div", { style: { display: "flex", gap: 4 } },
                    u.status==="pending" && React.createElement(Btn, { size:"sm", variant:"success", onClick: () => { setUsers(p=>p.map(x=>x.id===u.id?{...x,status:"active"}:x)); showToast("User activated!"); } }, "Activate"),
                    u.status==="active" && u.id!==cu.id && React.createElement(Btn, { size:"sm", variant:"danger", onClick: () => { setUsers(p=>p.map(x=>x.id===u.id?{...x,status:"inactive"}:x)); showToast("User deactivated."); } }, "Deactivate"),
                    React.createElement(Btn, { size:"sm", variant:"ghost", onClick: () => showToast(`Editing ${u.name}…`) }, "Edit")
                  )
                )
              );
            }),
            visible.length===0 && React.createElement("tr", null,
              React.createElement("td", { colSpan:5, style:{ padding:20, textAlign:"center", color:"#9ca3af" } }, "No users found")
            )
          )
        )
      )
    ),
    showAdd && React.createElement(Modal, { title: "Add New User", onClose: () => setShowAdd(false) },
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 } },
        React.createElement(FInput, { label: "First Name *", placeholder: "Grace",     value: nf.first, onChange: sn("first") }),
        React.createElement(FInput, { label: "Last Name *",  placeholder: "Kamwendo",  value: nf.last,  onChange: sn("last") })
      ),
      React.createElement(FInput,  { label: "Email Address *", type: "email", placeholder: "grace@ujamaa.mw", value: nf.email, onChange: sn("email") }),
      React.createElement(FSelect, { label: "Role *", value: nf.role, onChange: sn("role") },
        React.createElement("option", { value: "tot" }, "Trainer of Trainers"),
        React.createElement("option", { value: "data_entry" }, "Data Entry Officer"),
        React.createElement("option", { value: "district_coordinator" }, "District Coordinator"),
        React.createElement("option", { value: "viewer" }, "Viewer"),
        React.createElement("option", { value: "admin" }, "National Admin")
      ),
      React.createElement(FSelect, { label: "District", value: nf.district, onChange: sn("district") },
        React.createElement("option", { value: "" }, "None (National)"),
        ...DISTRICT_LIST.map(d => React.createElement("option", { key: d }, d))
      ),
      React.createElement("div", { style: { display: "flex", gap: 8 } },
        React.createElement(Btn, { onClick: addUser }, "Add User"),
        React.createElement(Btn, { variant: "secondary", onClick: () => setShowAdd(false) }, "Cancel")
      )
    )
  );
}

/* ══════════════════════════════════════════════
   IMPACT PAGE
══════════════════════════════════════════════ */
function ImpactPage({ reports, showToast, user }) {
  const [expanded, setExpanded] = useSt(null);
  const [showForm, setShowForm] = useSt(false);
  const [storyForm, setStoryForm] = useSt({ name: "", district: "", role: "", story: "" });
  const [submitted, setSubmitted] = useSt(false);

  const STORIES = [
    { id:1, emoji:"👧", color:"#fdf2f8", border:"#f0a0cc", accent:"#a82563", title:"Breaking the Silence in Mzimba", quote:"I learned that my voice is my power.", who:"Chifundo, 14 — Student", district:"Mzimba District", date:"April 2026", curriculum:"GESD", full:"Chifundo had been silent about abuse for over a year. After completing the GESD program's Session 3 on Awareness and learning to trust her inner voice, she finally reported to a trusted teacher. The school cluster intervened swiftly through the referral pathway, connecting her to VSU support and counselling. She is now back in class, thriving, and has become a peer mentor for younger girls in her cluster." },
    { id:2, emoji:"👦", color:"#eff6ff", border:"#93c5fd", accent:"#1e40af", title:"A Hero Emerges in Lilongwe", quote:"Being a hero means helping someone in need.", who:"John, 13 — Student", district:"Lilongwe Central Cluster", date:"March 2026", curriculum:"HIM", full:"John witnessed a younger student being harassed on the school grounds. Using the 'Step-Up Strategies' from HIM Topic 4 — the Direct, Distract, Delegate method — he calmly distracted the aggressor and walked the victim safely to a teacher. His cluster lead nominated him as a 'Hero in Me' champion for the term." },
    { id:3, emoji:"👩‍🏫", color:"#f0fdf4", border:"#86efac", accent:"#15803d", title:"Teacher Training Transforms a School", quote:"Our school now has a referral pathway that actually works.", who:"Mr. Mkandawire — Head Teacher, Kawale Primary", district:"Lilongwe District", date:"February 2026", curriculum:"ETT", full:"After 12 teachers completed the 6-day ETT program, Kawale Primary formed a Child Protection Committee and established a formal referral pathway with local police, VSU, and social welfare. Within three months, reporting of SGBV incidents increased by 70%." },
    { id:4, emoji:"🌟", color:"#fff7ed", border:"#fdba74", accent:"#c25808", title:"Girls Lead the Way in Blantyre", quote:"We are not victims — we are leaders.", who:"Grace, 15 — GESD Graduate & Peer Mentor", district:"Blantyre South Cluster", date:"January 2026", curriculum:"GESD", full:"After completing all six GESD sessions, Grace started a weekly girls' safety club at her school with support from her TOT. Within two months, 35 girls were meeting regularly to discuss personal boundaries, self-defence techniques and how to safely report concerns." },
    { id:5, emoji:"🤝", color:"#f5f3ff", border:"#c4b5fd", accent:"#7c3aed", title:"Boys & Girls Build a Safety Charter Together", quote:"We signed it together — it belongs to all of us.", who:"Combined Class — Karonga Primary", district:"Karonga Lakeshore Cluster", date:"March 2026", curriculum:"Combined", full:"The combined Session 6 brought boys from the HIM program and girls from GESD together for the first time. After sharing what they had learned, students co-wrote a School Safety Charter committing to respect, non-violence, and mutual support." },
    { id:6, emoji:"📣", color:"#fef2f2", border:"#fca5a5", accent:"#991b1b", title:"Community Father Changes His Stance", quote:"I used to think this was not men's business. Now I know it is.", who:"Samuel Phiri — Community Father & Parent", district:"Dedza Highland Cluster", date:"February 2026", curriculum:"Community Engagement", full:"When the ETT cluster in Dedza held a community parent session, Samuel attended reluctantly. By the end, he had signed up to be a community champion. He now attends cluster meetings and speaks openly with other fathers about supporting their daughters' education and safety." },
  ];

  const MILESTONES = [
    { year:"2019", event:"ETT program launched in Lilongwe with first cohort of 45 TOTs" },
    { year:"2020", event:"Expanded to Southern Region — Blantyre and Zomba districts" },
    { year:"2021", event:"1,000th student reached across 3 regions" },
    { year:"2022", event:"First national training conference — 200 TOTs from 10 districts" },
    { year:"2023", event:"Digital curriculum and cluster reporting system introduced" },
    { year:"2024", event:"500+ TOTs trained; 19 districts active; government partnership signed" },
    { year:"2025", event:"7,620+ students reached; 127 clusters operational nationwide" },
    { year:"2026", event:"Targeting 28 districts and 15,000 students by year end" },
  ];

  const submitStory = () => {
    if (!storyForm.name || !storyForm.story) { showToast("Please fill in your name and story"); return; }
    setSubmitted(true);
    showToast("✅ Thank you — your story has been received safely.");
  };

  return React.createElement("div", { style: { maxWidth: 1100, margin: "0 auto" } },
    /* Hero */
    React.createElement("div", { style: { background:"linear-gradient(135deg,#1c1008 0%,#3B2621 100%)", borderRadius:20, padding:"36px 28px", color:"#fff", marginBottom:24, position:"relative", overflow:"hidden" } },
      React.createElement("div", { style: { position:"absolute", top:-40, right:-40, width:200, height:200, borderRadius:"50%", background:"rgba(234,108,10,.15)" } }),
      React.createElement("div", { style: { position:"relative" } },
        React.createElement("div", { style: { fontSize:11, fontWeight:800, letterSpacing:1.4, textTransform:"uppercase", color:OR, marginBottom:8 } }, "Real Stories · Real Change"),
        React.createElement("h1", { style: { margin:"0 0 10px", fontSize:"clamp(1.6rem,4vw,2.4rem)", fontWeight:800, lineHeight:1.1 } }, "Impact Stories"),
        React.createElement("p", { style: { margin:"0 0 22px", fontSize:13.5, opacity:.75, maxWidth:500, lineHeight:1.6 } }, "Every number in our data represents a real young person. These are their stories — and the stories of the teachers and communities who stood beside them."),
        React.createElement("div", { style: { display:"flex", gap:10, flexWrap:"wrap" } },
          ...[["51,600+","Learners Reached"],["500+","TOTs Trained"],["127","School Clusters"],["22","Active Districts"]].map(([v,l]) =>
            React.createElement("div", { key:l, style:{ background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.15)", borderRadius:10, padding:"10px 16px", textAlign:"center", minWidth:90 } },
              React.createElement("div", { style:{ fontSize:20, fontWeight:800, color:OR } }, v),
              React.createElement("div", { style:{ fontSize:9.5, opacity:.6, marginTop:2, textTransform:"uppercase", letterSpacing:.8 } }, l)
            )
          )
        )
      )
    ),

    /* Story cards */
    React.createElement("div", { style: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14, flexWrap:"wrap", gap:8 } },
      React.createElement("div", null,
        React.createElement("div", { style:{ fontSize:10, fontWeight:800, letterSpacing:1.3, textTransform:"uppercase", color:OR, marginBottom:3 } }, "Voices from the Field"),
        React.createElement("h2", { style:{ margin:0, fontSize:18, fontWeight:700, color:"#111" } }, "Stories of Change")
      ),
      React.createElement("button", { onClick: () => setShowForm(true), style:{ background:OR, color:"#fff", border:"none", borderRadius:9, padding:"9px 16px", fontSize:12, fontWeight:700, cursor:"pointer" } }, "📢 Share Your Story")
    ),

    React.createElement("div", { style:{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:14, marginBottom:24 } },
      ...STORIES.map(s =>
        React.createElement("div", { key:s.id, style:{ background:s.color, border:`1px solid ${s.border}`, borderRadius:16, overflow:"hidden" } },
          React.createElement("div", { style:{ padding:"18px 16px 14px" } },
            React.createElement("div", { style:{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:10 } },
              React.createElement("div", { style:{ width:44, height:44, borderRadius:12, background:"rgba(255,255,255,.7)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 } }, s.emoji),
              React.createElement("span", { style:{ padding:"3px 9px", borderRadius:20, fontSize:9.5, fontWeight:700, background:"rgba(255,255,255,.7)", color:s.accent } }, s.curriculum)
            ),
            React.createElement("h3", { style:{ margin:"0 0 8px", fontSize:13.5, fontWeight:700, color:"#111", lineHeight:1.3 } }, s.title),
            React.createElement("div", { style:{ borderLeft:`3px solid ${s.accent}`, paddingLeft:10, marginBottom:10 } },
              React.createElement("p", { style:{ margin:0, fontStyle:"italic", fontSize:12.5, color:"#374151", lineHeight:1.5 } }, `"${s.quote}"`)
            ),
            React.createElement("div", { style:{ fontSize:11, color:"#6b7280", marginBottom:10 } }, `— ${s.who}`),
            expanded === s.id
              ? React.createElement("div", null,
                  React.createElement("p", { style:{ margin:"0 0 10px", fontSize:12, color:"#374151", lineHeight:1.7 } }, s.full),
                  React.createElement("div", { style:{ display:"flex", justifyContent:"space-between", alignItems:"center" } },
                    React.createElement("span", { style:{ fontSize:10, color:"#9ca3af" } }, `📍 ${s.district} · 📅 ${s.date}`),
                    React.createElement("button", { onClick: () => setExpanded(null), style:{ background:"none", border:`1px solid ${s.border}`, borderRadius:6, padding:"3px 9px", fontSize:10.5, fontWeight:700, color:s.accent, cursor:"pointer" } }, "Close ▲")
                  )
                )
              : React.createElement("div", { style:{ display:"flex", justifyContent:"space-between", alignItems:"center" } },
                  React.createElement("span", { style:{ fontSize:10, color:"#9ca3af" } }, `📅 ${s.date}`),
                  React.createElement("button", { onClick: () => setExpanded(s.id), style:{ background:s.accent, border:"none", borderRadius:6, padding:"4px 11px", fontSize:10.5, fontWeight:700, color:"#fff", cursor:"pointer" } }, "Read story ▼")
                )
          )
        )
      )
    ),

    /* Milestones */
    React.createElement(Card, { style:{ marginBottom:14 } },
      React.createElement(SH, { title:"Program Milestones" }),
      React.createElement("div", { style:{ position:"relative", paddingLeft:24 } },
        React.createElement("div", { style:{ position:"absolute", left:8, top:0, bottom:0, width:2, background:"#f0d7c1", borderRadius:2 } }),
        ...MILESTONES.map((m,i) =>
          React.createElement("div", { key:i, style:{ position:"relative", marginBottom:14, display:"flex", gap:14, alignItems:"flex-start" } },
            React.createElement("div", { style:{ position:"absolute", left:-20, top:3, width:12, height:12, borderRadius:"50%", background: i===MILESTONES.length-1 ? OR : "#fff", border:`2px solid ${OR}`, flexShrink:0 } }),
            React.createElement("div", { style:{ background: i===MILESTONES.length-1 ? OR_PALE : "#fafaf9", border:`1px solid ${i===MILESTONES.length-1 ? OR_PALE : "#e5e7eb"}`, borderRadius:8, padding:"8px 12px", flex:1 } },
              React.createElement("span", { style:{ fontSize:10, fontWeight:800, color:OR, marginRight:8 } }, m.year),
              React.createElement("span", { style:{ fontSize:12, color:"#374151" } }, m.event),
              i===MILESTONES.length-1 && React.createElement("span", { style:{ marginLeft:8, fontSize:9.5, fontWeight:700, background:OR, color:"#fff", padding:"1px 6px", borderRadius:10 } }, "Current")
            )
          )
        )
      )
    ),

    /* Share story modal */
    showForm && React.createElement(Modal, { title:"Share Your Story", onClose: () => { setShowForm(false); setSubmitted(false); setStoryForm({name:"",district:"",role:"",story:""}); } },
      submitted
        ? React.createElement("div", { style:{ textAlign:"center", padding:"24px 0" } },
            React.createElement("div", { style:{ fontSize:48, marginBottom:12 } }, "🙏"),
            React.createElement("h3", { style:{ margin:"0 0 8px", fontWeight:700 } }, "Thank You!"),
            React.createElement("p", { style:{ color:"#6b7280", fontSize:13, lineHeight:1.6 } }, "Your story has been received. Our team will review it and may reach out before publishing. Your privacy is fully protected."),
            React.createElement(Btn, { style:{ marginTop:12 }, onClick: () => { setShowForm(false); setSubmitted(false); setStoryForm({name:"",district:"",role:"",story:""}); } }, "Close")
          )
        : React.createElement("div", null,
            React.createElement("p", { style:{ margin:"0 0 14px", color:"#6b7280", fontSize:12.5 } }, "Share how the ETT program has made a difference. You can use a first name only or remain anonymous."),
            React.createElement(FInput,  { label:"Your Name (or 'Anonymous')", placeholder:"e.g. Grace or Anonymous", value:storyForm.name, onChange:e=>setStoryForm(p=>({...p,name:e.target.value})) }),
            React.createElement(FSelect, { label:"District", value:storyForm.district, onChange:e=>setStoryForm(p=>({...p,district:e.target.value})) },
              React.createElement("option", {value:""}, "Select district (optional)"),
              ...DISTRICT_LIST.map(d=>React.createElement("option",{key:d},d))
            ),
            React.createElement(FSelect, { label:"I am a...", value:storyForm.role, onChange:e=>setStoryForm(p=>({...p,role:e.target.value})) },
              ...["Prefer not to say","Student","Teacher / TOT","Parent / Guardian","Community member","School head"].map(x=>React.createElement("option",{key:x,value:x},x))
            ),
            React.createElement(FArea, { label:"Your Story *", placeholder:"Tell us what changed for you, your school, or your community.", value:storyForm.story, onChange:e=>setStoryForm(p=>({...p,story:e.target.value})) }),
            React.createElement("div", { style:{ background:"#f0fdf4", border:"1px solid #86efac", borderRadius:8, padding:"9px 12px", fontSize:11.5, color:"#15803d", marginBottom:12 } }, "🔒 Your submission is private and secure. We will never publish your story without your permission."),
            React.createElement("div", { style:{ display:"flex", gap:8 } },
              React.createElement(Btn, { onClick:submitStory }, "Submit Story"),
              React.createElement(Btn, { variant:"secondary", onClick:()=>setShowForm(false) }, "Cancel")
            )
          )
    )
  );
}

/* ══════════════════════════════════════════════
   ABOUT
══════════════════════════════════════════════ */
function AboutPage() {
  return React.createElement("div", null,
    React.createElement("div", { style:{ background:"#fff", border:`1px solid ${OR_PALE}`, borderRadius:12, padding:"28px 26px", color:"#111827", marginBottom:14, boxShadow:"0 8px 24px rgba(234,108,10,.08)" } },
      React.createElement("h2", { style:{ margin:"0 0 5px", fontSize:20, fontWeight:700 } }, "Fighting SGBV Through Education"),
      React.createElement("p", { style:{ margin:0, color:"#6b7280", fontSize:13, lineHeight:1.6, maxWidth:460 } }, "Ujamaa Pamodzi Africa works across Malawi to end SGBV through community-led education, teacher empowerment, and collaborative school networks.")
    ),
    React.createElement("div", { style:{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:9 } },
      ...[
        ["📍","Our Mission","Eliminate SGBV in Malawi by empowering teachers and students with knowledge and community support."],
        ["🌍","Our Reach","19 active districts, 127 clusters, 7,620+ students across all three regions."],
        ["👩‍🏫","Our Approach","Peer-led ETT training empowering teachers to become agents of change."],
        ["⚖️","Legal Framework","Aligned with Malawi's Gender Equality Act and Child Care, Protection and Justice Act."],
        ["🤝","Partnerships","Ministry of Education, district offices, teacher training colleges and community leaders."],
        ["📞","Contact Us","Lilongwe, Malawi · info@ujamaa.mw\nChild Helpline: 116 · VSU: 997"],
      ].map(([i,t,d]) =>
        React.createElement(Card, { key:t },
          React.createElement("div", { style:{ fontSize:20, marginBottom:7 } }, i),
          React.createElement("h4", { style:{ margin:"0 0 4px", fontSize:12.5, fontWeight:700 } }, t),
          React.createElement("p", { style:{ margin:0, fontSize:11.5, color:"#6b7280", lineHeight:1.6, whiteSpace:"pre-line" } }, d)
        )
      )
    )
  );
}
