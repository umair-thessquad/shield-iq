{
  const T = (s) => `<span class="tbc">${s}</span>`;
  const I = (id) => `<span class="ic"><svg aria-hidden="true"><use href="#i-${id}"/></svg></span>`;
  const inds = [
    ["HVAC", "hvac"],
    ["Warehousing and logistics", "ware"],
    ["PEB buildings", "peb"],
    ["Industrial manufacturing", "fact"],
    ["Commercial construction", "comm"],
    ["Infrastructure", "infra"],
    ["Cold chain", "cold"],
    ["Pharmaceutical", "pharma"],
    ["Food processing", "food"],
    ["Mechanical and process industries", "mech"],
  ];
  document.getElementById("inds").innerHTML = inds
    .map((i) => `<div class="ind">${I(i[1])}<span>${i[0]}</span></div>`)
    .join("");
  const fa = document.getElementById("f-app");
  fa.innerHTML += inds.map((i) => `<option>${i[0]}</option>`).join("") + "<option>Other</option>";

  const feat = [
    [
      "Closed-cell, cross-linked structure",
      "Very low water absorption, so it does not soak up condensation and keeps its performance.",
    ],
    ["Low thermal conductivity", "Less heat gain or loss, which lowers HVAC load. " + T("Tested value")],
    ["Aluminium foil facing", "Vapour barrier, radiant-heat reflection and a clean finish on exposed ducts."],
    ["Moisture and vapour resistance", "Lower condensation risk on chilled-water lines and ducts."],
    [
      "Lightweight and flexible",
      "Easy to cut, wrap and fit on ducts and curved surfaces; adds little structural load.",
    ],
    ["Compressive resilience", "Holds its thickness under load. " + T("Tested value")],
    ["Chemical and corrosion resistance", "Suited to industrial environments. " + T("Confirm by test")],
    ["Long service life", "Fewer replacements and low maintenance over the life of the building."],
  ];
  document.getElementById("feat").innerHTML = feat.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");

  const spec = [
    ["Thermal conductivity at 23 °C", "ASTM C518", "0.034–0.035 W/m·K"],
    ["Density", "ASTM D3575 / ISO 845", "27–35 kg/m³"],
    ["Thickness range", "—", "About 2–50 mm"],
    ["Service temperature", "—", "−40 °C to +105 °C"],
    ["Fire performance", "BS 476 / UL 94 / ASTM E84", "Class 0; HF-1; flame spread &lt; 25, smoke &lt; 50"],
    ["Water vapour resistance", "ASTM E96", "Permeance 0 perm"],
    ["Fungi resistance", "ASTM G21", "Passed"],
    ["Foil facing", "—", "Plain, one side or both sides"],
  ];
  document.getElementById("spec").innerHTML = spec
    .map(
      (r) =>
        `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${T(r[0] === "Fire performance" ? "Rating or testing in progress" : "To certify")}</td></tr>`,
    )
    .join("");

  const fmt = [
    ["Format", "Sheets " + T("rolls?")],
    ["Finish", T("List finishes")],
    ["Thickness", T("Standard thicknesses")],
    ["Sheet or roll size", T("Width × length")],
    ["Colours", T("List colours")],
    ["Custom sizes or lamination", T("Yes / no, minimum order")],
  ];
  document.getElementById("fmt").innerHTML = fmt.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");

  const bub = [
    [
      "Industrial buildings",
      "Roof and wall insulation in plants, factories and sheds to cut heat gain and improve working conditions.",
      "fact",
    ],
    ["Pre-engineered buildings", "Thermal insulation for metal roofing and wall cladding systems.", "peb"],
    ["Warehouses and logistics parks", "A more stable indoor temperature and lower cooling needs.", "ware"],
    ["Commercial buildings", "Malls, offices, hotels and institutional buildings.", "comm"],
    ["Residential buildings", "Roof, attic, wall and false-ceiling insulation for thermal comfort.", "ware"],
    ["HVAC systems", "Duct insulation to reduce heat transfer and condensation, subject to specification.", "hvac"],
    ["Agriculture and livestock", "Poultry farms, dairy farms and agricultural storage.", "food"],
    ["Cold storage", "Supplementary insulation against external radiant heat.", "cold"],
    ["Automobile and transport", "Vehicle bodies, containers and cabins, subject to safety standards.", "infra"],
    ["Portable and prefabricated", "Portable cabins, modular buildings and temporary structures.", "peb"],
  ];
  document.getElementById("bubapps").innerHTML = bub
    .map((r) => `<div class="tile sector"><div class="head">${I(r[2])}<h3>${r[0]}</h3></div><p>${r[1]}</p></div>`)
    .join("");

  const sectors = [
    ["HVAC and refrigeration", "Ducts, air-conditioning systems, chilled-water pipelines", "Foil-faced XLPE", "hvac"],
    [
      "Warehousing and logistics",
      "Roof and wall insulation, stable indoor temperatures",
      "Air bubble 7 / 9-layer",
      "ware",
    ],
    ["PEB buildings", "Metal roofing and wall cladding systems", "Air bubble or XLPE", "peb"],
    [
      "Industrial manufacturing",
      "Plant roofs, walls, equipment and mechanical insulation",
      "XLPE or air bubble",
      "fact",
    ],
    ["Commercial construction", "Malls, offices, hotels, institutional buildings", "Air bubble or XLPE", "comm"],
    ["Infrastructure", "Large public and industrial projects", "By specification", "infra"],
    ["Cold chain", "Cold rooms, cold storage, transport containers", "Foil-faced XLPE", "cold"],
    ["Pharmaceutical", "Clean rooms and controlled environments", "Foil-faced XLPE", "pharma"],
    ["Food processing", "Plants and temperature-controlled areas", "Foil-faced XLPE", "food"],
    ["Mechanical and process industries", "Pipework, equipment and process lines", "Foil-faced XLPE", "mech"],
  ];
  document.getElementById("sectors").innerHTML = sectors
    .map(
      (s) =>
        `<div class="tile sector"><div class="head">${I(s[3])}<h3>${s[0]}</h3></div><p>${s[1]}</p><p class="note">Typical product: <b>${s[2]}</b><br>Recommended thickness and finish: ${T("technical team")}</p><a class="btn o" href="#contact" data-topic="${s[0]}">Get a quote</a></div>`,
    )
    .join("");

  const buyers = [
    [
      "HVAC and mechanical contractors, EPC firms",
      "Price, availability, easy installation, no callbacks for condensation",
      "Request a quote",
    ],
    [
      "PEB manufacturers, warehouse developers, builders",
      "Roof and wall performance, bulk supply, lead time",
      "Quote with quantity",
    ],
    [
      "Architects, consultants, project companies",
      "Test data, standards compliance, reference projects",
      "Request data sheet",
    ],
    ["OEMs", "Custom sizes, repeatable quality, supply continuity", "Discuss a custom need"],
    ["Distributors and importers", "Margin, support, regional coverage", "Become a partner"],
  ];
  document.getElementById("buyers").innerHTML = buyers
    .map((b) => `<tr><td>${b[0]}</td><td>${b[1]}</td><td><a href="#contact" data-topic="${b[2]}">${b[2]}</a></td></tr>`)
    .join("");

  const faq = [
    [
      "What is XLPE foam insulation?",
      "It is cross-linked polyethylene, expanded into a fine foam of sealed cells. Because the cells are closed, it resists water and vapour, stays flexible and holds its shape.",
    ],
    [
      "What does the aluminium foil do?",
      "The foil acts as a vapour barrier, reflects radiant heat and gives exposed ducts a clean finish.",
    ],
    [
      "Where is foil-faced XLPE used?",
      "On HVAC ducts, chilled-water pipes, and the roofs and walls of warehouses and PEB structures. It is also used in cold storage, clean rooms, pharmaceutical facilities and food plants.",
    ],
    [
      "What is the difference between 7-layer and 9-layer air bubble sheets?",
      "7-layer sheets use two bubble layers and suit standard industrial roofing and walls. 9-layer sheets add a third bubble layer for higher thermal resistance in larger or temperature-controlled buildings.",
    ],
    [
      "Can it be used outdoors?",
      "Foil-faced XLPE is normally protected with external cladding where it is exposed to sun and weather.",
    ],
    [
      "How is XLPE different from nitrile rubber foam?",
      "XLPE is lighter: typical densities are around 28–35 kg/m³, against 60–70 kg/m³ for nitrile rubber foam. The right choice depends on temperature, application and budget, and our team can advise.",
    ],
    ["Can I get a data sheet or sample?", T("Availability and sample lead time")],
    ["Do you supply outside Gujarat, or export?", T("Delivery coverage and export position")],
    ["What are your minimum order and lead time?", T("Minimum order and lead time")],
    ["When does production start?", T("Month / year")],
  ];
  document.getElementById("faq").innerHTML = faq
    .map((q) => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`)
    .join("");

  /* applications panel data (shared with 3D) */
  window.SIQ_SPOTS = [
    {
      t: "Roof insulation",
      p: "Air bubble 7 or 9-layer",
      d: "Laid under metal roof sheets on PEBs and warehouses. The foil faces reflect the sun's radiant heat before it reaches the space below.",
      at: [0.5, 3.02, 1.1],
    },
    {
      t: "HVAC ducting",
      p: "Foil-faced XLPE",
      d: "Wrapped around supply ducts to cut heat gain and stop condensation forming on cold metal. The foil gives exposed ducts a clean finish.",
      at: [2.1, 2.3, -1.4],
    },
    {
      t: "Chilled-water pipeline",
      p: "Foil-faced XLPE",
      d: "Closed-cell foam keeps moisture out of insulation on chilled lines, where wet insulation quickly loses performance.",
      at: [3.1, 1.55, -2.0],
    },
    {
      t: "Cold room",
      p: "Foil-faced XLPE",
      d: "For cold storage, clean rooms and pharma areas where a steady temperature and a vapour barrier both matter.",
      at: [2.6, 1.75, -0.55],
    },
    {
      t: "Walls and cladding",
      p: "Air bubble or XLPE",
      d: "Behind metal wall cladding to reduce heat gain through large sun-facing walls.",
      at: [-4, 1.5, -0.4],
    },
  ];
  const apL = document.getElementById("ap-list");
  apL.innerHTML = SIQ_SPOTS.map(
    (s, i) => `<li><button data-i="${i}" aria-pressed="false"><b>${i + 1}</b>${s.t}</button></li>`,
  ).join("");
  window.SIQ_pick = (i) => {
    const s = SIQ_SPOTS[i];
    document.getElementById("ap-t").textContent = s.t;
    document.getElementById("ap-p").textContent = s.p;
    document.getElementById("ap-d").textContent = s.d;
    document.getElementById("ap-q").dataset.topic = s.t + " (" + s.p + ")";
    document
      .querySelectorAll("#ap-list button,#st-ware .hs")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.i == i));
  };
  apL.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) SIQ_pick(+b.dataset.i);
  });
  SIQ_pick(0);

  /* bubble layer list */
  window.SIQ_stack = (n) => {
    const L = [["Aluminium foil", "foil"]];
    for (let i = 0; i < n; i++) {
      L.push(["PE film", "film"]);
      L.push(["Air bubble layer", "bub"]);
    }
    L.push(["PE film", "film"]);
    L.push(["Aluminium foil", "foil"]);
    return L;
  };
  const sw = {
    foil: "linear-gradient(90deg,#eef1f4,#9aa4ae,#dfe4e9)",
    film: "#d7e3ee",
    bub: "radial-gradient(circle at 30% 40%,#fff,#9fb7cc)",
  };
  window.SIQ_list = (n) => {
    const L = SIQ_stack(n);
    document.getElementById("bub-list").innerHTML = L.map(
      (l) => `<li><i style="background:${sw[l[1]]}"></i>${l[0]}</li>`,
    ).join("");
    document.getElementById("bub-count").textContent = L.length + " layers";
    document.getElementById("bub-sub").textContent =
      n === 2 ? "Double bubble · typical 8, 12 and 20 mm" : "Triple bubble · 12 mm and above";
  };
  SIQ_list(2);

  /* routing */
  const pages = ["home", "about", "products", "applications", "contact"],
    anchors = { xlpe: "products", bubble: "products", planned: "products" };
  const links = document.getElementById("links"),
    menu = document.getElementById("menu");
  function route() {
    const h = location.hash.slice(1) || "home";
    const pg = pages.includes(h) ? h : anchors[h] || "home";
    document.querySelectorAll(".page").forEach((p) => p.classList.toggle("on", p.id === "p-" + pg));
    links.querySelectorAll("a").forEach((a) => {
      if (a.getAttribute("href") === "#" + pg) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    if (anchors[h]) {
      document.getElementById(h).scrollIntoView();
    } else window.scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();
  menu.addEventListener("click", () => {
    const o = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", o);
  });

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-topic]");
    if (!a) return;
    const m = document.getElementById("f-msg");
    m.value = "Enquiry about: " + a.dataset.topic + "\n" + m.value.replace(/^Enquiry about:.*\n?/, "");
  });

  const f = document.getElementById("f"),
    err = document.getElementById("f-err"),
    ok = document.getElementById("ok");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const miss = [];
    [
      ["f-name", "name"],
      ["f-ph", "phone"],
      ["f-em", "email"],
    ].forEach(([id, n]) => {
      if (!document.getElementById(id).value.trim()) miss.push(n);
    });
    const em = document.getElementById("f-em").value;
    if (em && !/^\S+@\S+\.\S+$/.test(em)) miss.push("a valid email");
    if (!document.getElementById("f-ok").checked) miss.push("consent");
    if (miss.length) {
      err.textContent = "Add your " + miss.join(", ") + " to send this enquiry.";
      return;
    }
    err.textContent = "";
    const n = document.getElementById("f-name").value.trim();
    ok.textContent = "";
    const b = document.createElement("b");
    b.textContent = "Thanks, " + n + ". ";
    ok.append(
      b,
      "This preview is not connected to an inbox yet, so nothing was sent. At launch this form will deliver to info@shieldiq.in.",
    );
    ok.classList.add("on");
    f.style.display = "none";
  });
}

{
  if (window.THREE) {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);

    /* ---------- procedural textures ---------- */
    function cv(w, h) {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      return [c, c.getContext("2d")];
    }
    function cellCanvas() {
      const [c, x] = cv(512, 512);
      x.fillStyle = "#243449";
      x.fillRect(0, 0, 512, 512);
      const pts = [];
      let tries = 0;
      while (tries++ < 5000 && pts.length < 520) {
        const r = 7 + Math.random() * 16,
          px = Math.random() * 512,
          py = Math.random() * 512;
        if (pts.every((p) => Math.hypot(p[0] - px, p[1] - py) > p[2] + r + 1.2)) pts.push([px, py, r]);
      }
      for (const [px, py, r] of pts) {
        const g = x.createRadialGradient(px - r * 0.3, py - r * 0.35, r * 0.1, px, py, r);
        g.addColorStop(0, "#6d84a0");
        g.addColorStop(0.75, "#3a4f69");
        g.addColorStop(1, "#1c2939");
        x.fillStyle = g;
        x.beginPath();
        x.arc(px, py, r, 0, 7);
        x.fill();
        x.strokeStyle = "#162131";
        x.lineWidth = 1.4;
        x.stroke();
      }
      return c;
    }
    const CELL = cellCanvas();
    function tex(c, rx = 1, ry = 1) {
      const t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(rx, ry);
      t.anisotropy = 4;
      return t;
    }
    function brushed() {
      const [c, x] = cv(256, 256);
      x.fillStyle = "#7a7a7a";
      x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 900; i++) {
        const v = (90 + Math.random() * 90) | 0;
        x.strokeStyle = `rgba(${v},${v},${v},.35)`;
        x.lineWidth = Math.random() * 1.5;
        const y = Math.random() * 256;
        x.beginPath();
        x.moveTo(0, y);
        x.lineTo(256, y + Math.random() * 2 - 1);
        x.stroke();
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return t;
    }
    const BR = brushed();
    function foilMat() {
      return new THREE.MeshStandardMaterial({
        color: 0xe6eaee,
        metalness: 1,
        roughness: 0.26,
        roughnessMap: BR,
        bumpMap: BR,
        bumpScale: 0.0025,
      });
    }
    function foamMat(rx, ry) {
      return new THREE.MeshStandardMaterial({ map: tex(CELL, rx, ry), roughness: 0.9, metalness: 0 });
    }
    function glowSprite(col) {
      const [c, x] = cv(128, 128);
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, col);
      g.addColorStop(0.25, col.replace("1)", ".55)"));
      g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 128, 128);
      return new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: new THREE.CanvasTexture(c),
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          transparent: true,
        }),
      );
    }

    /* ---------- stage engine ---------- */
    function envTex(r) {
      const s = new THREE.Scene();
      s.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(20, 24, 12),
          new THREE.MeshBasicMaterial({ color: 0x2a3d55, side: THREE.BackSide }),
        ),
      );
      const lite = (w, h, p, c) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }),
        );
        m.position.set(...p);
        m.lookAt(0, 0, 0);
        s.add(m);
      };
      lite(14, 5, [0, 13, 4], 0xffffff);
      lite(7, 7, [-13, 5, 7], 0xbcd0e6);
      lite(8, 3, [12, 3, -7], 0xffc49a);
      lite(10, 2, [0, -12, 8], 0x5f7894);
      const pm = new THREE.PMREMGenerator(r);
      const t = pm.fromScene(s, 0.03).texture;
      pm.dispose();
      return t;
    }

    function makeStage(el, o) {
      const r = new THREE.WebGLRenderer({ canvas: el.querySelector("canvas"), antialias: true, alpha: true });
      r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      r.outputEncoding = THREE.sRGBEncoding;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 1.05;
      if (o.shadow) {
        r.shadowMap.enabled = true;
        r.shadowMap.type = THREE.PCFSoftShadowMap;
      }
      const sc = new THREE.Scene();
      sc.environment = envTex(r);
      const cam = new THREE.PerspectiveCamera(o.fov || 30, 1, 0.1, 100);
      cam.position.set(...o.cam);
      const look = V(...(o.look || [0, 0, 0]));
      cam.lookAt(look);
      sc.add(new THREE.HemisphereLight(0xe3ecf6, 0x1e2c3f, 0.55));
      const sun = new THREE.DirectionalLight(0xffffff, 1.5);
      sun.position.set(5, 9, 6);
      sc.add(sun);
      if (o.shadow) {
        sun.castShadow = true;
        sun.shadow.mapSize.set(2048, 2048);
        const sc2 = sun.shadow.camera;
        sc2.left = -8;
        sc2.right = 8;
        sc2.top = 8;
        sc2.bottom = -8;
        sc2.far = 30;
        sun.shadow.bias = -0.0005;
        sun.shadow.normalBias = 0.02;
      }
      const fill = new THREE.DirectionalLight(0xa9c4e0, 0.5);
      fill.position.set(-6, 3, -4);
      sc.add(fill);
      const root = new THREE.Group();
      sc.add(root);
      const S = { el, r, sc, cam, root, labels: [], tick: null, on: false, ry: o.ry || 0, rx: 0, base: o.ry || 0 };
      let drag = null,
        ty = S.ry,
        tx = 0,
        last = performance.now(),
        idleT = 0;
      el.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button,.hs")) return;
        drag = { x: e.clientX, y: e.clientY, ty, tx };
        idleT = 0;
        try {
          el.setPointerCapture(e.pointerId);
        } catch (_) {}
      });
      el.addEventListener("pointermove", (e) => {
        if (!drag) return;
        ty = drag.ty + (e.clientX - drag.x) * 0.007;
        tx = Math.max(-0.35, Math.min(0.45, drag.tx + (e.clientY - drag.y) * 0.004));
      });
      const up = () => {
        drag = null;
      };
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      const size = () => {
        const w = el.clientWidth,
          h = el.clientHeight;
        if (!w || !h) return;
        r.setSize(w, h, false);
        cam.aspect = w / h;
        cam.fov = (o.fov || 30) * (w / h < 1.1 ? 1.25 : 1);
        cam.updateProjectionMatrix();
      };
      new ResizeObserver(size).observe(el);
      size();
      const P = new THREE.Vector3();
      function frame(t) {
        if (!S.on) return;
        S.raf = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        if (!drag) {
          idleT += dt;
          if (idleT > 4 && !RM) ty += (S.base + Math.sin(t * 0.00022) * 0.32 - ty) * 0.01;
        }
        root.rotation.y += (ty - root.rotation.y) * 0.08;
        root.rotation.x += (tx - root.rotation.x) * 0.08;
        S.tick && S.tick(t, dt);
        r.render(sc, cam);
        const w = el.clientWidth,
          h = el.clientHeight;
        for (const L of S.labels) {
          L.o.getWorldPosition(P);
          P.project(cam);
          L.el.style.transform = `translate(${(P.x * 0.5 + 0.5) * w}px,${(-P.y * 0.5 + 0.5) * h}px) translate(${L.dx || "-50%"},${L.dy || "-50%"})`;
          L.el.style.visibility = P.z < 1 ? "visible" : "hidden";
        }
      }
      new IntersectionObserver((es) => {
        for (const e of es) {
          if (e.isIntersecting && !S.on) {
            S.on = true;
            last = performance.now();
            size();
            S.raf = requestAnimationFrame(frame);
          } else if (!e.isIntersecting && S.on) {
            S.on = false;
            cancelAnimationFrame(S.raf);
          }
        }
      }).observe(el);
      S.anchor = (p, parent = root) => {
        const a = new THREE.Object3D();
        a.position.set(...p);
        parent.add(a);
        return a;
      };
      S.label = (el2, obj, dx, dy) => S.labels.push({ el: el2, o: obj, dx, dy });
      el.classList.add("gl");
      return S;
    }

    function lazy(id, build) {
      const el = document.getElementById(id);
      if (!el) return;
      let done = false;
      new IntersectionObserver(
        (es, ob) => {
          if (done || !es.some((e) => e.isIntersecting)) return;
          done = true;
          ob.disconnect();
          try {
            build(el);
          } catch (err) {
            console.error(err);
            el.classList.remove("gl");
          }
        },
        { rootMargin: "200px" },
      ).observe(el);
    }
    function box(w, h, d, mat, p) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      if (p) m.position.set(...p);
      return m;
    }

    /* ---------- HERO: exploded foil-faced XLPE ---------- */
    lazy("st-hero", (el) => {
      const S = makeStage(el, { cam: [5.4, 3.7, 6.4], look: [0, 0.25, 0], fov: 30, ry: -0.42 });
      const W = 4,
        D = 2.6,
        TH = 0.75;
      const foam = box(
        W,
        TH,
        D,
        [foamMat(1.6, 0.3), foamMat(1.6, 0.3), foamMat(2, 1.3), foamMat(2, 1.3), foamMat(1.6, 0.3), foamMat(1.6, 0.3)],
        [0, 0, 0],
      );
      const foil = box(W, 0.035, D, foilMat(), [0, TH / 2, 0]);
      const g = new THREE.Group();
      g.add(foam, foil);
      g.position.y = -0.25;
      S.root.add(g);
      // peeled foil corner hint: thin edge highlight
      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 32, 16),
        new THREE.MeshBasicMaterial({ color: 0xffa257 }),
      );
      sun.position.set(0.6, 1.75, -2.0);
      const glow = glowSprite("rgba(255,150,80,1)");
      glow.scale.set(1.3, 1.3, 1);
      glow.position.copy(sun.position);
      S.root.add(sun, glow);
      const N = 9,
        ph = [],
        pm = new THREE.MeshBasicMaterial({ color: 0xff9a4a, transparent: true, toneMapped: false });
      for (let i = 0; i < N; i++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), pm.clone());
        const tr = glowSprite("rgba(255,160,90,1)");
        tr.scale.set(0.32, 0.32, 1);
        m.add(tr);
        m.userData = { p: i / N, hx: (Math.random() - 0.5) * 3.2, hz: (Math.random() - 0.5) * 2 };
        S.root.add(m);
        ph.push(m);
      }
      const aFoil = S.anchor([-1.2, 0, -0.9], foil),
        aFoam = S.anchor([-1.6, -0.15, 1.3], g),
        aHeat = S.anchor([-1.3, 1.55, 0.4]);
      const q = (s) => el.querySelector(`[data-k=${s}]`);
      S.label(q("foil"), aFoil, "-50%", "-130%");
      S.label(q("foam"), aFoam, "-20%", "-50%");
      S.label(q("heat"), aHeat);
      let ex = 0,
        target = 1;
      const btn = document.getElementById("hero-tog");
      btn.addEventListener("click", () => {
        target = target ? 0 : 1;
        btn.textContent = target ? "Assemble" : "Show layers";
        btn.setAttribute("aria-pressed", !target);
      });
      if (RM) ex = 1;
      const H = V(0, 0, 0),
        dir = V(0, 0, 0);
      S.tick = (t, dt) => {
        ex += (target - ex) * Math.min(1, dt * 2.2);
        foil.position.y = TH / 2 + 0.02 + ex * 0.75;
        const fy = g.position.y + foil.position.y + 0.02;
        for (const m of ph) {
          const u = m.userData;
          u.p += dt * (RM ? 0 : 0.28);
          if (u.p > 1) {
            u.p -= 1;
            u.hx = (Math.random() - 0.5) * 3.2;
            u.hz = (Math.random() - 0.5) * 2;
          }
          H.set(u.hx, fy, u.hz);
          if (u.p < 0.5) {
            m.position.lerpVectors(sun.position, H, u.p * 2);
            m.material.opacity = 1;
          } else {
            dir.subVectors(H, sun.position).normalize();
            dir.y = -dir.y;
            m.position.copy(H).addScaledVector(dir, (u.p - 0.5) * 2 * 2.6);
            m.material.opacity = 1 - (u.p - 0.5) * 2;
          }
          m.children[0].material.opacity = m.material.opacity;
        }
      };
    });

    /* ---------- XLPE product: roll / sheets ---------- */
    lazy("st-xlpe", (el) => {
      const S = makeStage(el, { cam: [5.2, 3.4, 5.6], look: [0, 0.1, 0], fov: 30, ry: -0.5 });
      const R = 0.95,
        L = 2.6,
        T = 0.13;
      // spiral end texture
      const [c, x] = cv(512, 512);
      x.save();
      x.beginPath();
      x.arc(256, 256, 254, 0, 7);
      x.clip();
      x.drawImage(CELL, 0, 0);
      x.restore();
      x.strokeStyle = "#dfe4e9";
      x.lineWidth = 3.2;
      x.beginPath();
      const r0 = 70,
        turns = 6.5;
      for (let a = 0; a <= turns * Math.PI * 2; a += 0.03) {
        const rr = r0 + ((250 - r0) * a) / (turns * Math.PI * 2);
        const px = 256 + Math.cos(a) * rr,
          py = 256 + Math.sin(a) * rr;
        a ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.stroke();
      x.fillStyle = "#b98c52";
      x.beginPath();
      x.arc(256, 256, r0, 0, 7);
      x.fill();
      x.fillStyle = "#1a2636";
      x.beginPath();
      x.arc(256, 256, r0 - 14, 0, 7);
      x.fill();
      const endMat = new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.85 });
      const roll = new THREE.Group();
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L, 72, 1, true), foilMat());
      shell.rotation.z = Math.PI / 2;
      const e1 = new THREE.Mesh(new THREE.CircleGeometry(R, 72), endMat);
      e1.rotation.y = Math.PI / 2;
      e1.position.x = L / 2;
      const e2 = e1.clone();
      e2.rotation.y = -Math.PI / 2;
      e2.position.x = -L / 2;
      const tongueMats = [
        foamMat(0.3, 0.1),
        foamMat(0.3, 0.1),
        foilMat(),
        foamMat(1, 1),
        foamMat(1.5, 0.1),
        foamMat(1.5, 0.1),
      ];
      const tongue = box(L, T, 2.2, tongueMats, [0, -R + T / 2, 1.1]);
      roll.add(shell, e1, e2, tongue);
      roll.position.set(0, 0.2, -0.5);
      const sheets = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const s = box(
          2.6,
          T,
          1.8,
          [foamMat(0.3, 0.1), foamMat(0.3, 0.1), foilMat(), foilMat(), foamMat(1.5, 0.1), foamMat(1.5, 0.1)],
          [0, -0.55 + i * (T + 0.005), 0],
        );
        s.rotation.y = (i % 2 ? 0.05 : -0.04) * (i / 2);
        sheets.add(s);
      }
      sheets.visible = false;
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(2.7, 64),
        new THREE.MeshStandardMaterial({ color: 0x1b283a, roughness: 1 }),
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -R + 0.2 - 0.002;
      S.root.add(roll, sheets, floor);
      const aFoil = S.anchor([0, 0, 0]),
        aFoam = S.anchor([0, 0, 0]);
      const q = (s) => el.querySelector(`[data-k=${s}]`);
      S.label(q("foil"), aFoil, "-50%", "-140%");
      S.label(q("foam"), aFoam, "0%", "-50%");
      function mode(v) {
        roll.visible = v === "roll";
        sheets.visible = v === "sheet";
        if (v === "roll") {
          aFoil.position.set(-0.3, 0.2 + R, -0.5);
          aFoam.position.set(L / 2 + 0.05, 0.2, -0.2);
        } else {
          aFoil.position.set(-0.4, -0.55 + 4 * (T + 0.005) + T / 2, -0.3);
          aFoam.position.set(0.3, -0.5, 0.92);
        }
        el.querySelectorAll("[data-v]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
      }
      el.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => mode(b.dataset.v)));
      mode("roll");
    });

    /* ---------- Air bubble: 7 / 9 layer exploded ---------- */
    lazy("st-bub", (el) => {
      const S = makeStage(el, { cam: [4.6, 3.6, 5.4], look: [0, 0.15, 0], fov: 30, ry: -0.5 });
      const W = 3,
        D = 2;
      const bubGeo = new THREE.SphereGeometry(0.085, 16, 10);
      const bubMat = new THREE.MeshStandardMaterial({
        color: 0xdce8f3,
        transparent: true,
        opacity: 0.62,
        roughness: 0.08,
        metalness: 0.15,
      });
      const filmMat = new THREE.MeshStandardMaterial({
        color: 0xd7e3ee,
        transparent: true,
        opacity: 0.42,
        roughness: 0.2,
        side: THREE.DoubleSide,
      });
      let grp = null,
        ex = 0.7,
        target = 0.7;
      function build(n) {
        if (grp) S.root.remove(grp);
        grp = new THREE.Group();
        const L = SIQ_stack(n).slice().reverse();
        let y = 0;
        const items = [];
        L.forEach(([name, k], i) => {
          let o, h;
          if (k === "foil") {
            h = 0.025;
            o = box(W, h, D, foilMat());
          } else if (k === "film") {
            h = 0.012;
            o = box(W, h, D, filmMat);
          } else {
            h = 0.13;
            const sx = 0.21,
              nx = Math.floor(W / sx) - 1,
              nz = Math.floor(D / sx) - 1;
            const im = new THREE.InstancedMesh(bubGeo, bubMat, nx * nz);
            const m = new THREE.Matrix4();
            let c = 0;
            for (let a = 0; a < nx; a++)
              for (let b = 0; b < nz; b++) {
                m.makeScale(1, 0.78, 1);
                m.setPosition(-W / 2 + sx * 0.9 + a * sx + (b % 2) * sx * 0.5, 0, -D / 2 + sx * 0.9 + b * sx);
                im.setMatrixAt(c++, m);
              }
            im.count = c;
            o = im;
          }
          o.userData = { y: y + h / 2, i };
          y += h;
          grp.add(o);
          items.push(o);
        });
        grp.userData = { items, H: y };
        S.root.add(grp);
      }
      const g = document.querySelectorAll("#bubble .seg button");
      g.forEach((b) =>
        b.addEventListener("click", () => {
          g.forEach((x) => x.setAttribute("aria-pressed", x === b));
          build(+b.dataset.n);
          SIQ_list(+b.dataset.n);
        }),
      );
      const rng = document.getElementById("bub-x");
      rng.addEventListener("input", () => (target = rng.value / 100));
      build(2);
      S.tick = (t, dt) => {
        ex += (target - ex) * Math.min(1, dt * 4);
        const it = grp.userData.items,
          gap = 0.32 * ex,
          tot = grp.userData.H + gap * (it.length - 1);
        it.forEach((o) => (o.position.y = o.userData.y + gap * o.userData.i - tot / 2));
      };
    });

    /* ---------- Warehouse cut-away ---------- */
    lazy("st-ware", (el) => {
      const S = makeStage(el, { cam: [9.4, 6.6, 10], look: [0, 1.1, 0], fov: 30, ry: -0.25, shadow: true });
      S.r.toneMappingExposure = 0.78;
      const steel = new THREE.MeshStandardMaterial({ color: 0x2d425e, metalness: 0.6, roughness: 0.45 });
      const panel = new THREE.MeshStandardMaterial({ color: 0xb9c6d3, metalness: 0.1, roughness: 0.7 });
      const [cc, cx] = cv(256, 32);
      for (let i = 0; i < 256; i += 16) {
        const gr = cx.createLinearGradient(i, 0, i + 16, 0);
        gr.addColorStop(0, "#aebdcb");
        gr.addColorStop(0.5, "#e8eef3");
        gr.addColorStop(1, "#9fb0c0");
        cx.fillStyle = gr;
        cx.fillRect(i, 0, 16, 32);
      }
      const sheetMat = new THREE.MeshStandardMaterial({ map: tex(cc, 10, 1), metalness: 0.5, roughness: 0.4 });
      const add = (m, cast = true, rec = true) => {
        m.castShadow = cast;
        m.receiveShadow = rec;
        S.root.add(m);
        return m;
      };
      add(
        box(9.4, 0.12, 6.4, new THREE.MeshStandardMaterial({ color: 0x56657a, roughness: 0.95 }), [0, -0.06, 0]),
        false,
        true,
      );
      const HW = 4,
        HD = 2.4,
        EH = 2.4,
        RH = 3.2;
      for (const xx of [-3.9, -1.3, 1.3, 3.9]) {
        for (const zz of [-HD, HD]) add(box(0.14, EH, 0.14, steel, [xx, EH / 2, zz]));
        const len = Math.hypot(HD, RH - EH),
          ang = Math.atan2(RH - EH, HD);
        for (const s of [-1, 1]) {
          const rf = add(box(0.12, 0.16, len, steel, [xx, (EH + RH) / 2, (s * HD) / 2]));
          rf.rotation.x = s * ang;
        }
      }
      const slopeLen = Math.hypot(HD, RH - EH) + 0.15,
        ang = Math.atan2(RH - EH, HD);
      function slope(s, cut) {
        const gp = new THREE.Group();
        gp.position.set(0, (EH + RH) / 2 + 0.12, (s * HD) / 2);
        gp.rotation.x = s * ang;
        S.root.add(gp);
        if (!cut) {
          const w = 4.5;
          const ins = box(w, 0.03, slopeLen, foilMat(), [-4.15 + w / 2, -0.02, 0]);
          ins.castShadow = ins.receiveShadow = true;
          gp.add(ins);
          const sh = box(w, 0.05, slopeLen, sheetMat, [-4.15 + w / 2, 0.03, 0]);
          sh.castShadow = sh.receiveShadow = true;
          gp.add(sh);
          return;
        }
        const iw = 5.4;
        const ins = box(iw, 0.03, slopeLen, foilMat(), [-4.15 + iw / 2, -0.02, 0]);
        ins.castShadow = ins.receiveShadow = true;
        gp.add(ins);
        const w = 3.6;
        const sh = box(w, 0.05, slopeLen, sheetMat, [-4.15 + w / 2, 0.03, 0]);
        sh.castShadow = sh.receiveShadow = true;
        gp.add(sh);
        if (cut) {
          const lift = box(1, 0.05, slopeLen, sheetMat, [0.15, 0.32, 0]);
          lift.rotation.z = 0.32;
          lift.castShadow = true;
          gp.add(lift);
        }
      }
      slope(-1, false);
      slope(1, true);
      add(box(8, EH, 0.06, panel, [0, EH / 2, -HD - 0.05]));
      add(box(0.06, EH, 4.9, panel, [-HW - 0.03, EH / 2, 0]));
      // gable back
      const gs = new THREE.Shape();
      gs.moveTo(-HD, 0);
      gs.lineTo(HD, 0);
      gs.lineTo(0, RH - EH);
      gs.lineTo(-HD, 0);
      const gab = new THREE.Mesh(new THREE.ShapeGeometry(gs), panel);
      gab.rotation.y = -Math.PI / 2;
      gab.position.set(-HW - 0.03, EH, 0);
      add(gab);
      // duct
      const duct = add(box(6.2, 0.38, 0.48, foilMat(), [0, 2.05, -1.4]));
      add(box(0.02, 0.38, 0.48, foamMat(0.3, 0.3), [3.11, 2.05, -1.4]));
      add(box(0.03, 0.26, 0.36, new THREE.MeshStandardMaterial({ color: 0x0f1823 }), [3.115, 2.05, -1.4]));
      for (const xx of [-2.4, 0, 2.4]) add(box(0.03, 0.5, 0.03, steel, [xx, 2.5, -1.4]));
      // pipe
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 6.2, 36), foilMat());
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(0, 1.55, -2.0);
      add(pipe);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.06, 0.14, 36),
        new THREE.MeshStandardMaterial({ map: tex(CELL, 0.4, 0.4), roughness: 0.9 }),
      );
      ring.rotation.y = Math.PI / 2;
      ring.position.set(3.101, 1.55, -2.0);
      add(ring);
      const cu = new THREE.Mesh(
        new THREE.CylinderGeometry(0.058, 0.058, 0.3, 24),
        new THREE.MeshStandardMaterial({ color: 0xc07a45, metalness: 1, roughness: 0.3 }),
      );
      cu.rotation.z = Math.PI / 2;
      cu.position.set(3.25, 1.55, -2.0);
      add(cu);
      // cold room
      const cold = new THREE.MeshStandardMaterial({ color: 0xdde5ec, roughness: 0.6 });
      add(box(2.2, 1.7, 1.4, cold, [2.55, 0.85, -0.6]));
      add(
        box(
          0.75,
          1.35,
          0.03,
          new THREE.MeshStandardMaterial({ color: 0x86a3bd, metalness: 0.3, roughness: 0.4 }),
          [2.3, 0.68, 0.115],
        ),
      );
      add(box(0.06, 0.4, 0.04, steel, [2.6, 0.7, 0.14]));
      // rack with cartons
      const ctn = new THREE.MeshStandardMaterial({ color: 0xc9a46a, roughness: 0.8 });
      for (const z of [0.9]) {
        for (const xx of [-3.2, -1.0])
          for (const zz of [z - 0.32, z + 0.32]) add(box(0.07, 1.9, 0.07, steel, [xx, 0.95, zz]));
        for (const yy of [0.15, 0.85, 1.55]) {
          add(box(2.3, 0.05, 0.7, new THREE.MeshStandardMaterial({ color: 0xe5484d, roughness: 0.6 }), [-2.1, yy, z]));
          for (let k = 0; k < 4; k++)
            if (((k + yy * 10) | 0) % 5) add(box(0.45, 0.45, 0.5, ctn, [-2.95 + k * 0.55, yy + 0.25, z]));
        }
      }
      // hotspots
      SIQ_SPOTS.forEach((s, i) => {
        const b = document.createElement("button");
        b.className = "hs";
        b.textContent = i + 1;
        b.dataset.i = i;
        b.setAttribute("aria-label", s.t);
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => SIQ_pick(i));
        el.appendChild(b);
        S.label(b, S.anchor(s.at), "0", "0");
      });
      SIQ_pick(0);
    });
  }
}
