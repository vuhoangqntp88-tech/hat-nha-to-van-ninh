// =====================================================================
// DỮ LIỆU MỤC "THAM QUAN 360°"
// Sửa chữ, thêm/bớt cảnh, đổi vị trí điểm bấm đều làm ở file này.
//   yaw   : hướng ngang, từ -180 đến 180 (0 = giữa ảnh, âm = sang trái)
//   pitch : hướng dọc, từ -90 (nhìn xuống đất) đến 90 (nhìn lên trời)
//   hfov  : độ rộng khung nhìn (nhỏ = phóng to), thường 80 – 110
//   banDo : vị trí chấm trên sơ đồ mini, [ngang, dọc] từ 0 đến 100
// Loại điểm bấm: "di" (sang cảnh khác), "tin" (khung giới thiệu),
//                "video" (mở video), "dau-an" (dấu ấn ẩn của trò chơi)
// Ảnh 360 đặt trong thư mục anh-360 (ảnh nhỏ trong anh-360/nho).
// Khi có ảnh thật: đổi "anh" của từng cảnh rồi chỉnh lại yaw/pitch các điểm.
// =====================================================================

window.VR360 = {
  tenMien: "https://hatnhatomuacuadinh.vn/",
  anhMinhHoa: true, // true = hiện nhãn "Ảnh minh hoạ" (đổi thành false khi có ảnh thật)
  tuDong: {
    lanDau: 5,       // giây chờ trước khi tự dẫn tour lần đầu
    sauKhiCham: 20,  // giây chờ sau khi người xem ngừng chạm
    moiCanh: 14,     // số giây dừng ở mỗi cảnh khi tự dẫn tour
    tocDoXoay: 4,    // độ/giây khi tự xoay (số âm = xoay ngược chiều)
  },

  tours: [
    // ------------------------------------------------------------------
    {
      id: "den",
      phongCach: "mui-ten",
      ten: { vi: "Đền Xã Tắc", en: "Xã Tắc Temple", zh: "社稷庙" },
      gioiThieu: {
        vi: "Di tích lịch sử quốc gia bên ngã ba sông Ka Long, được ví là “cột mốc văn hoá” nơi địa đầu Đông Bắc. Hãy đi theo các mũi tên để khám phá.",
        en: "A national historic site at the Ka Long river junction, known as the “cultural landmark” of Vietnam’s north-eastern frontier. Follow the arrows to explore.",
        zh: "位于嘉隆河三岔口的国家级历史遗迹，被誉为东北边陲的“文化界碑”。请跟随箭头探索。",
      },
      canhDau: "den-toan-canh",
      hanhTinh: "anh-360/hanh-tinh-a05.jpg",
      amThanh: { file: "am-thanh/den-xa-tac.mp3", loai: "giong-doc", amLuong: 0.9 },
      canh: [
        {
          id: "den-toan-canh", anh: "a05", banDo: [50, 52],
          nhin: { yaw: 20, pitch: -8, hfov: 100 },
          ten: { vi: "Toàn cảnh khu đền", en: "Temple overview", zh: "庙宇全景" },
          chu: {
            vi: "Đền thờ thần Xã (thần Đất), thần Tắc (thần Nông), phối thờ Hưng Nhượng Đại Vương Trần Quốc Tảng.",
            en: "The temple honours the God of the Land and the God of Agriculture, together with Prince Trần Quốc Tảng.",
            zh: "庙内供奉社神（土地神）与稷神（农神），并配祀兴让大王陈国颡。",
          },
          diem: [
            { loai: "di", toi: "den-tam-quan", yaw: -120, pitch: -18 },
            { loai: "di", toi: "den-san", yaw: -45, pitch: -20 },
            { loai: "di", toi: "den-chinh-dien", yaw: 115, pitch: -20 },
            { loai: "di", toi: "den-te-bai", yaw: 170, pitch: -18 },
            {
              loai: "tin", yaw: 45, pitch: -30,
              tieuDe: { vi: "Di tích lịch sử quốc gia", en: "National historic site", zh: "国家级历史遗迹" },
              noiDung: {
                vi: "Đền Xã Tắc được xây dựng khoảng cuối thế kỷ XIII – đầu thế kỷ XIV. Năm 2005, đền được xếp hạng di tích cấp tỉnh; năm 2020 được xếp hạng Di tích lịch sử quốc gia.",
                en: "Xã Tắc Temple dates from around the late 13th – early 14th century. It became a provincial relic in 2005 and a National Historic Site in 2020.",
                zh: "社稷庙约建于13世纪末至14世纪初，2005年被列为省级遗迹，2020年被列为国家级历史遗迹。",
              },
            },
            {
              loai: "tin", yaw: -2, pitch: -15,
              tieuDe: { vi: "Bên ngã ba sông Ka Long", en: "By the Ka Long river junction", zh: "嘉隆河三岔口畔" },
              noiDung: {
                vi: "Đền tọa lạc bên ngã ba sông Ka Long và được ví là “cột mốc văn hoá” nơi địa đầu Đông Bắc của Tổ quốc.",
                en: "The temple stands by the Ka Long river junction and is likened to a “cultural landmark” at Vietnam’s north-eastern tip.",
                zh: "社稷庙坐落于嘉隆河三岔口，被誉为越南东北边陲的“文化界碑”。",
              },
            },
          ],
        },
        {
          id: "den-tam-quan", anh: "a03", banDo: [16, 38],
          nhin: { yaw: -10, pitch: -4, hfov: 100 },
          ten: { vi: "Cổng tam quan", en: "Three-entrance gate", zh: "三关门" },
          chu: {
            vi: "Cổng tam quan mở lối vào không gian thờ tự của đền.",
            en: "The three-entrance gate opens the way into the temple’s sacred grounds.",
            zh: "三关门是进入庙宇祭祀空间的入口。",
          },
          diem: [
            { loai: "di", toi: "den-toan-canh", yaw: 165, pitch: -28 },
            { loai: "di", toi: "den-san", yaw: -105, pitch: -12 },
            {
              loai: "tin", yaw: -12, pitch: -6,
              tieuDe: { vi: "Lễ hội Đền Xã Tắc", en: "Xã Tắc Temple Festival", zh: "社稷庙庙会" },
              noiDung: {
                vi: "Lễ hội diễn ra hằng năm từ ngày 30 tháng Giêng đến mùng 2 tháng Hai âm lịch.",
                en: "The festival is held every year from the 30th day of the first lunar month to the 2nd day of the second lunar month.",
                zh: "庙会每年于农历正月三十至二月初二举行。",
              },
            },
            {
              loai: "dau-an", id: "da-1", yaw: 70, pitch: -42,
              noiDung: {
                vi: "Đền Xã Tắc được xếp hạng Di tích lịch sử quốc gia năm 2020.",
                en: "Xã Tắc Temple was ranked a National Historic Site in 2020.",
                zh: "社稷庙于2020年被列为国家级历史遗迹。",
              },
            },
          ],
        },
        {
          id: "den-san", anh: "a02", banDo: [40, 14],
          nhin: { yaw: 40, pitch: -6, hfov: 100 },
          ten: { vi: "Sân đền", en: "Temple courtyard", zh: "庙前庭院" },
          chu: {
            vi: "Sân đền là nơi nhân dân và du khách tụ hội trong những ngày lễ hội.",
            en: "The courtyard is where locals and visitors gather on festival days.",
            zh: "庙会期间，百姓与游客在庭院中聚集。",
          },
          diem: [
            { loai: "di", toi: "den-toan-canh", yaw: 175, pitch: -25 },
            { loai: "di", toi: "den-chinh-dien", yaw: -80, pitch: -14 },
            {
              loai: "tin", yaw: 62, pitch: -5,
              tieuDe: { vi: "Ý nghĩa tên gọi Xã Tắc", en: "The meaning of “Xã Tắc”", zh: "“社稷”之意" },
              noiDung: {
                vi: "“Xã” là thần Đất, “Tắc” là thần Nông. Thờ Xã Tắc là cầu cho đất đai yên ổn, mùa màng tươi tốt.",
                en: "“Xã” is the God of the Land and “Tắc” the God of Agriculture. Worshipping them is a prayer for peaceful land and good harvests.",
                zh: "“社”为土地神，“稷”为农神。祭祀社稷，是祈求国土安宁、五谷丰登。",
              },
            },
          ],
        },
        {
          id: "den-chinh-dien", anh: "a08", banDo: [84, 36],
          nhin: { yaw: 80, pitch: -8, hfov: 100 },
          ten: { vi: "Khu đền thờ chính", en: "Main shrine", zh: "主殿" },
          chu: {
            vi: "Nơi đặt ban thờ thần Xã, thần Tắc – trung tâm tâm linh của di tích.",
            en: "Home to the altars of the gods of Land and Agriculture – the spiritual heart of the site.",
            zh: "供奉社神与稷神的神位，是遗迹的精神中心。",
          },
          diem: [
            { loai: "di", toi: "den-toan-canh", yaw: 180, pitch: -28 },
            { loai: "di", toi: "den-te-bai", yaw: -99, pitch: -10 },
            {
              loai: "tin", yaw: 84, pitch: -16,
              tieuDe: { vi: "Hưng Nhượng Đại Vương", en: "Prince Hưng Nhượng", zh: "兴让大王" },
              noiDung: {
                vi: "Đền phối thờ Hưng Nhượng Đại Vương Trần Quốc Tảng, con trai Hưng Đạo Đại Vương Trần Quốc Tuấn.",
                en: "The temple also honours Prince Hưng Nhượng Trần Quốc Tảng, son of the great general Trần Hưng Đạo.",
                zh: "庙内配祀兴让大王陈国颡，他是兴道大王陈国峻之子。",
              },
            },
            {
              loai: "dau-an", id: "da-2", yaw: -18, pitch: -25,
              noiDung: {
                vi: "Đền thờ thần Xã (thần Đất) và thần Tắc (thần Nông).",
                en: "The temple worships the God of the Land and the God of Agriculture.",
                zh: "庙内供奉社神（土地神）与稷神（农神）。",
              },
            },
          ],
        },
        {
          id: "den-te-bai", anh: "a09", banDo: [62, 86],
          nhin: { yaw: 0, pitch: -6, hfov: 100 },
          ten: { vi: "Khu tế bái thần", en: "Ritual offering area", zh: "祭拜区" },
          chu: {
            vi: "Nơi diễn ra các nghi lễ tế thần trong dịp lễ hội đầu xuân.",
            en: "Where rituals honouring the gods take place during the spring festival.",
            zh: "新春庙会期间举行祭神仪式的地方。",
          },
          diem: [
            { loai: "di", toi: "den-toan-canh", yaw: 180, pitch: -28 },
            { loai: "di", toi: "den-tam-quan", yaw: -6, pitch: -10 },
            {
              loai: "tin", yaw: 105, pitch: -14,
              tieuDe: { vi: "Cầu cho mùa màng tươi tốt", en: "Praying for good harvests", zh: "祈求五谷丰登" },
              noiDung: {
                vi: "Lễ tế thần Xã, thần Tắc gửi gắm ước nguyện về đất đai yên ổn, mùa màng bội thu và cuộc sống bình an của người dân vùng địa đầu.",
                en: "Rites for the gods of Land and Agriculture express hopes for peaceful land, rich harvests and safe lives at the frontier.",
                zh: "祭祀社稷，寄托着边陲百姓对国土安宁、五谷丰登、生活平安的祈愿。",
              },
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    {
      id: "dinh",
      phongCach: "logo",
      ten: { vi: "Đình Vạn Ninh", en: "Vạn Ninh Communal House", zh: "万宁亭" },
      gioiThieu: {
        vi: "Không gian diễn xướng của Hát nhà tơ – Múa cửa đình, Di sản văn hoá phi vật thể quốc gia. Bấm vào logo nhà trường để di chuyển.",
        en: "The performance space of Hát nhà tơ – Múa cửa đình, a National Intangible Cultural Heritage. Tap the school logos to move around.",
        zh: "国家级非物质文化遗产“亭门歌舞”的表演空间。点击校徽即可移动。",
      },
      canhDau: "dinh-toan-canh",
      hanhTinh: "anh-360/hanh-tinh-a07.jpg",
      amThanh: { file: "am-thanh/dinh-van-ninh.mp3", loai: "nhac-nen", amLuong: 0.28 },
      canh: [
        {
          id: "dinh-toan-canh", anh: "a07", banDo: [50, 16],
          nhin: { yaw: 0, pitch: -12, hfov: 100 },
          ten: { vi: "Làng Vạn Ninh từ trên cao", en: "Vạn Ninh village from above", zh: "俯瞰万宁村" },
          chu: {
            vi: "Đình được dựng cuối thế kỷ XVII – đầu XVIII, gắn với công cuộc khai hoang, lấn biển, lập làng.",
            en: "The communal house was built in the late 17th – early 18th century, when villagers reclaimed land from the sea.",
            zh: "万宁亭建于17世纪末至18世纪初，与先民开荒填海、建村立业密切相关。",
          },
          diem: [
            { loai: "di", toi: "dinh-loi-vao", yaw: 0, pitch: -22 },
            { loai: "di", toi: "dinh-tho-cung", yaw: -100, pitch: -16 },
            { loai: "di", toi: "dinh-dien-xuong", yaw: 88, pitch: -14 },
            {
              loai: "tin", yaw: 32, pitch: -10,
              tieuDe: { vi: "Đình Vạn Ninh", en: "Vạn Ninh Communal House", zh: "万宁亭" },
              noiDung: {
                vi: "Di tích lịch sử – văn hoá cấp tỉnh. Việc dựng đình gắn liền với công cuộc khai hoang, lấn biển, lập làng Vạn Ninh.",
                en: "A provincial historical and cultural relic, built as villagers reclaimed land from the sea and founded Vạn Ninh.",
                zh: "省级历史文化遗迹，其修建与先民开荒填海、建立万宁村密切相关。",
              },
            },
          ],
        },
        {
          id: "dinh-loi-vao", anh: "a01", banDo: [50, 50],
          nhin: { yaw: 0, pitch: -3, hfov: 100 },
          ten: { vi: "Lối vào đình", en: "Entrance", zh: "亭门入口" },
          chu: {
            vi: "Mời bạn bước vào không gian đình làng.",
            en: "Step into the space of the village communal house.",
            zh: "请步入乡村亭庙的空间。",
          },
          diem: [
            { loai: "di", toi: "dinh-san-dinh", yaw: 0, pitch: -9 },
            { loai: "di", toi: "dinh-toan-canh", yaw: 180, pitch: -30 },
            {
              loai: "tin", yaw: -78, pitch: 0,
              tieuDe: { vi: "Kiến trúc chữ “Đinh”", en: "“Đinh”-shaped architecture", zh: "“丁”字形建筑" },
              noiDung: {
                vi: "Đình có 5 gian tiền đường, 3 gian hậu cung; khung gỗ lim chạm khắc tứ linh, tứ quý, sóng nước.",
                en: "Five front bays and three rear sanctuary bays, with an ironwood frame carved with the four sacred animals, four seasons and waves.",
                zh: "前堂五间、后宫三间，铁木梁架上雕刻四灵、四季与水波纹样。",
              },
            },
          ],
        },
        {
          id: "dinh-san-dinh", anh: "a06", banDo: [50, 84],
          nhin: { yaw: -3, pitch: 0, hfov: 100 },
          ten: { vi: "Sân đình", en: "Courtyard", zh: "亭前庭院" },
          chu: {
            vi: "Nơi dân làng tụ hội trong ngày hội đầu xuân.",
            en: "Where villagers gather for the spring festival.",
            zh: "村民在新春庙会时聚集于此。",
          },
          diem: [
            { loai: "di", toi: "dinh-loi-vao", yaw: 180, pitch: -24 },
            { loai: "di", toi: "dinh-tho-cung", yaw: -40, pitch: -8 },
            { loai: "di", toi: "dinh-dien-xuong", yaw: 40, pitch: -8 },
            {
              loai: "tin", yaw: -3, pitch: 3,
              tieuDe: { vi: "Lễ hội đình Vạn Ninh", en: "Vạn Ninh festival", zh: "万宁亭庙会" },
              noiDung: {
                vi: "Lễ hội đình diễn ra ngày 10 – 11 tháng Giêng âm lịch, là dịp dễ xem hát cửa đình nhất.",
                en: "The festival on the 10th–11th day of the first lunar month is the best time to see the performances.",
                zh: "每年农历正月初十至十一的庙会是观赏亭门歌舞的最佳时机。",
              },
            },
            {
              loai: "dau-an", id: "da-3", yaw: 140, pitch: -45,
              noiDung: {
                vi: "Hát nhà tơ (Hát cửa đình) được ghi danh Di sản văn hoá phi vật thể quốc gia năm 2015.",
                en: "Hát nhà tơ was listed as National Intangible Cultural Heritage in 2015.",
                zh: "亭门歌舞于2015年被列入国家级非物质文化遗产名录。",
              },
            },
          ],
        },
        {
          id: "dinh-tho-cung", anh: "a05", banDo: [16, 34],
          nhin: { yaw: 30, pitch: -8, hfov: 100 },
          ten: { vi: "Khu thờ cúng", en: "Worship area", zh: "祭祀区" },
          chu: {
            vi: "Nơi thờ thành hoàng làng và các vị anh hùng dân tộc.",
            en: "Where the village guardian deity and national heroes are worshipped.",
            zh: "供奉城隍和民族英雄的地方。",
          },
          diem: [
            { loai: "di", toi: "dinh-toan-canh", yaw: 0, pitch: -16 },
            { loai: "di", toi: "dinh-dien-xuong", yaw: 125, pitch: -16 },
            {
              loai: "tin", yaw: -60, pitch: -25,
              tieuDe: { vi: "Hát dâng thần", en: "Songs for the deities", zh: "敬神之歌" },
              noiDung: {
                vi: "Vì trình diễn trước thần linh và các vị anh hùng dân tộc, buổi hát cửa đình mang tính kỷ luật cao.",
                en: "Because it is performed before the deities and national heroes, the ritual performance follows strict discipline.",
                zh: "由于在神灵和民族英雄面前表演，亭门歌舞有着严格的规矩。",
              },
            },
            {
              loai: "dau-an", id: "da-4", yaw: 45, pitch: -33,
              noiDung: {
                vi: "Câu lạc bộ hát nhà tơ – hát, múa cửa đình đã truyền dạy cho 186 học sinh trên địa bàn.",
                en: "The local Hát nhà tơ club has taught 186 students in the area.",
                zh: "当地亭门歌舞俱乐部已向186名学生传授技艺。",
              },
            },
          ],
        },
        {
          id: "dinh-dien-xuong", anh: "a03", banDo: [84, 34],
          nhin: { yaw: -10, pitch: -4, hfov: 100 },
          ten: { vi: "Không gian diễn xướng", en: "Performance space", zh: "表演空间" },
          chu: {
            vi: "Nơi các đào hát vừa hát, vừa múa dâng thần trong ngày hội.",
            en: "Where female singers sing and dance for the deities during the festival.",
            zh: "庙会时女艺人边唱边舞、敬献神灵的地方。",
          },
          diem: [
            { loai: "di", toi: "dinh-toan-canh", yaw: 175, pitch: -28 },
            { loai: "di", toi: "dinh-tho-cung", yaw: -110, pitch: -12 },
            {
              loai: "tin", yaw: 6, pitch: -30, anh: "anh/nho/dinh-hat-trong-chau.jpg",
              tieuDe: { vi: "Hát nhà tơ – Múa cửa đình", en: "Hát nhà tơ – Múa cửa đình", zh: "亭门歌舞" },
              noiDung: {
                vi: "Hát nhà tơ – hát, múa cửa đình chỉ diễn ra ở đình làng trong ngày hội đầu xuân. Đào hát vừa hát, vừa múa, phối hợp ăn ý với nhạc cụ.",
                en: "The art is performed only at the village communal house during the spring festival. Singers sing and dance in tight harmony with the instruments.",
                zh: "亭门歌舞只在新春庙会时于村亭中表演，女艺人边唱边舞，与乐器默契配合。",
              },
            },
            {
              loai: "tin", yaw: 60, pitch: -40, anh: "anh/nho/dinh-mua-den.jpg",
              tieuDe: { vi: "Bốn điệu múa dâng thần", en: "Four ritual dances", zh: "四段敬神舞" },
              noiDung: {
                vi: "Múa rước thần (đón thần) → múa dâng hương → múa dâng hoa (mừng thần) → múa đèn (tiễn thần).",
                en: "Welcoming the deity → incense offering → flower offering → lantern dance to see the deity off.",
                zh: "迎神舞 → 献香舞 → 献花舞（贺神）→ 灯舞（送神）。",
              },
            },
            {
              loai: "video", yaw: -40, pitch: -12, video: "video/hat_nha_to_van_ninh.mp4", anh: "video/anh_bia_video.jpg",
              tieuDe: { vi: "Xem biểu diễn", en: "Watch the performance", zh: "观看表演" },
              noiDung: {
                vi: "Lễ hội đình Vạn Ninh và Hát nhà tơ – Hát múa cửa đình. Nguồn: QTV – truyền hình Quảng Ninh.",
                en: "Vạn Ninh festival and Hát nhà tơ performance. Source: QTV – Quảng Ninh Television.",
                zh: "万宁亭庙会与亭门歌舞。来源：广宁电视台（QTV）。",
              },
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    {
      id: "pho",
      phongCach: "cham",
      ten: { vi: "Phố đi bộ Trần Quang Diệu", en: "Trần Quang Diệu Walking Street", zh: "陈光耀步行街" },
      gioiThieu: {
        vi: "Điểm hẹn buổi tối, gắn với mô hình kinh tế đêm của phường Móng Cái 2. Chạm vào các chấm sáng để dạo phố.",
        en: "An evening meeting place, part of Móng Cái 2 ward’s night-time economy. Tap the glowing dots to stroll around.",
        zh: "芒街第二坊夜间经济的晚间去处。点击发光圆点即可漫步。",
      },
      canhDau: "pho-cong",
      hanhTinh: "anh-360/hanh-tinh-a04.jpg",
      amThanh: { file: "am-thanh/pho-di-bo.mp3", loai: "nhac-nen", amLuong: 0.25 },
      canh: [
        {
          id: "pho-cong", anh: "a04", banDo: [50, 14],
          nhin: { yaw: 0, pitch: -6, hfov: 100 },
          ten: { vi: "Cổng phố đi bộ", en: "Walking street gate", zh: "步行街入口" },
          chu: {
            vi: "Điểm bắt đầu hành trình dạo phố buổi tối.",
            en: "Where your evening stroll begins.",
            zh: "晚间漫步的起点。",
          },
          diem: [
            { loai: "di", toi: "pho-am-thuc", yaw: -90, pitch: -16 },
            { loai: "di", toi: "pho-vui-choi", yaw: 115, pitch: -21 },
            { loai: "di", toi: "pho-san-khau", yaw: 0, pitch: -9 },
            { loai: "di", toi: "pho-mua-sam", yaw: -150, pitch: -32 },
            {
              loai: "tin", yaw: 32, pitch: -24,
              tieuDe: { vi: "Kinh tế đêm", en: "Night-time economy", zh: "夜间经济" },
              noiDung: {
                vi: "Phố đi bộ là nơi các hoạt động văn hoá, du lịch và thương mại về đêm diễn ra.",
                en: "The walking street hosts evening cultural, tourism and trading activities.",
                zh: "步行街是夜间文化、旅游和商业活动的场所。",
              },
            },
            {
              loai: "tin", yaw: -32, pitch: -20,
              tieuDe: { vi: "Một ngày ở vùng đất địa đầu", en: "A day at the frontier", zh: "边陲一日游" },
              noiDung: {
                vi: "Gợi ý hành trình: buổi sáng Đền Xã Tắc, buổi chiều Đình Vạn Ninh, buổi tối dạo phố đi bộ Trần Quang Diệu.",
                en: "Suggested route: Xã Tắc Temple in the morning, Vạn Ninh Communal House in the afternoon, Trần Quang Diệu Walking Street in the evening.",
                zh: "推荐路线：上午社稷庙，下午万宁亭，晚上漫步陈光耀步行街。",
              },
            },
          ],
        },
        {
          id: "pho-am-thuc", anh: "a10", banDo: [14, 46],
          nhin: { yaw: 0, pitch: -6, hfov: 100 },
          ten: { vi: "Khu ẩm thực", en: "Food court", zh: "美食区" },
          chu: {
            vi: "Thưởng thức món ăn nhanh, món ăn đường phố và đặc sản vùng biển.",
            en: "Try fast food, street food and seaside specialities.",
            zh: "品尝快餐、街头小吃和海滨特产。",
          },
          diem: [
            { loai: "di", toi: "pho-vui-choi", yaw: 70, pitch: -20 },
            { loai: "di", toi: "pho-cong", yaw: -110, pitch: -20 },
            {
              loai: "tin", yaw: 0, pitch: -12,
              tieuDe: { vi: "Hương vị vùng biển", en: "Flavours of the coast", zh: "海滨风味" },
              noiDung: {
                vi: "Khu ẩm thực là nơi du khách nếm thử các món ăn đường phố và đặc sản của vùng biển Quảng Ninh.",
                en: "The food court lets visitors taste street food and specialities of the Quảng Ninh coast.",
                zh: "游客可以在美食区品尝广宁沿海的街头小吃和特产。",
              },
            },
          ],
        },
        {
          id: "pho-vui-choi", anh: "a07", banDo: [86, 46],
          nhin: { yaw: 0, pitch: -10, hfov: 100 },
          ten: { vi: "Khu vui chơi", en: "Play area", zh: "娱乐区" },
          chu: {
            vi: "Không gian vui chơi, giải trí cho gia đình và các bạn nhỏ.",
            en: "A fun space for families and children.",
            zh: "适合家庭和孩子们的游乐空间。",
          },
          diem: [
            { loai: "di", toi: "pho-mua-sam", yaw: 0, pitch: -16 },
            { loai: "di", toi: "pho-cong", yaw: 180, pitch: -26 },
            { loai: "di", toi: "pho-am-thuc", yaw: -95, pitch: -12 },
            {
              loai: "tin", yaw: 85, pitch: -10,
              tieuDe: { vi: "Vui chơi văn minh", en: "Have fun responsibly", zh: "文明游玩" },
              noiDung: {
                vi: "Giữ gìn vệ sinh chung, xếp hàng trật tự và trông giữ trẻ nhỏ khi vui chơi.",
                en: "Keep the area clean, queue in order and keep an eye on young children.",
                zh: "保持公共卫生，有序排队，照看好小朋友。",
              },
            },
          ],
        },
        {
          id: "pho-mua-sam", anh: "a01", banDo: [70, 86],
          nhin: { yaw: 0, pitch: -3, hfov: 100 },
          ten: { vi: "Khu mua sắm", en: "Shopping area", zh: "购物区" },
          chu: {
            vi: "Gian hàng lưu niệm, quà tặng và sản phẩm địa phương.",
            en: "Stalls with souvenirs, gifts and local products.",
            zh: "纪念品、礼品和本地特产摊位。",
          },
          diem: [
            { loai: "di", toi: "pho-san-khau", yaw: 0, pitch: -6 },
            { loai: "di", toi: "pho-cong", yaw: 180, pitch: -26 },
            { loai: "di", toi: "pho-vui-choi", yaw: 92, pitch: -10 },
            {
              loai: "tin", yaw: -60, pitch: 0,
              tieuDe: { vi: "Đô thị cửa khẩu", en: "A border-gate town", zh: "口岸城市" },
              noiDung: {
                vi: "Phường Móng Cái 2 thành lập ngày 01/7/2025 trên cơ sở phường Ninh Dương, phường Ka Long và xã Vạn Ninh; diện tích trên 72,9 km², dân số gần 29.200 người.",
                en: "Móng Cái 2 ward was established on 1 July 2025 from Ninh Dương ward, Ka Long ward and Vạn Ninh commune; over 72.9 km² with nearly 29,200 residents.",
                zh: "芒街第二坊于2025年7月1日由宁阳坊、嘉隆坊和万宁社合并成立，面积逾72.9平方公里，人口近29,200人。",
              },
            },
            {
              loai: "dau-an", id: "da-5", yaw: 150, pitch: -50,
              noiDung: {
                vi: "Ngày 23/11 hằng năm là Ngày Di sản văn hoá Việt Nam.",
                en: "23 November is Vietnam Cultural Heritage Day.",
                zh: "每年11月23日是越南文化遗产日。",
              },
            },
          ],
        },
        {
          id: "pho-san-khau", anh: "a09", banDo: [30, 86],
          nhin: { yaw: 0, pitch: -6, hfov: 100 },
          ten: { vi: "Sân khấu biểu diễn", en: "Performance stage", zh: "表演舞台" },
          chu: {
            vi: "Nơi diễn ra các chương trình văn nghệ, giới thiệu văn hoá địa phương.",
            en: "Where shows introduce local culture to visitors.",
            zh: "举办文艺演出、展示地方文化的地方。",
          },
          diem: [
            { loai: "di", toi: "pho-cong", yaw: -6, pitch: -10 },
            { loai: "di", toi: "pho-mua-sam", yaw: 180, pitch: -26 },
            {
              loai: "tin", yaw: 105, pitch: -14,
              tieuDe: { vi: "Di sản giữa lòng đô thị", en: "Heritage in the town", zh: "城中的遗产" },
              noiDung: {
                vi: "Ngày 23/11/2026, phường ra mắt 5 câu lạc bộ thực hành di sản, đưa di sản đến gần hơn với đời sống.",
                en: "On 23 November 2026 the ward launched 5 heritage practice clubs, bringing heritage closer to daily life.",
                zh: "2026年11月23日，该坊成立了5个遗产实践俱乐部，让遗产更贴近生活。",
              },
            },
          ],
        },
      ],
    },
  ],
};
