// Web demo of KIRAYU CCTV: the real interface, with the Electron bridge and the camera streams replaced by
// drawn scenes. No cameras, addresses or passwords are involved.
(() => {
  let cams = [
    { id: "front", name: "Front door", scene: 0 }, { id: "garage", name: "Garage", scene: 1 },
    { id: "living", name: "Living room", scene: 2 }, { id: "yard", name: "Backyard", scene: 3 },
  ].map((c) => ({ ip: "demo", port: 554, user: "admin", hasPass: true, mainPath: "/live/ch00_0", subPath: "/live/ch00_1", rotate: 0, ...c }));
  const listeners = { status: [], fs: [] };
  const emit = (kind, v) => listeners[kind].forEach((f) => f(v));
  window.cctv = {
    getCams: async () => cams.map((c) => ({ ...c })),
    saveCams: async (list) => { cams = list.map((c, i) => ({ ...c, scene: c.scene ?? i % 4, hasPass: true })); },
    saveOrder: async (ids) => { cams.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); },
    port: async () => 0,
    win: (a) => parent.postMessage({ kirayuWin: a }, "*"),     // the desktop window: min, max, close
    fullscreen: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}),
    onStatus: (f) => listeners.status.push(f),
    onFs: (f) => listeners.fs.push(f),
  };
  // the grip (and a double-click on it) moves or maximises the desktop window, like the real window's drag area
  let dragging = false;
  const post = (kirayuWin, e) => parent.postMessage({ kirayuWin, x: e.clientX, y: e.clientY }, "*");
  addEventListener("mousedown", (e) => { if (e.button === 0 && e.target.closest(".grip")) { e.preventDefault(); dragging = true; post("drag", e); } });
  addEventListener("mousemove", (e) => dragging && post("dragmove", e));
  addEventListener("mouseup", (e) => { if (dragging) { dragging = false; post("dragend", e); } });
  addEventListener("dblclick", (e) => { if (e.target.closest(".grip")) parent.postMessage({ kirayuWin: "max" }, "*"); });
  document.addEventListener("fullscreenchange", () => emit("fs", !!document.fullscreenElement));

  // each stream comes up after a moment; now and then a camera drops and is found again, like the real app
  const live = new Set();
  const status = (id, state, msg = "") => { state === "live" ? live.add(id) : live.delete(id); emit("status", { id, q: "sub", state, msg }); };
  setInterval(() => {
    const on = cams.filter((c) => live.has(c.id));
    if (on.length < cams.length || Math.random() > 0.25) return;
    const c = on[(Math.random() * on.length) | 0];
    status(c.id, "offline", "Camera moved on the network – searching…");
    setTimeout(() => status(c.id, "connecting"), 2500);
    setTimeout(() => status(c.id, "live"), 4200);
  }, 9000);

  const W = 640, H = 360;
  const scenes = [
    (g, t) => { line(g, [[0, 280], [640, 280]]); g.strokeRect(230, 70, 150, 210); g.strokeRect(255, 95, 100, 70); line(g, [[0, 330], [160, 280]]); line(g, [[640, 330], [480, 280]]); person(g, 120 + ((t / 40) % 420), 280); },
    (g, t) => { line(g, [[0, 270], [640, 270]]); g.strokeRect(120, 50, 400, 220); for (let y = 90; y < 270; y += 40) line(g, [[120, y], [520, y]]); car(g, 300, 270); person(g, 60 + ((t / 55) % 200), 270); },
    (g, t) => { line(g, [[0, 250], [640, 250]]); line(g, [[0, 360], [150, 250]]); line(g, [[640, 360], [490, 250]]); g.strokeRect(330, 90, 90, 70); g.strokeRect(150, 190, 200, 60); line(g, [[470, 40], [470, 250]]); person(g, 430 - Math.abs(((t / 60) % 300) - 150), 250); },
    (g, t) => { line(g, [[0, 240], [640, 240]]); for (let x = 20; x < 640; x += 60) line(g, [[x, 180], [x, 250]]); line(g, [[0, 190], [640, 190]]); g.beginPath(); g.arc(500, 90, 50, 0, 7); g.stroke(); line(g, [[500, 140], [500, 250]]); person(g, 200 + Math.sin(t / 2000) * 120, 260); },
  ];
  function line(g, pts) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  function person(g, x, base) { g.fillStyle = "#cfe3df"; g.beginPath(); g.arc(x, base - 72, 11, 0, 7); g.fill(); g.fillRect(x - 10, base - 58, 20, 46); g.fillRect(x - 9, base - 14, 7, 14); g.fillRect(x + 2, base - 14, 7, 14); }
  function car(g, x, base) { line(g, [[x, base - 20], [x + 30, base - 60], [x + 130, base - 60], [x + 170, base - 20], [x + 200, base - 20], [x + 200, base - 5], [x - 10, base - 5], [x - 10, base - 20], [x, base - 20]]); [x + 30, x + 160].forEach((cx) => { g.beginPath(); g.arc(cx, base - 5, 16, 0, 7); g.stroke(); }); }
  const stamp = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; };

  // stands in for the JSMpeg player: draws the camera's scene on its canvas
  window.JSMpeg = {
    Player: function (url, opts) {
      const id = url.split("/").slice(-2)[0], cam = () => cams.find((c) => c.id === id) || { scene: 0, name: "" };
      const cv = opts.canvas, g = cv.getContext("2d");
      cv.width = W; cv.height = H;
      let raf = 0, alive = true, decoded = false;
      const sub = url.endsWith("/sub");
      if (sub) { status(id, "connecting"); setTimeout(() => alive && status(id, "live"), 600 + Math.random() * 900); }
      const draw = (t) => {
        if (!alive) return;
        raf = requestAnimationFrame(draw);
        if (sub && !live.has(id)) return;
        g.fillStyle = "#0d1512"; g.fillRect(0, 0, W, H);
        g.strokeStyle = "#7fa59c"; g.lineWidth = 3; g.lineCap = "round";
        scenes[cam().scene % 4](g, t);
        g.fillStyle = "rgba(255,255,255,.05)";
        for (let i = 0; i < 260; i++) g.fillRect(Math.random() * W, Math.random() * H, 2, 2);
        g.fillStyle = "rgba(0,0,0,.18)";
        for (let y = (t / 30) % 4; y < H; y += 4) g.fillRect(0, y, W, 1);
        g.font = "600 15px Consolas, monospace"; g.fillStyle = "#e6e9f2"; g.fillText(stamp(), 14, 26);
        if (!decoded) { decoded = true; opts.onVideoDecode?.(); }
      };
      raf = requestAnimationFrame(draw);
      this.volume = 0;
      this.destroy = () => { alive = false; cancelAnimationFrame(raf); };
    },
  };
})();
