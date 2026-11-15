/* =========================================================
   EDIT YOUR DETAILS HERE
   ========================================================= */
const CONFIG = {
  email: "shindeswayam832@gmail.com",
  links: {
    github: "https://github.com/Swayam832",
    linkedin: "https://www.linkedin.com/in/swayam-shinde-896452213/",
    resume: "https://drive.google.com/file/d/1MKZpVyGa5pqmFtiqjqPZIwJLHCwkvw9m/view?usp=sharing",
  },
  projects: [
    {
      title: "This repair shop quotes you before it touches your laptop",
      tag: "Business website · IT services, Pune",
      text: "Virnobyte's full site — 15 IT services, doorstep repair across Pimpri-Chinchwad, and booking, calling or WhatsApp in a single tap. Built to turn visitors into booked jobs.",
      cover: "assets/img/projects/virnobyte.jpg",
      stack: ["html5", "css3", "javascript"],
      url: "https://virnobyte.com/",
      cta: "See the live site",
    },
    {
      title: "Forget paper cards — this wedding invite scrolls like a movie",
      tag: "Digital invitation · Marathi & English",
      text: "Drifting clouds, falling petals, butterflies and a love story you scroll through. A bilingual wedding invite guests actually want to open twice.",
      cover: "assets/img/projects/wedding-invite.jpg",
      stack: ["html5", "css3", "javascript", "vercel"],
      url: "https://wedding-invite-iota-ochre.vercel.app/",
      cta: "Open the invite",
    },
    {
      title: "Drag one slider and see your business the way an AI does",
      tag: "AI studio website · Computer vision",
      text: "SelfomAI's landing page: a human-vs-machine split view, real model demos counting vehicles and spotting forklift risks, and AI automation services.",
      cover: "assets/img/projects/selfom-ai.jpg",
      stack: ["javascript", "python", "vercel"],
      url: "https://selfom-ai.vercel.app/",
      cta: "Try the slider",
    },
    {
      title: "No agents, no commission — just work, in 3 languages",
      tag: "Job & gig platform · Full-stack",
      text: "KaamSetu connects factory, construction, farm and household workers with verified employers near them — 66 trades, English, हिंदी and मराठी, and ₹0 for workers.",
      cover: "assets/img/projects/kaamsetu.jpg",
      stack: ["react", "python", "flask", "cloudflare"],
      url: "https://kaamsetu-web.pages.dev/",
      cta: "Find work near you",
    },
  ],
  lab: [
    {
      when: "Oct 2026",
      title: "IoT plant monitor — boiler sensors, live, locked down",
      text: "Plant equipment streamed sensor data over an open MQTT broker with no history, no sanity checks and no alarms. I designed the HLD, LLD and database and built the MQTT broker, ingestor, PostgreSQL store, API and a React dashboard with live readings, history charts and alarms — secured with segmented Docker networks, hardened containers, per-device MQTT ACLs and TLS, and configurable out-of-range limits.",
      stack: ["react", "postgresql", "docker"],
    },
    {
      when: "Jan 2026 — Mar 2026",
      title: "CloudBrain — the dashboard that hunts down wasted AWS money",
      text: "Real-time AWS cost optimizer in Python & Flask. Spots idle instances, analyses reserved instances and compares regions — surfacing up to 70% in potential savings, with automated anomaly detection and scheduling.",
      stack: ["python", "flask", "amazonwebservices"],
    },
  ],
  experience: [
    {
      when: "Jun 2026 — Present",
      role: "Executive Trainee",
      org: "TKIL Industries (formerly thyssenkrupp Industries India) · Pimpri Chinchwad",
      points: [
        "Administer Windows and Linux servers and VMware ESXi hosts through vCenter — create VMs, allocate resources, manage snapshots and monitor performance.",
        "Manage HPE servers and storage: iLO remote management, hardware troubleshooting, and SAN, RAID, LUN and WWN tasks.",
        "Support switches, firewalls, VLANs and DNS; troubleshoot connectivity across on-premises and cloud networks.",
        "Run backup and recovery with Veeam and other tools; monitor alerts and performance, handle incidents and resolve tickets.",
        "Automate routine and scheduled tasks with PowerShell, Python and Bash; maintain Active Directory, DNS and DHCP.",
        "Support AWS ECS & Fargate, AWS VPC ↔ Azure VNet connectivity, Microsoft Entra ID, ISO 27001 / SOC 2 controls and cloud cost optimization.",
      ],
    },
    {
      when: "Jan 2025 — Feb 2026",
      role: "Cloud Support Engineer — Internship",
      org: "Minimasters Web & IT Solutions · Pune",
      points: [
        "Supported AWS infrastructure (EC2, S3 and related services) — deployment, configuration and CloudWatch monitoring to maintain uptime.",
        "Used Python and SQL for monitoring scripts, data queries and infrastructure automation.",
      ],
    },
  ],
  education: [
    { year: "2026", title: "Master of Computer Applications (MCA)", place: "Pimpri Chinchwad College of Engineering, Pune", score: "CGPA 7.57" },
    { year: "2024", title: "B.Sc. Computer Science", place: "MIT Arts, Commerce & Science College, Alandi, Pune", score: "CGPA 7.50" },
    { year: "2021", title: "HSC — Computer Science", place: "HRM Arts, Commerce & Science College, Pune", score: "78.50%" },
  ],
};

/* Skill groups. [label, icon] — icon is a file in assets/icons, or null for a text-only chip */
const SKILLS = [
  { name: "Cloud Platforms", items: [["AWS", "amazonwebservices"], ["Microsoft Azure", "azure"], ["Oracle Cloud (OCI)", "oracle"], ["Google Cloud", "googlecloud"], ["EC2 · S3 · Lambda", null], ["CloudWatch", null], ["ECS · Fargate", null]] },
  { name: "Containers & CI/CD", items: [["Docker", "docker"], ["Kubernetes", "kubernetes"], ["Jenkins", "jenkins"], ["Git", "git"], ["GitHub", "github"], ["GitLab", "gitlab"], ["CI/CD Pipelines", null]] },
  { name: "Scripting & Automation", items: [["Python (Boto3)", "python"], ["Bash", "bash"], ["PowerShell", "powershell"], ["SQL", "mysql"]] },
  { name: "Servers & Virtualization", items: [["Windows Server", "windows11"], ["Linux", "linux"], ["VMware ESXi", null], ["vCenter", null], ["VMs · Snapshots", null], ["Active Directory", null], ["Group Policy", null], ["Nginx", "nginx"], ["Apache", "apache"]] },
  { name: "Storage & Hardware", items: [["HPE Servers", null], ["HPE Storage", null], ["iLO", null], ["SAN", null], ["RAID", null], ["LUN · WWN", null], ["Hardware Troubleshooting", null]] },
  { name: "Networking", items: [["Switches", null], ["Firewalls", null], ["AWS VPC", null], ["Azure VNet", null], ["OCI VCN", null], ["TCP/IP", null], ["DNS · DHCP", null], ["OSPF · EIGRP · RIP", null], ["VLAN · NAT · ACL", null], ["VPN", null]] },
  { name: "Backup, Monitoring & Support", items: [["Veeam", null], ["Backup & Restore", null], ["Data Recovery", null], ["Infrastructure Monitoring", null], ["Alerts & Performance", null], ["Incident Management", null], ["Ticket Resolution", null]] },
  { name: "Identity, Security & Compliance", items: [["Microsoft Entra ID", "azure"], ["Hybrid Identity", null], ["ISO 27001", null], ["SOC 2", null], ["Cloud Security", null], ["Cost Optimization", null]] },
  { name: "Programming Languages", items: [["C", "c"], ["C++", "cplusplus"], ["Java", "java"], ["Python", "python"], ["JavaScript", "javascript"], ["TypeScript", "typescript"], ["PHP", "php"], ["C#", "csharp"], ["Ruby", "ruby"], ["Swift", "swift"]] },
  { name: "Frontend / Web", items: [["HTML5", "html5"], ["CSS3", "css3"], ["Sass", "sass"], ["Bootstrap", "bootstrap"], ["Tailwind CSS", "tailwindcss"], ["React", "react"], ["Next.js", "nextjs"], ["Angular", "angular"], ["Vue.js", "vuejs"]] },
  { name: "Mobile Development", items: [["Flutter", "flutter"], ["Dart", "dart"], ["Android", "android"], ["React Native", "react"], ["SwiftUI", "swift"], ["Xcode", "xcode"]] },
  { name: "Backend Development", items: [["Node.js", "nodejs"], ["Express.js", "express"], ["Flask", "flask"], ["Django", "django"], ["FastAPI", "fastapi"], ["Ruby on Rails", "rails"], ["Spring Boot", "spring"]] },
  { name: ".NET Ecosystem", items: [[".NET", "dot-net"], ["ASP.NET Core", "dotnetcore"], ["C#", "csharp"], ["SQL Server", "microsoftsqlserver"]] },
  { name: "Databases", items: [["MySQL", "mysql"], ["PostgreSQL", "postgresql"], ["MongoDB", "mongodb"], ["SQL Server", "microsoftsqlserver"], ["SQLite", "sqlite"], ["Oracle DB", "oracle"]] },
  { name: "Backend as a Service", items: [["Firebase", "firebase"], ["Supabase", "supabase"], ["Firestore", "firebase"], ["Firebase Auth", "firebase"]] },
  { name: "APIs & Integration", items: [["Postman", "postman"], ["GraphQL", "graphql"], ["JSON", "json"], ["Swagger / OpenAPI", "swagger"], ["REST APIs", null]] },
  { name: "Hosting & Version Control", items: [["Vercel", "vercel"], ["Netlify", "netlify"], ["Cloudflare", "cloudflare"], ["Bitbucket", "bitbucket"], ["npm", "npm"], ["Yarn", "yarn"]] },
  { name: "Development Tools", items: [["VS Code", "vscode"], ["IntelliJ IDEA", "intellij"], ["Android Studio", "androidstudio"], ["Figma", "figma"]] },
];

/* The three rings that revolve around me (inner → outer). Fewer icons show automatically on small screens. */
const RINGS = [
  { y: 0.30, rx: 0.30, ry: 0.07, tilt: -7, speed: 0.22, items: ["amazonwebservices", "azure", "docker", "python", "javascript", "react", "linux", "nodejs", "java", "oracle", "bash", "git", "googlecloud"] },
  { y: 0.52, rx: 0.40, ry: 0.08, tilt: 5, speed: -0.16, items: ["kubernetes", "typescript", "jenkins", "nextjs", "github", "angular", "flask", "vuejs", "powershell", "html5", "express", "css3", "nginx", "tailwindcss", "windows11", "spring", "apache", "bootstrap"] },
  { y: 0.76, rx: 0.48, ry: 0.09, tilt: -3, speed: 0.11, items: ["mysql", "flutter", "postgresql", "django", "mongodb", "fastapi", "firebase", "csharp", "dotnetcore", "supabase", "graphql", "postman", "c", "cplusplus", "vercel", "android", "netlify", "php", "gitlab", "cloudflare", "dart"] },
];

const ICON = (n) => `assets/icons/${n}.svg`;
const LABELS = Object.assign(
  Object.fromEntries(SKILLS.flatMap((g) => g.items.filter(([, i]) => i).map(([label, icon]) => [icon, label]))),
  { amazonwebservices: "AWS", azure: "Microsoft Azure", oracle: "Oracle Cloud", python: "Python", mysql: "MySQL", windows11: "Windows Server", vercel: "Vercel", react: "React" }
);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- loader ---------- */
(() => {
  const bar = document.getElementById("loaderBar");
  const pct = document.getElementById("loaderPct");
  let p = 0, loaded = false;
  window.addEventListener("load", () => (loaded = true));
  setTimeout(() => (loaded = true), 4000); // never block on a slow network
  const tick = setInterval(() => {
    p = Math.min(loaded ? p + 6 : p + Math.random() * 3, loaded ? 100 : 92);
    bar.style.width = p + "%";
    pct.textContent = Math.round(p) + "%";
    if (p >= 100) {
      clearInterval(tick);
      setTimeout(() => document.getElementById("loader").classList.add("done"), 250);
    }
  }, 40);
})();

/* ---------- mobile menu ---------- */
(() => {
  const bar = document.getElementById("bar");
  const btn = document.getElementById("menuBtn");
  const set = (open) => { bar.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", () => set(!bar.classList.contains("open")));
  document.getElementById("nav").addEventListener("click", (e) => e.target.closest("a") && set(false));
  document.addEventListener("click", (e) => !bar.contains(e.target) && set(false));
})();

/* ---------- sky: walking forward through clouds ---------- */
(() => {
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  const DEPTH = 6, NEAR = 0.25;
  const COUNT = innerWidth < 640 ? 30 : 46;
  let W = 0, H = 0;

  function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function makePuff(seed) {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 300;
    const g = c.getContext("2d");
    const rnd = mulberry(seed);
    for (let i = 0; i < 14; i++) {
      const x = 90 + rnd() * 330, y = 120 + rnd() * 90 - (Math.abs(x - 256) < 120 ? 40 * rnd() : 0);
      const r = 50 + rnd() * 70;
      // grey underside, bright top — like real cumulus
      const shade = g.createRadialGradient(x, y + r * 0.35, 0, x, y + r * 0.35, r);
      shade.addColorStop(0, "rgba(176,184,198,0.28)");
      shade.addColorStop(1, "rgba(176,184,198,0)");
      g.fillStyle = shade; g.beginPath(); g.arc(x, y + r * 0.35, r, 0, Math.PI * 2); g.fill();
      const lit = g.createRadialGradient(x, y - r * 0.2, 0, x, y, r);
      lit.addColorStop(0, "rgba(255,255,255,0.95)");
      lit.addColorStop(0.6, "rgba(255,255,255,0.55)");
      lit.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = lit; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    return c;
  }

  const sprites = Array.from({ length: 6 }, (_, i) => makePuff(i * 977 + 13));
  const rnd = mulberry(42);
  const puffs = Array.from({ length: COUNT }, () => {
    const side = rnd() < 0.5 ? -1 : 1;
    return {
      x: side * (0.35 + rnd() * 1.8),   // keep the centre path open, like a walkway
      y: -0.55 + rnd() * 1.25,
      z: rnd() * DEPTH,
      s: 0.9 + rnd() * 1.4,
      img: sprites[(rnd() * sprites.length) | 0],
    };
  });

  function resize() {
    W = innerWidth; H = innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  addEventListener("resize", resize);

  const t0 = performance.now();
  let smoothScroll = scrollY;
  function frame(now) {
    const t = (now - t0) / 1000;
    smoothScroll += (scrollY - smoothScroll) * 0.08;
    const cam = smoothScroll * 0.0028 + (reduceMotion ? 0 : t * 0.08);
    ctx.clearRect(0, 0, W, H);
    const f = Math.max(W, H) * 0.55;
    const list = puffs.map((p) => ({ p, d: ((p.z - cam) % DEPTH + DEPTH) % DEPTH + NEAR })).sort((a, b) => b.d - a.d);
    for (const { p, d } of list) {
      const sx = W / 2 + (p.x / d) * f;
      const sy = H * 0.42 + (p.y / d) * f;
      const w = (p.s * f * 0.9) / d, h = w * 0.58;
      const fadeIn = Math.min(1, (DEPTH + NEAR - d) / 1.2);   // appear out of the haze
      const fadeOut = Math.min(1, (d - NEAR) / 0.6);           // dissolve as you walk through
      ctx.globalAlpha = Math.max(0, Math.min(fadeIn, fadeOut)) * 0.9;
      ctx.drawImage(p.img, sx - w / 2, sy - h / 2, w, h);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------- orbiting skills around me ---------- */
(() => {
  const stage = document.getElementById("orbit");
  const svg = document.getElementById("orbitPaths");
  const label = document.getElementById("orbitLabel");
  const SVGNS = "http://www.w3.org/2000/svg";

  const rings = RINGS.map((r) => {
    const ellipse = document.createElementNS(SVGNS, "ellipse");
    svg.appendChild(ellipse);
    const tiles = r.items.map((icon) => {
      const el = document.createElement("div");
      el.className = "tile";
      el.innerHTML = `<img src="${ICON(icon)}" alt="${esc(LABELS[icon] || icon)}" />`;
      el.dataset.label = LABELS[icon] || icon;
      stage.appendChild(el);
      return { el, base: 0 };
    });
    return { ...r, ellipse, tiles, visible: tiles, angle: 0, paused: false, geo: null };
  });

  /* size everything from the stage so it fits any screen */
  let box = 52;
  function layout() {
    const W = stage.clientWidth, H = stage.clientHeight;
    box = Math.round(Math.max(30, Math.min(64, H * 0.064, W * 0.09)));
    stage.style.setProperty("--box", box + "px");
    const bodyHalf = H * 0.16;                    // half my shoulder width, relative to height
    const maxRx = W / 2 - box * 0.6;
    rings.forEach((r, i) => {
      const rx = Math.min(maxRx, Math.max(W * r.rx, bodyHalf * (1.3 + 0.4 * i) + box * 0.5));
      const ry = Math.max(H * r.ry, box * 0.7);
      // ellipse perimeter (Ramanujan) → how many tiles fit without crowding
      const per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
      const fit = Math.max(5, Math.floor(per / (box * 1.45)));
      r.visible = r.tiles.slice(0, fit);
      r.tiles.forEach((t, k) => (t.el.hidden = k >= fit));
      r.visible.forEach((t, k) => (t.base = (k / r.visible.length) * Math.PI * 2));
      r.geo = { cx: W / 2, cy: H * r.y, rx, ry };
      r.ellipse.setAttribute("cx", r.geo.cx); r.ellipse.setAttribute("cy", r.geo.cy);
      r.ellipse.setAttribute("rx", rx); r.ellipse.setAttribute("ry", ry);
      r.ellipse.setAttribute("transform", `rotate(${r.tilt} ${r.geo.cx} ${r.geo.cy})`);
    });
  }
  layout();
  new ResizeObserver(layout).observe(stage);

  let hovered = null;
  function hover(tile) {
    rings.forEach((r) => (r.paused = false));
    hovered = tile;
    if (!tile) return label.classList.remove("show");
    rings.find((r) => r.tiles.some((t) => t.el === tile)).paused = true;
    label.textContent = tile.dataset.label;
    label.classList.add("show");
  }
  stage.addEventListener("pointerover", (e) => hover(e.target.closest(".tile")));
  stage.addEventListener("pointerleave", () => hover(null));
  stage.addEventListener("click", (e) => hover(e.target.closest(".tile"))); // tap on touch screens

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    for (const r of rings) {
      if (!r.paused && !reduceMotion) r.angle += r.speed * dt;
      const { cx, cy, rx, ry } = r.geo;
      const t = (r.tilt * Math.PI) / 180, ct = Math.cos(t), st = Math.sin(t);
      for (const tile of r.visible) {
        const a = tile.base + r.angle;
        const ex = rx * Math.cos(a), ey = ry * Math.sin(a);
        const x = cx + ex * ct - ey * st, y = cy + ex * st + ey * ct;
        const depth = Math.sin(a);                 // +1 = in front of me, -1 = behind me
        const scale = 0.72 + 0.28 * ((depth + 1) / 2);
        tile.el.style.transform = `translate(${x - box / 2}px, ${y - box / 2}px) scale(${scale})`;
        tile.el.style.zIndex = depth > 0 ? 10 : 2;   // the walker sits at z-index 5
        tile.el.style.opacity = depth > 0 ? 1 : 0.55 + 0.45 * (depth + 1);
        if (tile.el === hovered) { label.style.left = x + "px"; label.style.top = y - (box * scale) / 2 + "px"; }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------- content from CONFIG ---------- */
(() => {
  const stack = (list) => list.map((s) => `<img src="${ICON(s)}" alt="${esc(LABELS[s] || s)}" title="${esc(LABELS[s] || s)}" loading="lazy" />`).join("");

  document.getElementById("skillGroups").innerHTML = SKILLS.map((g) => `
    <div class="group">
      <h3>${esc(g.name)}<span>${String(g.items.length).padStart(2, "0")}</span></h3>
      <div class="chips">${g.items.map(([l, i]) => i
        ? `<span class="chip"><img src="${ICON(i)}" alt="" loading="lazy" />${esc(l)}</span>`
        : `<span class="chip chip--text">${esc(l)}</span>`).join("")}</div>
    </div>`).join("");

  document.getElementById("projects").innerHTML = CONFIG.projects.map((p, i) => `
    <article class="project">
      <a class="project__cover" href="${p.url}" target="_blank" rel="noopener" aria-label="Open ${esc(p.title)}">
        <img src="${p.cover}" alt="Screenshot of ${esc(new URL(p.url).hostname)}" loading="lazy" />
        <span class="project__badge">Live</span>
        <span class="project__num">${String(i + 1).padStart(2, "0")}</span>
      </a>
      <div class="project__body">
        <span class="project__tag">${esc(p.tag)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <div class="project__stack">${stack(p.stack)}</div>
        <a class="btn btn--solid project__link" href="${p.url}" target="_blank" rel="noopener">${esc(p.cta)} ↗</a>
      </div>
    </article>`).join("");

  document.getElementById("labProjects").innerHTML = CONFIG.lab.map((p) => `
    <article class="lab__item">
      <time>${esc(p.when)}</time>
      <h4>${esc(p.title)}</h4>
      <p>${esc(p.text)}</p>
      <div class="project__stack">${stack(p.stack)}</div>
    </article>`).join("");

  document.getElementById("timeline").innerHTML = CONFIG.experience.map((j) => `
    <li>
      <time>${esc(j.when)}</time>
      <h3>${esc(j.role)}</h3>
      <p class="org">${esc(j.org)}</p>
      <ul>${j.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
    </li>`).join("");

  document.getElementById("eduList").innerHTML = CONFIG.education.map((e) => `
    <article class="edu__card">
      <span class="edu__year">${esc(e.year)}</span>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.place)}</p>
      <p class="edu__score">${esc(e.score)}</p>
    </article>`).join("");

  const mail = document.getElementById("mailLink");
  mail.textContent = CONFIG.email;
  mail.href = "mailto:" + CONFIG.email;
  document.getElementById("socials").innerHTML = `
    <a class="btn" href="${CONFIG.links.github}" target="_blank" rel="noopener"><img src="${ICON("github")}" alt="" />GitHub</a>
    <a class="btn" href="${CONFIG.links.linkedin}" target="_blank" rel="noopener"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path fill="#fff" d="M7 9.5h2.5V18H7zm1.25-4a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9zM11 9.5h2.4v1.2c.35-.65 1.2-1.4 2.5-1.4 2.6 0 3.1 1.7 3.1 3.9V18h-2.5v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V18H11z"/></svg>LinkedIn</a>
    <a class="btn btn--solid" href="${CONFIG.links.resume}" target="_blank" rel="noopener">Resume ↗</a>`;
  document.querySelectorAll('[data-link="resume"]').forEach((a) => (a.href = CONFIG.links.resume));
  document.getElementById("year").textContent = new Date().getFullYear();
})();

/* ---------- walking: sections approach, steps counted ---------- */
(() => {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: 0.1 });
  document.querySelectorAll(".walk").forEach((el) => io.observe(el));

  function countUp(el) {
    const end = +el.dataset.count, start = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - start) / 1200);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const count = document.getElementById("stepCount");
  const rail = document.getElementById("stepRail");
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    count.textContent = String(Math.round(scrollY / 9)).padStart(3, "0");
    rail.style.height = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }, { passive: true });
})();
