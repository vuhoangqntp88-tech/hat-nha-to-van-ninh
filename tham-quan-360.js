// =====================================================================
// MỤC "THAM QUAN 360°" – phần điều khiển
// Dữ liệu (cảnh, chữ, điểm bấm) nằm trong vr360.js, không cần sửa file này.
// =====================================================================
(function () {
  "use strict";
  const D = window.VR360;
  const khung = document.getElementById("vr-khung");
  if (!D || !khung) return;
  if (!window.pannellum) { khung.classList.add("vr-loi"); return; }

  const $ = (s, r = khung) => r.querySelector(s);
  const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const camUng = window.matchMedia("(hover: none)").matches;
  const doi = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- Ngôn ngữ ----------
  const NGON_NGU = ["vi", "en", "zh"];
  const NHAN_NN = { vi: "VI", en: "EN", zh: "中" };
  let nn = NGON_NGU.includes(localStorage.getItem("vr-ngon-ngu")) ? localStorage.getItem("vr-ngon-ngu") : "vi";
  const t = (o) => (o ? o[nn] || o.vi || "" : "");
  const CHU = {
    dangTai: { vi: "Đang tải cảnh…", en: "Loading scene…", zh: "正在加载场景…" },
    tuDong: { vi: "Đang tự động dẫn tour · Chạm để tự khám phá", en: "Auto tour · Touch to explore on your own", zh: "自动导览中 · 触摸即可自行探索" },
    nutTuDong: { vi: "Tự động dẫn tour", en: "Auto tour", zh: "自动导览" },
    amThanh: { vi: "Bật / tắt âm thanh", en: "Sound on / off", zh: "声音开关" },
    ngheLai: { vi: "Nghe lại thuyết minh", en: "Replay narration", zh: "重播解说" },
    conQuay: { vi: "Xoay theo điện thoại", en: "Move with your phone", zh: "跟随手机转动" },
    chiaSe: { vi: "Chia sẻ · mã QR", en: "Share · QR code", zh: "分享 · 二维码" },
    toanMan: { vi: "Toàn màn hình", en: "Fullscreen", zh: "全屏" },
    ngonNgu: { vi: "Đổi ngôn ngữ", en: "Change language", zh: "切换语言" },
    banDo: { vi: "Sơ đồ", en: "Map", zh: "导览图" },
    dauAn: { vi: "Dấu ấn di sản", en: "Heritage seals", zh: "遗产印章" },
    minhHoa: { vi: "Ảnh minh hoạ", en: "Sample images", zh: "示意图片" },
    batDau: { vi: "Bắt đầu khám phá", en: "Start exploring", zh: "开始探索" },
    goiYGame: {
      vi: "Mẹo: có 5 “dấu ấn di sản” màu đỏ ẩn trong các cảnh. Tìm đủ để nhận huy hiệu!",
      en: "Tip: 5 red “heritage seals” are hidden in the scenes. Find them all to earn a badge!",
      zh: "提示：场景中藏有5枚红色“遗产印章”，全部找到即可获得徽章！",
    },
    timThay: { vi: "Bạn đã tìm thấy một dấu ấn!", en: "You found a seal!", zh: "你找到了一枚印章！" },
    huyHieu: { vi: "Đại sứ di sản Vạn Ninh", en: "Vạn Ninh Heritage Ambassador", zh: "万宁遗产大使" },
    huyHieuChu: {
      vi: "Chúc mừng! Bạn đã tìm đủ các dấu ấn di sản. Hãy thử sức với bài trắc nghiệm 12 câu về di sản quê hương.",
      en: "Congratulations! You found every heritage seal. Now try the 12-question heritage quiz.",
      zh: "恭喜！你已找到全部遗产印章。来挑战12道遗产知识测验吧。",
    },
    lamTracNghiem: { vi: "Làm trắc nghiệm", en: "Take the quiz", zh: "参加测验" },
    choiLai: { vi: "Chơi lại", en: "Play again", zh: "重新开始" },
    dong: { vi: "Đóng", en: "Close", zh: "关闭" },
    saoChep: { vi: "Sao chép link", en: "Copy link", zh: "复制链接" },
    daSaoChep: { vi: "Đã sao chép!", en: "Copied!", zh: "已复制！" },
    taiQR: { vi: "Tải mã QR", en: "Download QR", zh: "下载二维码" },
    quetQR: { vi: "Quét mã để mở đúng cảnh này trên điện thoại", en: "Scan to open this exact scene on your phone", zh: "扫码即可在手机上打开此场景" },
    xemVideo: { vi: "Xem video", en: "Watch video", zh: "观看视频" },
    batAm: { vi: "Chạm để bật âm thanh", en: "Tap to turn on sound", zh: "点击开启声音" },
  };

  // ---------- Chuẩn bị dữ liệu ----------
  const CANH = {};
  const DAU_AN = [];
  D.tours.forEach((tour, ti) => {
    tour.chiSo = ti;
    tour.canh.forEach((c) => {
      c.tour = tour;
      CANH[c.id] = c;
      c.diem.forEach((d, i) => {
        d.hsId = c.id + "__" + i;
        if (d.loai === "dau-an") DAU_AN.push(d);
      });
    });
  });
  const TOUR = Object.fromEntries(D.tours.map((x) => [x.id, x]));
  const anhLon = (ma) => `anh-360/${ma}.jpg`;
  const anhNho = (ma) => `anh-360/nho/${ma}.jpg`;

  let daThu = new Set();
  try { daThu = new Set(JSON.parse(localStorage.getItem("vr-dau-an") || "[]")); } catch (e) { /* bỏ qua */ }

  // ---------- Phần tử giao diện ----------
  const el = {
    xem: $("#vr-xem"),
    tai: $(".vr-tai"),
    taiThanh: $(".vr-tai-thanh i"),
    taiSo: $(".vr-tai-so"),
    taiTen: $(".vr-tai-ten"),
    hanhTinh: $(".vr-hanh-tinh"),
    tenTour: $(".vr-ten-tour"),
    tenCanh: $(".vr-ten-canh"),
    chuCanh: $(".vr-chu-canh"),
    gioiThieu: $(".vr-gioi-thieu"),
    tuDongNhan: $(".vr-tu-dong-nhan"),
    nutNgonNgu: $("[data-nut=ngon-ngu]"),
    nutAm: $("[data-nut=am-thanh]"),
    nutNgheLai: $("[data-nut=nghe-lai]"),
    nutTuDong: $("[data-nut=tu-dong]"),
    nutConQuay: $("[data-nut=con-quay]"),
    nutChiaSe: $("[data-nut=chia-se]"),
    nutToanMan: $("[data-nut=toan-man]"),
    banDo: $(".vr-ban-do"),
    banDoSvg: $(".vr-ban-do > svg"),
    nutBanDo: $(".vr-ban-do-nut"),
    dayTour: $(".vr-day-tour"),
    dayCanh: $(".vr-day-canh"),
    dauAnSo: $(".vr-dau-an b"),
    dauAnKhung: $(".vr-dau-an"),
    minhHoa: $(".vr-minh-hoa"),
    the: $(".vr-the"),
    chiaSe: $(".vr-chia-se"),
    huyHieu: $(".vr-huy-hieu"),
    thongBao: $(".vr-thong-bao"),
    batAm: $(".vr-bat-am"),
  };

  // ---------- Tải ảnh có thanh tiến trình ----------
  const daTai = {};
  const tienDo = {};
  let dangChoAnh = null;
  function baoTienDo(ma, p) {
    tienDo[ma] = p;
    if (dangChoAnh === ma) {
      el.taiThanh.style.width = Math.round(p * 100) + "%";
      el.taiSo.textContent = Math.round(p * 100) + "%";
    }
  }
  function taiAnh(ma) {
    if (daTai[ma]) return daTai[ma];
    const url = anhLon(ma);
    daTai[ma] = (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(res.status);
        const tong = Number(res.headers.get("content-length")) || 0;
        let blob;
        if (res.body && tong) {
          const doc = res.body.getReader();
          const manh = [];
          let nhan = 0;
          for (;;) {
            const { done, value } = await doc.read();
            if (done) break;
            manh.push(value);
            nhan += value.length;
            baoTienDo(ma, Math.min(nhan / tong, 1));
          }
          blob = new Blob(manh, { type: "image/jpeg" });
        } else {
          blob = await res.blob();
        }
        baoTienDo(ma, 1);
        return URL.createObjectURL(blob);
      } catch (e) {
        baoTienDo(ma, 1);
        return url; // chạy từ ổ đĩa (file://) thì để Pannellum tự tải
      }
    })();
    return daTai[ma];
  }
  function taiTruoc(url) {
    return new Promise((r) => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = url; });
  }

  // ---------- Hiện / ẩn màn hình chờ ----------
  function hienTai(c) {
    el.tai.style.setProperty("--nen", `url("${anhNho(c.anh)}")`);
    el.taiTen.textContent = t(c.tour.ten);
    dangChoAnh = c.anh;
    baoTienDo(c.anh, tienDo[c.anh] || 0);
    el.tai.hidden = false;
    void el.tai.offsetWidth;
    el.tai.classList.add("hien");
  }
  function anTai() {
    dangChoAnh = null;
    el.tai.classList.remove("hien");
    setTimeout(() => { if (!el.tai.classList.contains("hien")) el.tai.hidden = true; }, 500);
  }

  // ---------- Biểu tượng điểm bấm ----------
  const ICON = {
    "mui-ten": `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M19 38 32 25l13 13" /><path d="M19 48 32 35l13 13" opacity=".55"/></svg>`,
    logo: `<img src="anh-360/logo-nho.png" alt="">`,
    cham: `<i></i>`,
    tin: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><text x="32" y="44" text-anchor="middle">i</text></svg>`,
    video: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M26 20v24l20-12z" class="dac"/></svg>`,
    "dau-an": `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="7" class="nen"/><rect x="12" y="12" width="40" height="40" rx="4" class="vien"/><text x="32" y="43" text-anchor="middle">印</text></svg>`,
  };

  function veDiem(div, a) {
    const { c, d } = a;
    div.dataset.loai = d.loai;
    if (d.loai === "di") {
      const dich = CANH[d.toi];
      div.innerHTML = `<span class="vr-icon">${ICON[c.tour.phongCach]}</span>
        <span class="vr-goi-y"><img src="${anhNho(dich.anh)}" alt="" loading="lazy"><b data-ten-canh="${dich.id}">${t(dich.ten)}</b></span>`;
      div.setAttribute("aria-label", t(dich.ten));
    } else if (d.loai === "tin" || d.loai === "video") {
      div.innerHTML = `<span class="vr-icon">${ICON[d.loai]}</span><span class="vr-goi-y"><b data-tieu-de="${d.hsId}">${t(d.tieuDe)}</b></span>`;
      div.setAttribute("aria-label", t(d.tieuDe));
    } else {
      div.innerHTML = `<span class="vr-icon">${ICON["dau-an"]}</span>`;
      div.setAttribute("aria-label", t(CHU.dauAn));
    }
    div.setAttribute("role", "button");
    div.tabIndex = 0;
    div.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bamDiem(c, d); } });
  }

  function cauHinhDiem(c, d) {
    return {
      id: d.hsId, pitch: d.pitch, yaw: d.yaw, type: "info",
      cssClass: `vr-diem vr-diem-${d.loai}` + (d.loai === "di" ? ` vr-kieu-${c.tour.phongCach}` : ""),
      createTooltipFunc: veDiem, createTooltipArgs: { c, d },
      clickHandlerFunc: (e, a) => bamDiem(a.c, a.d), clickHandlerArgs: { c, d },
    };
  }

  function cauHinhCanh(c, panorama) {
    return {
      type: "equirectangular",
      panorama,
      yaw: c.nhin.yaw, pitch: c.nhin.pitch, hfov: c.nhin.hfov || 100,
      hotSpots: c.diem.filter((d) => !(d.loai === "dau-an" && daThu.has(d.id))).map((d) => cauHinhDiem(c, d)),
    };
  }

  // ---------- Trình xem ----------
  let viewer = null;
  let canhHienTai = null;
  let tourHienTai = null;
  let dangChuyen = false;
  const daThem = new Set();
  let lanBamCuoi = 0;

  function choTaiXong() {
    return new Promise((r) => {
      let xong = false;
      const f = () => {
        if (xong) return;
        xong = true;
        viewer.off("load", f);
        viewer.off("error", f);
        clearTimeout(hen);
        r();
      };
      const hen = setTimeout(f, 30000);
      viewer.on("load", f);
      viewer.on("error", f);
    });
  }

  async function napCanh(c, nhin) {
    const url = await taiAnh(c.anh);
    if (!viewer) {
      viewer = pannellum.viewer(el.xem, {
        default: {
          firstScene: c.id, sceneFadeDuration: giamChuyenDong ? 0 : 900, autoLoad: true,
          showControls: false, compass: false, friction: 0.12,
          minHfov: 40, maxHfov: 120, hfov: 100, crossOrigin: "anonymous",
        },
        scenes: { [c.id]: Object.assign(cauHinhCanh(c, url), nhin) },
      });
      daThem.add(c.id);
      viewer.on("error", () => { anTai(); dangChuyen = false; });
      await choTaiXong();
    } else {
      if (!daThem.has(c.id)) { viewer.addScene(c.id, cauHinhCanh(c, url)); daThem.add(c.id); }
      const cho = choTaiXong();
      viewer.loadScene(c.id, nhin.pitch, nhin.yaw, nhin.hfov);
      await cho;
    }
    canhHienTai = c;
    capNhatChu();
    capNhatDayCanh();
    veBanDo();
    // Tải trước các cảnh kế bên cho lần bấm sau nhanh hơn
    setTimeout(() => c.diem.forEach((d) => d.loai === "di" && taiAnh(CANH[d.toi].anh)), 1200);
  }

  // Mở một tour (kèm hiệu ứng "hành tinh nhỏ" khi vào cảnh đầu)
  async function moTour(tour, canhId, { hanhTinh = true } = {}) {
    if (dangChuyen) return;
    dangChuyen = true;
    const c = CANH[canhId] || CANH[tour.canhDau];
    const doiTour = tourHienTai !== tour;
    tourHienTai = tour;
    khung.dataset.tour = tour.id;
    an(el.gioiThieu);
    dongThe();
    veDayTour();
    if (doiTour) doiAmThanh(tour);

    const coHanhTinh = hanhTinh && tour.hanhTinh && c.id === tour.canhDau && !giamChuyenDong;
    const sanSang = tienDo[c.anh] === 1 && daTai[c.anh];
    if (!sanSang) hienTai(c);

    if (coHanhTinh) {
      await Promise.all([taiTruoc(tour.hanhTinh), taiAnh(c.anh)]);
      el.hanhTinh.style.setProperty("--anh", `url("${tour.hanhTinh}")`);
      el.hanhTinh.classList.remove("bung", "hien");
      el.hanhTinh.hidden = false;
      anTai();
      void el.hanhTinh.offsetWidth;
      el.hanhTinh.classList.add("hien");
      const hen = doi(2300);
      await napCanh(c, { pitch: -90, yaw: c.nhin.yaw - 140, hfov: 120 });
      await hen;
      el.hanhTinh.classList.add("bung");
      viewer.lookAt(c.nhin.pitch, c.nhin.yaw, c.nhin.hfov || 100, 2400);
      await doi(1300);
      el.hanhTinh.hidden = true;
      el.hanhTinh.classList.remove("hien", "bung");
      await doi(900);
    } else {
      await napCanh(c, c.nhin);
      anTai();
    }
    dangChuyen = false;
    if (doiTour) hienGioiThieu(tour);
    phatAmThanh(true);
  }

  // Đi sang cảnh khác: lướt về phía điểm bấm, mờ dần rồi hiện cảnh mới
  async function denCanh(id, tuDiem) {
    const c = CANH[id];
    if (!c || dangChuyen || c === canhHienTai) return;
    if (!tourHienTai || c.tour !== tourHienTai) return moTour(c.tour, id, { hanhTinh: c.id === c.tour.canhDau });
    dangChuyen = true;
    dongThe();
    const hua = taiAnh(c.anh);
    if (tuDiem && viewer && !giamChuyenDong) {
      khung.classList.add("dang-chuyen");
      await Promise.race([
        new Promise((r) => viewer.lookAt(tuDiem.pitch, tuDiem.yaw, Math.max(viewer.getHfov() - 40, 45), 750, r)),
        doi(950),
      ]);
    }
    let daHienTai = false;
    const henTai = setTimeout(() => { daHienTai = true; hienTai(c); }, 350);
    await hua;
    clearTimeout(henTai);
    await napCanh(c, c.nhin);
    if (daHienTai) anTai();
    khung.classList.remove("dang-chuyen");
    dangChuyen = false;
  }

  function bamDiem(c, d) {
    const now = Date.now();
    if (now - lanBamCuoi < 400) return;
    lanBamCuoi = now;
    if (d.loai === "di") denCanh(d.toi, d);
    else if (d.loai === "tin" || d.loai === "video") moThe(d);
    else if (d.loai === "dau-an") thuDauAn(c, d);
  }

  // ---------- Chữ trên khung ----------
  function capNhatChu() {
    if (!canhHienTai) return;
    el.tenTour.textContent = t(canhHienTai.tour.ten);
    el.tenCanh.textContent = t(canhHienTai.ten);
    el.chuCanh.textContent = t(canhHienTai.chu);
    el.tenCanh.parentElement.classList.remove("moi");
    void el.tenCanh.offsetWidth;
    el.tenCanh.parentElement.classList.add("moi");
  }

  function hienGioiThieu(tour) {
    el.gioiThieu.querySelector("h3").textContent = t(tour.ten);
    el.gioiThieu.querySelector("p").textContent = t(tour.gioiThieu);
    el.gioiThieu.querySelector(".vr-goi-y-game").textContent = daThu.size < DAU_AN.length ? t(CHU.goiYGame) : "";
    el.gioiThieu.querySelector("button").textContent = t(CHU.batDau);
    hien(el.gioiThieu);
    clearTimeout(hienGioiThieu.hen);
    hienGioiThieu.hen = setTimeout(() => an(el.gioiThieu), 9000);
  }
  el.gioiThieu.querySelector("button").addEventListener("click", () => an(el.gioiThieu));

  function hien(x) { x.hidden = false; void x.offsetWidth; x.classList.add("hien"); }
  function an(x) {
    if (x.hidden) return;
    x.classList.remove("hien");
    setTimeout(() => { if (!x.classList.contains("hien")) x.hidden = true; }, 350);
  }

  // ---------- Dãy tour & dãy cảnh ----------
  function veDayTour() {
    el.dayTour.innerHTML = "";
    D.tours.forEach((tour) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = t(tour.ten);
      b.className = tour === tourHienTai ? "dang-chon" : "";
      b.dataset.kieu = tour.id;
      b.addEventListener("click", () => { if (tour !== tourHienTai) moTour(tour); });
      el.dayTour.appendChild(b);
    });
  }
  function capNhatDayCanh() {
    if (!tourHienTai) return;
    if (el.dayCanh.dataset.tour !== tourHienTai.id) {
      el.dayCanh.dataset.tour = tourHienTai.id;
      el.dayCanh.innerHTML = "";
      tourHienTai.canh.forEach((c, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.canh = c.id;
        b.innerHTML = `<img src="${anhNho(c.anh)}" alt="" loading="lazy"><span><em>${i + 1}</em> <b data-ten-canh="${c.id}">${t(c.ten)}</b></span>`;
        b.addEventListener("click", () => denCanh(c.id));
        el.dayCanh.appendChild(b);
      });
    }
    el.dayCanh.querySelectorAll("button").forEach((b) => {
      const chon = b.dataset.canh === canhHienTai.id;
      b.classList.toggle("dang-chon", chon);
      if (chon) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      if (chon && el.dayCanh.scrollWidth > el.dayCanh.clientWidth) {
        el.dayCanh.scrollTo({ left: b.offsetLeft - el.dayCanh.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
      }
    });
  }

  // ---------- Sơ đồ mini ----------
  const SVG = "http://www.w3.org/2000/svg";
  let nonNhin = null;
  function veBanDo() {
    const svg = el.banDoSvg;
    const tour = tourHienTai;
    if (!tour) return;
    if (svg.dataset.tour !== tour.id) {
      svg.dataset.tour = tour.id;
      svg.innerHTML = "";
      const net = new Set();
      const gNet = document.createElementNS(SVG, "g");
      gNet.setAttribute("class", "net");
      tour.canh.forEach((c) => c.diem.forEach((d) => {
        if (d.loai !== "di") return;
        const khoa = [c.id, d.toi].sort().join("|");
        if (net.has(khoa) || !CANH[d.toi] || CANH[d.toi].tour !== tour) return;
        net.add(khoa);
        const [x1, y1] = c.banDo, [x2, y2] = CANH[d.toi].banDo;
        const l = document.createElementNS(SVG, "line");
        Object.entries({ x1, y1, x2, y2 }).forEach(([k, v]) => l.setAttribute(k, v));
        gNet.appendChild(l);
      }));
      svg.appendChild(gNet);
      nonNhin = document.createElementNS(SVG, "path");
      nonNhin.setAttribute("class", "non");
      svg.appendChild(nonNhin);
      tour.canh.forEach((c, i) => {
        const g = document.createElementNS(SVG, "g");
        g.setAttribute("class", "nut");
        g.dataset.canh = c.id;
        g.setAttribute("transform", `translate(${c.banDo[0]} ${c.banDo[1]})`);
        g.innerHTML = `<circle r="7"/><text y="3.2" text-anchor="middle">${i + 1}</text><title>${t(c.ten)}</title>`;
        g.addEventListener("click", () => denCanh(c.id));
        svg.appendChild(g);
      });
    }
    svg.querySelectorAll(".nut").forEach((g) => g.classList.toggle("dang-o", canhHienTai && g.dataset.canh === canhHienTai.id));
  }
  function veNon() {
    if (!viewer || !canhHienTai || !nonNhin || el.banDo.classList.contains("thu-gon")) return;
    const [x, y] = canhHienTai.banDo;
    const yaw = viewer.getYaw();
    const nua = Math.min(viewer.getHfov(), 120) / 2;
    const r = 20;
    const a1 = ((yaw - nua - 90) * Math.PI) / 180;
    const a2 = ((yaw + nua - 90) * Math.PI) / 180;
    nonNhin.setAttribute("d", `M${x} ${y} L${x + r * Math.cos(a1)} ${y + r * Math.sin(a1)} A${r} ${r} 0 0 1 ${x + r * Math.cos(a2)} ${y + r * Math.sin(a2)} Z`);
  }
  el.nutBanDo.addEventListener("click", () => {
    el.banDo.classList.toggle("thu-gon");
    el.nutBanDo.setAttribute("aria-expanded", !el.banDo.classList.contains("thu-gon"));
  });
  if (window.matchMedia("(max-width: 720px)").matches) el.banDo.classList.add("thu-gon");

  // ---------- Khung thông tin / video ----------
  function moThe(d) {
    const the = el.the;
    the.querySelector("h3").textContent = t(d.tieuDe);
    the.querySelector("p").textContent = t(d.noiDung);
    const img = the.querySelector("img");
    const vid = the.querySelector("video");
    if (d.loai === "video") {
      img.hidden = true;
      vid.hidden = false;
      vid.poster = d.anh || "";
      if (!vid.src.endsWith(d.video)) vid.src = d.video;
    } else {
      vid.pause();
      vid.hidden = true;
      img.hidden = !d.anh;
      if (d.anh) img.src = d.anh;
    }
    the.querySelector(".vr-dong").setAttribute("aria-label", t(CHU.dong));
    hien(the);
  }
  function dongThe() {
    const vid = el.the.querySelector("video");
    if (!vid.paused) vid.pause();
    an(el.the);
  }
  el.the.querySelector(".vr-dong").addEventListener("click", dongThe);
  const videoThe = el.the.querySelector("video");
  videoThe.addEventListener("play", () => tamDungAm(true));
  videoThe.addEventListener("pause", () => tamDungAm(false));

  // ---------- Âm thanh ----------
  const amThanh = {};
  let tatTieng = localStorage.getItem("vr-tat-tieng") === "1";
  let audio = null;
  let biChan = false;
  let dangTamDung = false;

  function layAudio(tour) {
    if (!tour.amThanh) return null;
    if (!amThanh[tour.id]) {
      const a = new Audio(tour.amThanh.file);
      a.preload = "none";
      a.loop = tour.amThanh.loai !== "giong-doc";
      a.addEventListener("ended", capNhatNutAm);
      a.addEventListener("play", capNhatNutAm);
      a.addEventListener("pause", capNhatNutAm);
      amThanh[tour.id] = a;
    }
    return amThanh[tour.id];
  }
  function chinhAm(a, toi, ms, xong) {
    clearInterval(a._hen);
    const tu = a.volume;
    const bd = performance.now();
    a._hen = setInterval(() => {
      const p = Math.min((performance.now() - bd) / ms, 1);
      try { a.volume = tu + (toi - tu) * p; } catch (e) { /* iOS không cho chỉnh âm lượng */ }
      if (p >= 1) { clearInterval(a._hen); xong && xong(); }
    }, 40);
  }
  function doiAmThanh(tour) {
    if (audio) { const cu = audio; chinhAm(cu, 0, 700, () => cu.pause()); }
    audio = layAudio(tour);
    if (audio && tour.amThanh.loai === "giong-doc") audio.currentTime = 0;
    capNhatNutAm();
  }
  function phatAmThanh(tuDau) {
    if (!audio || tatTieng || !hienThi || dangTamDung) return capNhatNutAm();
    const muc = tourHienTai.amThanh.amLuong;
    if (tuDau === true && tourHienTai.amThanh.loai === "giong-doc" && audio.ended) audio.currentTime = 0;
    if (!audio.paused) return;
    if (tourHienTai.amThanh.loai === "giong-doc" && audio.ended) return capNhatNutAm();
    try { audio.volume = 0; } catch (e) { /* bỏ qua */ }
    const p = audio.play();
    if (p && p.then) {
      p.then(() => { biChan = false; an(el.batAm); chinhAm(audio, muc, 1200); })
        .catch(() => { biChan = true; hien(el.batAm); capNhatNutAm(); });
    }
  }
  function dungAmThanh() {
    if (audio && !audio.paused) { const a = audio; chinhAm(a, 0, 500, () => a.pause()); }
  }
  function tamDungAm(co) {
    dangTamDung = co;
    if (co) dungAmThanh(); else phatAmThanh();
  }
  function capNhatNutAm() {
    el.nutAm.classList.toggle("tat", tatTieng);
    el.nutAm.setAttribute("aria-pressed", String(!tatTieng));
    const laGiong = tourHienTai && tourHienTai.amThanh && tourHienTai.amThanh.loai === "giong-doc";
    el.nutNgheLai.hidden = !laGiong;
  }
  el.nutAm.addEventListener("click", () => {
    tatTieng = !tatTieng;
    localStorage.setItem("vr-tat-tieng", tatTieng ? "1" : "0");
    if (tatTieng) dungAmThanh(); else phatAmThanh();
    capNhatNutAm();
  });
  el.nutNgheLai.addEventListener("click", () => {
    if (!audio) return;
    tatTieng = false;
    localStorage.setItem("vr-tat-tieng", "0");
    audio.currentTime = 0;
    if (audio.paused) phatAmThanh();
    capNhatNutAm();
  });
  // Trình duyệt chặn tự phát âm thanh: lần chạm đầu tiên sẽ bật lại
  document.addEventListener("pointerdown", () => { if (biChan) { biChan = false; phatAmThanh(); } }, true);
  el.batAm.addEventListener("click", () => { biChan = false; tatTieng = false; phatAmThanh(); });

  // ---------- Tự động dẫn tour ----------
  let tuDongBat = localStorage.getItem("vr-tu-dong") !== "tat";
  let dangTuDong = false;
  let xoay = false;
  let henCanh = null;
  let lanChamCuoi = Date.now();
  let lanDau = true;
  let hienThi = false;

  function chamVao() {
    lanChamCuoi = Date.now();
    lanDau = false;
    if (dangTuDong) dungTuDong();
  }
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => khung.addEventListener(ev, chamVao, { capture: true, passive: true }));

  // Cuộn chuột: chỉ phóng to ảnh sau khi người xem đã bấm vào khung, nếu không thì cuộn trang bình thường
  let choCuon = false;
  khung.addEventListener("pointerdown", () => { choCuon = true; }, true);
  khung.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") choCuon = false; });
  ["mousewheel", "DOMMouseScroll", "wheel"].forEach((ev) => khung.addEventListener(ev, (e) => {
    if (choCuon || dangToanMan()) { if (ev === "wheel") chamVao(); return; }
    if (el.xem.contains(e.target)) e.stopPropagation();
  }, { capture: true }));

  function coHopMo() {
    return !el.the.hidden || !el.chiaSe.hidden || !el.huyHieu.hidden;
  }
  function batDauTuDong() {
    if (dangTuDong || !viewer) return;
    dangTuDong = true;
    khung.classList.add("tu-dong");
    hien(el.tuDongNhan);
    el.nutTuDong.setAttribute("aria-pressed", "true");
    xoay = !giamChuyenDong;
    clearTimeout(henCanh);
    henCanh = setTimeout(canhTiep, D.tuDong.moiCanh * 1000);
  }
  function dungTuDong() {
    dangTuDong = false;
    clearTimeout(henCanh);
    khung.classList.remove("tu-dong");
    an(el.tuDongNhan);
    el.nutTuDong.setAttribute("aria-pressed", "false");
    xoay = false;
  }
  async function canhTiep() {
    if (!dangTuDong || !canhHienTai) return;
    if (dangChuyen || coHopMo()) { henCanh = setTimeout(canhTiep, 3000); return; }
    const ds = tourHienTai.canh;
    const i = ds.indexOf(canhHienTai);
    xoay = false;
    if (i < ds.length - 1) {
      const tiep = ds[i + 1];
      const diem = canhHienTai.diem.find((d) => d.loai === "di" && d.toi === tiep.id);
      await denCanh(tiep.id, diem);
    } else {
      const tourTiep = D.tours[(tourHienTai.chiSo + 1) % D.tours.length];
      await moTour(tourTiep);
    }
    if (!dangTuDong) return;
    xoay = !giamChuyenDong;
    henCanh = setTimeout(canhTiep, D.tuDong.moiCanh * 1000);
  }
  setInterval(() => {
    if (!tuDongBat || dangTuDong || dangChuyen || !viewer || !hienThi || document.hidden || coHopMo()) return;
    const cho = (lanDau ? D.tuDong.lanDau : D.tuDong.sauKhiCham) * 1000;
    if (Date.now() - lanChamCuoi >= cho) batDauTuDong();
  }, 1000);
  el.nutTuDong.addEventListener("click", () => {
    tuDongBat = !tuDongBat;
    localStorage.setItem("vr-tu-dong", tuDongBat ? "bat" : "tat");
    el.nutTuDong.classList.toggle("bat", tuDongBat);
    if (tuDongBat) batDauTuDong(); else dungTuDong();
  });
  el.nutTuDong.classList.toggle("bat", tuDongBat);

  // ---------- Trò chơi "Săn dấu ấn di sản" ----------
  function capNhatDauAn() {
    el.dauAnSo.textContent = `${daThu.size}/${DAU_AN.length}`;
    el.dauAnKhung.classList.toggle("du", daThu.size >= DAU_AN.length);
  }
  let henThongBao;
  function thongBao(tieuDe, chu) {
    el.thongBao.querySelector("b").textContent = tieuDe;
    el.thongBao.querySelector("span").textContent = chu;
    hien(el.thongBao);
    clearTimeout(henThongBao);
    henThongBao = setTimeout(() => an(el.thongBao), 5000);
  }
  function thuDauAn(c, d) {
    if (daThu.has(d.id)) return;
    daThu.add(d.id);
    localStorage.setItem("vr-dau-an", JSON.stringify([...daThu]));
    viewer.removeHotSpot(d.hsId);
    capNhatDauAn();
    el.dauAnKhung.classList.remove("nay");
    void el.dauAnKhung.offsetWidth;
    el.dauAnKhung.classList.add("nay");
    thongBao(t(CHU.timThay) + ` (${daThu.size}/${DAU_AN.length})`, t(d.noiDung));
    if (daThu.size >= DAU_AN.length) setTimeout(moHuyHieu, 1600);
  }
  el.dauAnKhung.addEventListener("click", () => {
    if (daThu.size >= DAU_AN.length) moHuyHieu();
    else thongBao(`${t(CHU.dauAn)}: ${daThu.size}/${DAU_AN.length}`, t(CHU.goiYGame));
  });
  function moHuyHieu() {
    el.huyHieu.querySelector("h3").textContent = t(CHU.huyHieu);
    el.huyHieu.querySelector("p").textContent = t(CHU.huyHieuChu);
    el.huyHieu.querySelector("[data-nut=trac-nghiem]").textContent = t(CHU.lamTracNghiem);
    el.huyHieu.querySelector("[data-nut=choi-lai]").textContent = t(CHU.choiLai);
    hien(el.huyHieu);
  }
  el.huyHieu.querySelector("[data-nut=trac-nghiem]").addEventListener("click", () => {
    an(el.huyHieu);
    thoatToanMan();
    document.getElementById("hoc-tap").scrollIntoView({ behavior: "smooth" });
  });
  el.huyHieu.querySelector("[data-nut=choi-lai]").addEventListener("click", () => {
    an(el.huyHieu);
    DAU_AN.forEach((d) => {
      if (!daThu.has(d.id)) return;
      const c = Object.values(CANH).find((x) => x.diem.includes(d));
      if (daThem.has(c.id)) viewer.addHotSpot(cauHinhDiem(c, d), c.id);
    });
    daThu.clear();
    localStorage.removeItem("vr-dau-an");
    capNhatDauAn();
  });
  el.huyHieu.querySelector(".vr-dong").addEventListener("click", () => an(el.huyHieu));

  // ---------- Chia sẻ & mã QR ----------
  function linkCanh(c) { return D.tenMien + "#360-" + c.id; }
  el.nutChiaSe.addEventListener("click", () => {
    if (!canhHienTai) return;
    const link = linkCanh(canhHienTai);
    const khungQR = el.chiaSe.querySelector(".vr-qr");
    if (window.qrcode) {
      const qr = qrcode(0, "M");
      qr.addData(link);
      qr.make();
      khungQR.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
      const svg = khungQR.querySelector("svg");
      const tai = el.chiaSe.querySelector("[data-nut=tai-qr]");
      tai.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.outerHTML);
      tai.download = `qr-360-${canhHienTai.id}.svg`;
      tai.textContent = t(CHU.taiQR);
    }
    el.chiaSe.querySelector("h3").textContent = `${t(canhHienTai.tour.ten)} · ${t(canhHienTai.ten)}`;
    el.chiaSe.querySelector("p").textContent = t(CHU.quetQR);
    el.chiaSe.querySelector("input").value = link;
    el.chiaSe.querySelector("[data-nut=sao-chep]").textContent = t(CHU.saoChep);
    hien(el.chiaSe);
  });
  el.chiaSe.querySelector("[data-nut=sao-chep]").addEventListener("click", async (e) => {
    const o = el.chiaSe.querySelector("input");
    try { await navigator.clipboard.writeText(o.value); } catch (err) { o.select(); document.execCommand("copy"); }
    e.target.textContent = t(CHU.daSaoChep);
  });
  el.chiaSe.querySelector(".vr-dong").addEventListener("click", () => an(el.chiaSe));

  // ---------- Toàn màn hình ----------
  function dangToanMan() { return document.fullscreenElement === khung || document.webkitFullscreenElement === khung || khung.classList.contains("gia-toan-man"); }
  function giaToanMan(bat) {
    khung.classList.toggle("gia-toan-man", bat);
    document.documentElement.classList.toggle("vr-khoa-cuon", bat);
    setTimeout(() => viewer && viewer.resize(), 50);
  }
  function thoatToanMan() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    else if (khung.classList.contains("gia-toan-man")) giaToanMan(false);
  }
  el.nutToanMan.addEventListener("click", () => {
    if (dangToanMan()) return thoatToanMan();
    if (khung.requestFullscreen) khung.requestFullscreen().catch(() => giaToanMan(true));
    else if (khung.webkitRequestFullscreen) khung.webkitRequestFullscreen();
    else giaToanMan(true);
  });
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => {
    khung.classList.toggle("toan-man", dangToanMan());
    setTimeout(() => viewer && viewer.resize(), 80);
  }));
  if ("ResizeObserver" in window) new ResizeObserver(() => viewer && viewer.resize()).observe(khung);

  // ---------- Xoay theo điện thoại ----------
  if (!camUng || !("DeviceOrientationEvent" in window)) el.nutConQuay.hidden = true;
  el.nutConQuay.addEventListener("click", () => {
    if (!viewer) return;
    if (viewer.isOrientationActive()) { viewer.stopOrientation(); el.nutConQuay.setAttribute("aria-pressed", "false"); }
    else { viewer.startOrientation(); el.nutConQuay.setAttribute("aria-pressed", "true"); }
  });

  // ---------- Đổi ngôn ngữ ----------
  function apDungNgonNgu() {
    el.nutNgonNgu.textContent = NHAN_NN[nn];
    const nhan = { "ngon-ngu": "ngonNgu", "am-thanh": "amThanh", "nghe-lai": "ngheLai", "tu-dong": "nutTuDong", "con-quay": "conQuay", "chia-se": "chiaSe", "toan-man": "toanMan" };
    Object.entries(nhan).forEach(([k, v]) => {
      const b = $(`[data-nut=${k}]`);
      b.title = t(CHU[v]);
      b.setAttribute("aria-label", t(CHU[v]));
    });
    el.tuDongNhan.textContent = t(CHU.tuDong);
    el.nutBanDo.querySelector("span").textContent = t(CHU.banDo);
    el.dauAnKhung.title = t(CHU.dauAn);
    el.dauAnKhung.querySelector("span").textContent = t(CHU.dauAn);
    el.minhHoa.textContent = t(CHU.minhHoa);
    el.batAm.textContent = "🔊 " + t(CHU.batAm);
    $(".vr-tai-chu").textContent = t(CHU.dangTai);
    khung.querySelectorAll("[data-ten-canh]").forEach((x) => { x.textContent = t(CANH[x.dataset.tenCanh].ten); });
    khung.querySelectorAll("[data-tieu-de]").forEach((x) => {
      const [cid, i] = x.dataset.tieuDe.split("__");
      x.textContent = t(CANH[cid].diem[+i].tieuDe);
    });
    if (el.banDoSvg.dataset.tour) { el.banDoSvg.dataset.tour = ""; veBanDo(); }
    veDayTour();
    capNhatChu();
    if (!el.gioiThieu.hidden && tourHienTai) hienGioiThieu(tourHienTai);
    if (!el.the.hidden) an(el.the);
  }
  el.nutNgonNgu.addEventListener("click", () => {
    nn = NGON_NGU[(NGON_NGU.indexOf(nn) + 1) % NGON_NGU.length];
    localStorage.setItem("vr-ngon-ngu", nn);
    apDungNgonNgu();
  });

  // ---------- Link riêng cho từng cảnh: #360-<mã cảnh> ----------
  function canhTuLink() {
    const m = location.hash.match(/^#360-(.+)$/);
    return m && CANH[decodeURIComponent(m[1])] ? CANH[decodeURIComponent(m[1])] : null;
  }
  function moTuLink() {
    const c = canhTuLink();
    if (!c) return false;
    khung.scrollIntoView({ behavior: "smooth", block: "center" });
    lanChamCuoi = Date.now();
    lanDau = false;
    if (dangTuDong) dungTuDong();
    if (viewer) denCanh(c.id); else khoiDong(c);
    return true;
  }
  window.addEventListener("hashchange", moTuLink);

  // ---------- Khởi động khi người xem cuộn tới ----------
  let daKhoiDong = false;
  function khoiDong(c) {
    if (daKhoiDong) return;
    daKhoiDong = true;
    lanChamCuoi = Date.now();
    const tour = c ? c.tour : D.tours[0];
    moTour(tour, c ? c.id : tour.canhDau, { hanhTinh: !c || c.id === tour.canhDau });
  }
  let lanKhungCuoi = performance.now();
  function vongLap(now) {
    const dt = Math.min((now - lanKhungCuoi) / 1000, 0.1);
    lanKhungCuoi = now;
    if (xoay && viewer && !dangChuyen && hienThi) viewer.setYaw(viewer.getYaw() + D.tuDong.tocDoXoay * dt, false);
    if (hienThi) veNon();
    requestAnimationFrame(vongLap);
  }
  new IntersectionObserver((ds) => {
    const e = ds[ds.length - 1];
    const truoc = hienThi;
    hienThi = e.intersectionRatio >= 0.35 || dangToanMan();
    if (hienThi && !daKhoiDong) khoiDong(canhTuLink());
    if (truoc && !hienThi) { if (dangTuDong) dungTuDong(); dungAmThanh(); }
    if (!truoc && hienThi && daKhoiDong && !dangChuyen) phatAmThanh();
  }, { threshold: [0, 0.35, 0.6] }).observe(khung);
  document.addEventListener("visibilitychange", () => { if (document.hidden) dungAmThanh(); else if (hienThi) phatAmThanh(); });

  D._xem = () => viewer; // để kiểm tra lỗi trong bảng điều khiển trình duyệt

  // ---------- Bắt đầu ----------
  el.minhHoa.hidden = !D.anhMinhHoa;
  capNhatDauAn();
  capNhatNutAm();
  apDungNgonNgu();
  veDayTour();
  requestAnimationFrame(vongLap);
  if (canhTuLink()) moTuLink();
})();
