"use client";

import { useMemo, useState } from "react";

type Role = "Student" | "Faculty" | "Admin";

const studentNav = [
  { group: "OVERVIEW", items: ["Dashboard", "My profile", "Notices"] },
  { group: "ACADEMICS", items: ["Course registration", "Class routine", "Exam schedule", "Results"] },
  { group: "CAMPUS", items: ["Applications", "Teaching evaluation"] },
  { group: "FINANCE", items: ["Fee overview", "Payment history"] },
];
const facultyNav = [
  { group: "OVERVIEW", items: ["Dashboard", "My profile", "Notices"] },
  { group: "TEACHING", items: ["My courses", "Attendance", "Gradebook", "Class schedule"] },
  { group: "CAMPUS", items: ["Teaching evaluation", "Applications"] },
];
const adminNav = [
  { group: "OVERVIEW", items: ["Dashboard", "Notices", "Insights"] },
  { group: "PEOPLE & ACADEMICS", items: ["Students", "Faculty", "Programs", "Course catalog"] },
  { group: "OPERATIONS", items: ["Examinations", "Finance", "Applications"] },
];

const icon: Record<string, string> = {
  Dashboard: "⌂", "My profile": "◉", Notices: "◌", "Course registration": "▤", "Class routine": "▦", "Exam schedule": "◷", Results: "⌁", Applications: "◇", "Teaching evaluation": "✳", "Fee overview": "৳", "Payment history": "↗", "My courses": "▣", Attendance: "◉", Gradebook: "▤", "Class schedule": "▦", Insights: "⌁", Students: "◉", Faculty: "✳", Programs: "⌘", "Course catalog": "▤", Examinations: "◷", Finance: "৳",
};

const roles: { name: Role; initials: string; title: string; subtitle: string }[] = [
  { name: "Student", initials: "AS", title: "Ariya Sen", subtitle: "CSE · Year 3 · ID 24-1048" },
  { name: "Faculty", initials: "RM", title: "Rafiq Mahmud", subtitle: "Senior Lecturer · CSE" },
  { name: "Admin", initials: "NK", title: "Nadia Karim", subtitle: "Academic Operations" },
];

const courses = [
  { code: "CSE 3201", title: "Software Engineering", teacher: "Dr. Samira Rahman", room: "West · 204", time: "09:00 – 10:30", day: "TUE", color: "blue" },
  { code: "CSE 3204", title: "Database Systems", teacher: "Md. Faisal Kabir", room: "West · 412", time: "11:00 – 12:30", day: "TUE", color: "violet" },
  { code: "CSE 3206", title: "Computer Networks", teacher: "Dr. Tanvir Ahmed", room: "North · 308", time: "13:30 – 15:00", day: "WED", color: "mint" },
];
const events = [
  { day: "18", month: "DEC", title: "CSE 3201 · Software Engineering", type: "Final examination", room: "West Building · Room 204", tone: "blue" },
  { day: "20", month: "DEC", title: "CSE 3204 · Database Systems", type: "Final examination", room: "West Building · Room 412", tone: "violet" },
  { day: "22", month: "DEC", title: "CSE 3206 · Computer Networks", type: "Final examination", room: "North Building · Room 308", tone: "mint" },
];

function Sparkline({ color = "#5b75e8" }: { color?: string }) {
  return <svg className="sparkline" viewBox="0 0 250 72" preserveAspectRatio="none" aria-hidden="true"><path d="M0 59 C18 55 22 62 38 48 S65 51 77 39 S103 43 116 28 S139 39 154 30 S178 35 194 17 S224 23 250 5" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"/><path d="M0 59 C18 55 22 62 38 48 S65 51 77 39 S103 43 116 28 S139 39 154 30 S178 35 194 17 S224 23 250 5 L250 72 L0 72Z" fill={color} opacity=".08"/></svg>;
}

function BarChart() {
  const bars = [38, 52, 44, 69, 55, 77, 64, 90, 71, 83, 61, 97, 76, 87, 68, 93, 73, 84, 62, 92, 70, 82, 67, 96];
  return <div className="bar-chart" aria-label="Weekly academic activity chart">{bars.map((h, i) => <span key={i} style={{ height: `${h}%`, opacity: i > 19 ? .4 : 1 }} />)}</div>;
}

export default function Home() {
  const [role, setRole] = useState<Role>("Student");
  const [active, setActive] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const person = roles.find((r) => r.name === role)!;
  const nav = role === "Student" ? studentNav : role === "Faculty" ? facultyNav : adminNav;
  const allItems = nav.flatMap((g) => g.items);
  const searchResults = useMemo(() => allItems.filter((item) => item.toLowerCase().includes(search.toLowerCase())), [allItems, search]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2600); };
  const switchRole = (next: Role) => { setRole(next); setActive("Dashboard"); setMenuOpen(false); setMobileNav(false); };

  return <main className="app-shell">
    <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); setActive("Dashboard"); }}>
        <span className="brand-mark"><span>S</span><i>U</i></span>
        <span className="brand-copy"><strong>sonargaon</strong><small>UNIVERSITY</small></span>
        <button className="close-mobile" onClick={() => setMobileNav(false)} aria-label="Close navigation">×</button>
      </a>
      <div className="workspace-label">CAMPUS PORTAL <span className="live-dot" /></div>
      <nav className="side-nav" aria-label={`${role} navigation`}>
        {nav.map((group) => <div className="nav-group" key={group.group}>
          <p>{group.group}</p>
          {group.items.map((item) => <button key={item} className={`nav-item ${active === item ? "active" : ""}`} onClick={() => { setActive(item); setMobileNav(false); }}><span className="nav-icon">{icon[item] || "·"}</span><span>{item}</span>{item === "Notices" && <span className="nav-count">2</span>}</button>)}
        </div>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-orb">✦</div><strong>Need a hand?</strong><p>Our campus support team is here for you.</p><button onClick={() => notify("Support center opened in this demo")}>Visit support <span>↗</span></button></div>
        <button className="sidebar-profile" onClick={() => setMenuOpen(!menuOpen)}><span className="avatar avatar-small">{person.initials}</span><span className="profile-copy"><strong>{person.title}</strong><small>{role} account</small></span><span className="more">···</span></button>
      </div>
    </aside>

    <section className="main-area">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-label="Open navigation">☰</button>
        <div className="breadcrumb"><span>Campus</span><b>/</b><strong>{active}</strong></div>
        <div className="top-actions">
          <label className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search anything..." aria-label="Search portal" /><kbd>⌘ K</kbd>
            {search && <div className="search-results">{searchResults.length ? searchResults.map((result) => <button key={result} onClick={() => { setActive(result); setSearch(""); }}><span>{icon[result]}</span>{result}<small>↵</small></button>) : <p>No matching pages</p>}</div>}
          </label>
          <button className="icon-button help-top" title="Help" onClick={() => notify("Help center is ready to explore")}>?</button>
          <button className="icon-button notification-button" title="Notifications" onClick={() => notify("You’re all caught up")}>♧<i /></button>
          <div className="role-wrap"><button className="role-switch" onClick={() => setMenuOpen(!menuOpen)}><span className="avatar avatar-top">{person.initials}</span><span className="role-name">{person.title}<small>{role} view</small></span><span className="chevron">⌄</span></button>
            {menuOpen && <div className="role-menu"><small>SWITCH DEMO ROLE</small>{roles.map((r) => <button key={r.name} onClick={() => switchRole(r.name)} className={role === r.name ? "selected" : ""}><span className="avatar avatar-menu">{r.initials}</span><span><strong>{r.name}</strong><small>{r.subtitle}</small></span>{role === r.name && <b>✓</b>}</button>)}<p>Sample data only · no account required</p></div>}
          </div>
        </div>
      </header>
      {menuOpen && <button className="dismiss-layer" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      {active === "Dashboard" ? <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-mark">✦</span> TUESDAY, 15 DECEMBER 2026 <span className="weather">☀ 27° · Dhaka</span></div><h1>Good morning, {person.title.split(" ")[0]} <span className="wave">✦</span></h1><p className="welcome-sub">Here’s what’s happening across your campus today.</p></div><button className="primary-button" onClick={() => notify(role === "Student" ? "Registration window is open in this demo" : role === "Faculty" ? "Attendance workspace opened" : "Academic overview opened")}><span>＋</span> {role === "Student" ? "Register for courses" : role === "Faculty" ? "Take attendance" : "View insights"}</button></div>

        <div className="announcement"><div className="announce-icon">◉</div><div className="announce-copy"><strong>Fall 2026 final examination schedule is ready</strong><span>Check your exam dates, assigned rooms and important instructions before exam week.</span></div><button onClick={() => setActive(role === "Faculty" ? "Class schedule" : "Exam schedule")}>View schedule <span>→</span></button><button className="announce-close" aria-label="Dismiss announcement" onClick={(e) => e.currentTarget.parentElement?.remove()}>×</button></div>

        <div className="section-heading"><div><h2>Your semester at a glance</h2><p>A clear view of your academic progress.</p></div><button className="period-select" onClick={() => notify("Showing Fall 2026 semester")}>Fall 2026 <span>⌄</span></button></div>
        <div className="stats-grid">
          <article className="stat-card"><div className="stat-top"><span>Credit progress</span><span className="stat-icon purple">◈</span></div><div className="stat-value">104.5 <small>/ 162</small></div><div className="progress-track"><span style={{ width: "65%" }} /></div><div className="stat-foot"><span>Credits earned</span><b>65% complete</b></div></article>
          <article className="stat-card"><div className="stat-top"><span>Attendance</span><span className="stat-icon green">◉</span></div><div className="stat-value">92.4<small>%</small></div><div className="stat-foot trend-foot"><span><b className="positive">↗ 2.8%</b> this month</span><span className="mini-bars">▂▃▂▅▃▆▄▇</span></div><Sparkline color="#27a77b"/></article>
          <article className="stat-card"><div className="stat-top"><span>Current GPA</span><span className="stat-icon amber">✧</span></div><div className="stat-value">3.72 <small>/ 4.00</small></div><div className="stat-foot trend-foot"><span><b className="positive">↗ 0.12</b> from last term</span><span className="grade-pill">Dean’s list</span></div><Sparkline color="#d99a35"/></article>
          <article className="stat-card"><div className="stat-top"><span>Fee status</span><span className="stat-icon blue">৳</span></div><div className="stat-value">Clear <small>✓</small></div><div className="stat-foot"><span>Next installment</span><b>15 Jan 2027</b></div><div className="stat-foot subtle-foot">No outstanding balance</div></article>
        </div>

        <div className="dashboard-grid">
          <section className="panel activity-panel"><div className="panel-head"><div><h3>Academic activity</h3><p>Your weekly learning rhythm</p></div><button className="more-button" onClick={() => notify("Activity details opened")}>···</button></div><div className="chart-summary"><strong>24.8 <small>hrs</small></strong><span><b>↗ 12.6%</b> vs last week</span></div><BarChart/><div className="chart-days">{["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d, i) => <span key={d} className={i === 1 ? "today" : ""}>{d}</span>)}</div></section>
          <section className="panel notice-panel"><div className="panel-head"><div><h3>Campus notices</h3><p>Updates that matter to you</p></div><button className="text-link" onClick={() => setActive("Notices")}>View all <span>→</span></button></div>
            <button className="notice-row" onClick={() => notify("Notice details opened")}><span className="notice-type notice-urgent">EXAM</span><span className="notice-text"><strong>Final exam seat plan published</strong><small>Examination Controller · 2 hours ago</small></span><span className="notice-arrow">↗</span></button>
            <button className="notice-row" onClick={() => notify("Notice details opened")}><span className="notice-type notice-academic">ACADEMIC</span><span className="notice-text"><strong>Course evaluation closes Friday</strong><small>Academic Affairs · Yesterday</small></span><span className="notice-arrow">↗</span></button>
            <button className="notice-row" onClick={() => notify("Notice details opened")}><span className="notice-type notice-campus">CAMPUS</span><span className="notice-text"><strong>Winter research showcase · Dec 23</strong><small>Student Affairs · 2 days ago</small></span><span className="notice-arrow">↗</span></button>
          </section>
        </div>

        <div className="lower-grid"><section className="panel classes-panel"><div className="panel-head"><div><h3>{role === "Faculty" ? "Your teaching schedule" : "Next on your schedule"}</h3><p>Tuesday, 15 December</p></div><button className="text-link" onClick={() => setActive(role === "Faculty" ? "Class schedule" : "Class routine")}>Full routine <span>→</span></button></div>
            {courses.slice(0, role === "Admin" ? 2 : 3).map((course) => <div className="class-row" key={course.code}><div className={`class-day ${course.color}`}><span>{course.day}</span><b>15</b></div><div className="class-detail"><strong>{course.title}</strong><span>{course.code} <i>·</i> {course.teacher}</span></div><div className="class-time"><strong>{course.time}</strong><span>{course.room}</span></div></div>)}
          </section>
          <section className="panel exam-panel"><div className="panel-head"><div><h3>Coming up</h3><p>Final examination week</p></div><span className="calendar-icon">▦</span></div><div className="countdown"><strong>03</strong><span>days until your first exam</span><div className="countdown-dots"><i/><i/><i/><i/><i/><i/><i/></div></div>
            <div className="next-exam"><div className="exam-date"><strong>18</strong><span>DEC</span></div><div><strong>Software Engineering</strong><span>CSE 3201 · 9:00 AM</span></div><span className="exam-chevron">→</span></div><button className="all-exams" onClick={() => setActive("Exam schedule")}>See all exams <span>→</span></button>
          </section></div>
        <footer className="page-footer"><span>© 2026 Sonargaon University</span><span>Built for your next chapter <b>✦</b></span><button onClick={() => notify("Privacy and accessibility details opened")}>Privacy · Accessibility</button></footer>
      </div> : <div className="content module-content">
        <div className="module-intro"><div><div className="eyebrow">CAMPUS PORTAL <span>·</span> {role.toUpperCase()}</div><h1>{active}</h1><p>Everything you need, organized around your university life.</p></div><button className="primary-button" onClick={() => notify(`${active} action opened in the demo`)}><span>＋</span> {active === "Notices" ? "Browse notices" : active === "Results" ? "Download transcript" : "Open workspace"}</button></div>
        <div className="announcement slim-announcement"><div className="announce-icon">✦</div><div className="announce-copy"><strong>Welcome to your {role.toLowerCase()} workspace</strong><span>This interactive showcase uses fictional sample records. Select a different role from the top-right menu.</span></div></div>
        <div className="module-stats"><div className="panel mini-stat"><span>Current semester</span><strong>Fall 2026</strong><small>Aug – Dec 2026</small></div><div className="panel mini-stat"><span>{role === "Faculty" ? "Teaching sections" : role === "Admin" ? "Active programs" : "Enrolled courses"}</span><strong>{role === "Faculty" ? "4" : role === "Admin" ? "12" : "5"}</strong><small>Updated today</small></div><div className="panel mini-stat"><span>Next important date</span><strong>18 Dec</strong><small>Final examination</small></div></div>
        <div className="panel module-table"><div className="panel-head"><div><h3>{active} overview</h3><p>Fall 2026 · Demo records</p></div><button className="period-select" onClick={() => notify("Export is disabled in the showcase")}>Export <span>↗</span></button></div>
          {active.toLowerCase().includes("schedule") || active === "Class routine" || active === "Class schedule" ? <div className="schedule-list">{events.map((e) => <div className="schedule-entry" key={e.title}><div className={`event-date ${e.tone}`}><b>{e.day}</b><span>{e.month}</span></div><div><strong>{e.title}</strong><span>{e.type} · {e.room}</span></div><span className="entry-status">Scheduled</span></div>)}</div> : <div className="table-scroll"><table><thead><tr><th>ITEM</th><th>DETAILS</th><th>UPDATED</th><th>STATUS</th><th></th></tr></thead><tbody>{(active === "Notices" ? ["Final exam seat plan published", "Course evaluation closes Friday", "Winter research showcase"] : active === "Results" || active === "Gradebook" ? ["Software Engineering · CSE 3201", "Database Systems · CSE 3204", "Computer Networks · CSE 3206"] : active === "Fee overview" || active === "Finance" || active === "Payment history" ? ["Fall 2026 semester account", "Tuition installment · Dec", "Laboratory and activity fees"] : active === "Applications" ? ["Teaching evaluation form", "Course add/drop request", "Student support request"] : ["Software Engineering · CSE 3201", "Database Systems · CSE 3204", "Computer Networks · CSE 3206"]).map((row, i) => <tr key={row}><td><strong>{row}</strong><small>{active === "Notices" ? ["EXAM", "ACADEMIC", "CAMPUS"][i] : `SU-${String(2084 + i).padStart(5, "0")}`}</small></td><td>{active === "Notices" ? "Examination Controller" : active.includes("Fee") || active === "Finance" || active === "Payment history" ? "Fall 2026" : "B.Sc. Computer Science & Engineering"}</td><td>{["Today", "Yesterday", "12 Dec 2026"][i]}</td><td><span className={`table-status ${i === 0 ? "status-ready" : "status-active"}`}>{i === 0 ? "Ready" : "Active"}</span></td><td><button className="row-action" onClick={() => notify(`${row} details opened`)}>View <span>→</span></button></td></tr>)}</tbody></table></div>}
        </div>
        <div className="module-note"><span>✦</span><div><strong>Designed around real campus workflows</strong><p>Navigation reflects the existing student portal’s academic, examination, notice, application and finance services, with accessible layouts across screen sizes.</p></div></div>
        <footer className="page-footer"><span>© 2026 Sonargaon University</span><span>Sample data only · Showcase environment</span><button onClick={() => notify("Privacy and accessibility details opened")}>Privacy · Accessibility</button></footer>
      </div>}
      {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
    </section>
  </main>;
}

