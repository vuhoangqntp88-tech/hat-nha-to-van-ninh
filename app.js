// Đường link phiếu góp ý (Google Forms). Để trống thì nút tương ứng không hiện.
const LINK_GOP_Y = {
  hocSinh: "",   // Phiếu khảo sát học sinh
  duKhach: "",   // Phiếu đánh giá dành cho du khách, người dân
};

const ANH = [
  { ten: "dinh-hat-trong-chau", nhom: "dinh", chu: "Biểu diễn hát cửa đình trong không gian đình Vạn Ninh." },
  { ten: "dinh-mua-den", nhom: "dinh", chu: "Múa đèn (dâng nến) trước hương án đình Vạn Ninh." },
  { ten: "lop-truyen-day-1", nhom: "truyen-day", chu: "Lễ bế mạc Lớp truyền dạy Hát nhà tơ (Hát cửa đình) năm 2026, ngày 22/8/2026." },
  { ten: "hs-trong-chau", nhom: "truyen-day", chu: "Học sinh nhỏ tuổi tập đánh trống." },
  { ten: "hoc-vien-1", nhom: "truyen-day", chu: "Học viên lớp truyền dạy năm 2026." },
  { ten: "hoc-vien-2", nhom: "truyen-day", chu: "Học viên lớp truyền dạy năm 2026." },
  { ten: "mua-khan", nhom: "truyen-day", chu: "Tiết mục múa của học viên tại lễ bế mạc." },
  { ten: "mua-dang-hoa-1", nhom: "truyen-day", chu: "Tiết mục múa dâng hoa." },
  { ten: "mua-dang-hoa-2", nhom: "truyen-day", chu: "Tiết mục múa dâng hoa." },
  { ten: "mua-hoa-sen-1", nhom: "truyen-day", chu: "Tiết mục múa với đèn hoa sen." },
  { ten: "mua-hoa-sen-2", nhom: "truyen-day", chu: "Tiết mục múa với đèn hoa sen." },
  { ten: "mua-hoa-sen-3", nhom: "truyen-day", chu: "Tiết mục múa với đèn hoa sen." },
  { ten: "luu-niem-be-mac", nhom: "truyen-day", chu: "Chụp ảnh lưu niệm tại lễ bế mạc lớp truyền dạy." },
  { ten: "hoi-nghi-clb", nhom: "clb", chu: "Hội nghị ra mắt các CLB thực hành di sản văn hóa phi vật thể, ngày 23/11/2026." },
  { ten: "trao-quyet-dinh-clb", nhom: "clb", chu: "Trao quyết định thành lập các CLB thực hành di sản văn hóa phi vật thể." },
];

const CAU_HOI = [
  { hoi: "Hát nhà tơ (Hát cửa đình) ở Quảng Ninh được ghi danh vào Danh mục di sản văn hóa phi vật thể quốc gia năm nào?",
    chon: ["2009", "2015", "2020", "2025"], dung: 1,
    giai: "Quyết định số 1877/QĐ-BVHTTDL ngày 08/6/2015 của Bộ trưởng Bộ Văn hóa, Thể thao và Du lịch." },
  { hoi: "Hát nhà tơ – hát, múa cửa đình bắt nguồn từ loại hình nghệ thuật nào?",
    chon: ["Chèo", "Ca trù", "Quan họ", "Hát xoan"], dung: 1,
    giai: "Loại hình này bắt nguồn từ ca trù Việt Nam." },
  { hoi: "Không gian diễn xướng truyền thống của hát nhà tơ – hát, múa cửa đình là gì?",
    chon: ["Sân khấu nhà hát", "Đình làng trong ngày hội đầu xuân", "Chợ phiên", "Trên thuyền đánh cá"], dung: 1,
    giai: "Hát nhà tơ – hát, múa cửa đình chỉ diễn ra tại đình làng trong ngày hội đầu xuân." },
  { hoi: "Lễ hội đình Vạn Ninh được tổ chức vào thời gian nào?",
    chon: ["Ngày 10 – 11 tháng Giêng âm lịch", "Rằm tháng Bảy", "30 tháng Giêng – mùng 2 tháng Hai âm lịch", "Mùng 1 Tết"], dung: 0,
    giai: "Lễ hội đình Vạn Ninh diễn ra ngày 10 – 11 tháng Giêng âm lịch. Ngày 30 tháng Giêng – mùng 2 tháng Hai là Lễ hội Đền Xã Tắc." },
  { hoi: "Điệu múa nào dùng để tiễn thần?",
    chon: ["Múa rước thần", "Múa dâng hương", "Múa dâng hoa", "Múa đèn (dâng nến)"], dung: 3,
    giai: "Trình tự: múa rước thần (đón thần) – múa dâng hương – múa dâng hoa (mừng thần) – múa đèn (tiễn thần)." },
  { hoi: "Múa dâng hương trong hát cửa đình Vạn Ninh có mấy bài?",
    chon: ["1 bài", "2 bài", "3 bài", "4 bài"], dung: 1,
    giai: "Theo Nghệ nhân ưu tú Lê Thị Lộc, múa dâng hương có hai bài." },
  { hoi: "Tên nào sau đây KHÔNG phải một giọng trong hát nhà tơ – hát, múa cửa đình?",
    chon: ["Thét nhạc", "Phú", "Hãm", "Lý"], dung: 3,
    giai: "Các giọng gồm: thét nhạc, thả, phú, ca trù, hãm và nhị." },
  { hoi: "Đình Vạn Ninh được xây dựng vào khoảng thời gian nào?",
    chon: ["Cuối thế kỷ XIII – đầu thế kỷ XIV", "Cuối thế kỷ XVII – đầu thế kỷ XVIII", "Thế kỷ XIX", "Đầu thế kỷ XX"], dung: 1,
    giai: "Đình Vạn Ninh được dựng khoảng cuối thế kỷ XVII – đầu thế kỷ XVIII. Cuối thế kỷ XIII – đầu XIV là niên đại của Đền Xã Tắc." },
  { hoi: "Đền Xã Tắc được xếp hạng Di tích lịch sử quốc gia năm nào?",
    chon: ["2005", "2015", "2020", "2023"], dung: 2,
    giai: "Năm 2005 đền được xếp hạng di tích cấp tỉnh; năm 2020 được xếp hạng Di tích lịch sử quốc gia." },
  { hoi: "Phường Móng Cái 2 được thành lập trên cơ sở những đơn vị nào?",
    chon: ["Phường Ninh Dương, phường Ka Long và xã Vạn Ninh", "Phường Trà Cổ, phường Bình Ngọc và xã Hải Tiến", "Phường Hải Yên, xã Hải Xuân và xã Hải Đông", "Phường Hải Hòa, xã Hải Sơn và xã Bắc Sơn"], dung: 0,
    giai: "Phường Móng Cái 2 có diện tích trên 72,9 km², dân số gần 29.200 người." },
  { hoi: "Theo Báo Quảng Ninh (12/2026), câu lạc bộ hát nhà tơ – hát, múa cửa đình đã truyền dạy cho bao nhiêu học sinh trên địa bàn?",
    chon: ["43", "86", "186", "286"], dung: 2,
    giai: "Câu lạc bộ đã truyền dạy 186 học sinh trên địa bàn, mở 2 đợt truyền dạy cho 26 học viên tại xã đảo Cái Chiên và 29 lần tham gia ngoại khóa tại trường học." },
  { hoi: "Ngày 23/11 hằng năm là ngày gì?",
    chon: ["Ngày Nhà giáo Việt Nam", "Ngày Di sản văn hóa Việt Nam", "Ngày Văn hóa các dân tộc Việt Nam", "Ngày Du lịch Việt Nam"], dung: 1,
    giai: "Ngày 23/11/2026, nhân Ngày Di sản văn hóa Việt Nam, phường Móng Cái 2 ra mắt các CLB thực hành di sản văn hóa phi vật thể." },
];

// Menu trên điện thoại
const nutMenu = document.querySelector(".nut-menu");
const menu = document.getElementById("menu");
nutMenu.addEventListener("click", () => {
  const mo = menu.classList.toggle("mo");
  nutMenu.setAttribute("aria-expanded", mo);
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { menu.classList.remove("mo"); nutMenu.setAttribute("aria-expanded", false); }
});

// Thư viện ảnh
const luoi = document.getElementById("luoi-anh");
const hop = document.getElementById("hop-anh");
let dangXem = [];
let viTri = 0;

function veLuoi(nhom) {
  dangXem = ANH.filter((a) => nhom === "tat-ca" || a.nhom === nhom);
  luoi.innerHTML = "";
  dangXem.forEach((a, i) => {
    const nut = document.createElement("button");
    nut.setAttribute("aria-label", "Xem ảnh lớn: " + a.chu);
    nut.innerHTML = `<img src="anh/nho/${a.ten}.jpg" alt="${a.chu}" loading="lazy">`;
    nut.addEventListener("click", () => moAnh(i));
    luoi.appendChild(nut);
  });
}

function moAnh(i) {
  viTri = (i + dangXem.length) % dangXem.length;
  const a = dangXem[viTri];
  hop.querySelector("img").src = `anh/${a.ten}.jpg`;
  hop.querySelector("img").alt = a.chu;
  hop.querySelector("figcaption").textContent = a.chu;
  if (!hop.open) hop.showModal();
}

document.querySelectorAll(".bo-loc button").forEach((nut) => {
  nut.addEventListener("click", () => {
    document.querySelector(".bo-loc .dang-chon").classList.remove("dang-chon");
    nut.classList.add("dang-chon");
    veLuoi(nut.dataset.nhom);
  });
});
hop.querySelector(".dong").addEventListener("click", () => hop.close());
hop.querySelector(".lui").addEventListener("click", () => moAnh(viTri - 1));
hop.querySelector(".toi").addEventListener("click", () => moAnh(viTri + 1));
hop.addEventListener("click", (e) => { if (e.target === hop) hop.close(); });
hop.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") moAnh(viTri - 1);
  if (e.key === "ArrowRight") moAnh(viTri + 1);
});
veLuoi("tat-ca");

// Trắc nghiệm
const khungTN = document.getElementById("trac-nghiem");
let cau = 0;
let diem = 0;

function veCau() {
  if (cau >= CAU_HOI.length) return veKetQua();
  const c = CAU_HOI[cau];
  khungTN.innerHTML = `
    <p class="tien-do">Câu ${cau + 1} / ${CAU_HOI.length}</p>
    <div class="thanh"><i style="width:${(cau / CAU_HOI.length) * 100}%"></i></div>
    <h3>${c.hoi}</h3>
    <div class="lua-chon">${c.chon.map((t, i) => `<button data-i="${i}">${"ABCD"[i]}. ${t}</button>`).join("")}</div>
    <div class="phan-hoi"></div>`;
  khungTN.querySelectorAll(".lua-chon button").forEach((nut) => nut.addEventListener("click", () => traLoi(+nut.dataset.i)));
}

function traLoi(i) {
  const c = CAU_HOI[cau];
  const cacNut = khungTN.querySelectorAll(".lua-chon button");
  cacNut.forEach((n) => (n.disabled = true));
  cacNut[c.dung].classList.add("dung");
  if (i === c.dung) diem++;
  else cacNut[i].classList.add("sai");
  khungTN.querySelector(".phan-hoi").innerHTML = `
    <p class="giai-thich"><b>${i === c.dung ? "Chính xác!" : "Chưa đúng."}</b> ${c.giai}</p>
    <button class="nut nut-nho">${cau + 1 < CAU_HOI.length ? "Câu tiếp theo" : "Xem kết quả"}</button>`;
  const tiep = khungTN.querySelector(".phan-hoi .nut");
  tiep.addEventListener("click", () => { cau++; veCau(); });
  tiep.focus();
}

function veKetQua() {
  const nhanXet = diem >= 10 ? "Xuất sắc! Bạn đã là “đại sứ di sản” của Vạn Ninh."
    : diem >= 7 ? "Rất tốt! Hãy xem lại các mục còn sai để nắm chắc hơn."
    : "Hãy khám phá lại các mục Di sản, Làn điệu và Nghệ nhân rồi thử lần nữa nhé.";
  khungTN.innerHTML = `
    <div class="ket-qua">
      <p class="tien-do">Kết quả của bạn</p>
      <strong>${diem} / ${CAU_HOI.length}</strong>
      <p>${nhanXet}</p>
      <button class="nut nut-nho">Làm lại</button>
    </div>`;
  khungTN.querySelector(".nut").addEventListener("click", () => { cau = 0; diem = 0; veCau(); });
}
veCau();

// Nút góp ý
const khungGopY = document.getElementById("nut-gop-y");
const nhanGopY = { hocSinh: "Phiếu dành cho học sinh", duKhach: "Phiếu dành cho du khách, người dân" };
const coLink = Object.entries(LINK_GOP_Y).filter(([, link]) => link);
if (coLink.length) {
  coLink.forEach(([loai, link]) => {
    khungGopY.insertAdjacentHTML("beforeend", `<a class="nut" target="_blank" rel="noopener" href="${link}">${nhanGopY[loai]}</a>`);
  });
} else {
  document.getElementById("gop-y").hidden = true;
}
