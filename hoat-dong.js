/* Hoạt động học tập ngắn cho học sinh: trước – trong – sau khi khám phá.
   r: câu hỏi định hướng của Rồng Nhỏ (trước khi khám phá)
   q, o, a: nhiệm vụ ngắn sau khi khám phá (câu hỏi, các lựa chọn, vị trí đáp án đúng)
   nho: ghi nhớ kiến thức trọng tâm
   tv: nhóm kiến thức ở Thư viện · tn: chủ đề trò chơi ở Góc trải nghiệm (1, 2, 3)
   Mục nào không cần hoạt động thì không khai báo. */
var HDNG = {
  /* Chủ đề 1 */
  /* Chủ đề 2 */
  /* Chủ đề 3 */
  '3-1': { r: 'Sông Thu Bồn bắt đầu từ đâu và chảy ra đâu? Em theo dòng sông trên sa bàn nhé!', q: 'Sông Thu Bồn đổ ra Biển Đông qua cửa biển nào?', o: ['Cửa Đại', 'Cửa Hàn', 'Cửa Việt'], a: 0, nho: 'Sông Thu Bồn bắt nguồn từ núi Ngọc Linh, đổ ra Cửa Đại, gắn bó với đời sống người dân xứ Quảng.', tv: '3-1' },
  '3-2-1': { r: 'Mỹ Sơn nằm ở đâu và đã có từ bao giờ?', q: 'Khu đền tháp Mỹ Sơn được bắt đầu xây dựng từ khoảng thế kỉ nào?', o: ['Thế kỉ IV', 'Thế kỉ XV', 'Thế kỉ XX'], a: 0, nho: 'Mỹ Sơn là trung tâm tôn giáo quan trọng của các vương triều Chăm-pa, được xây dựng qua nhiều thế kỉ.', tv: '3-2-1' },
  '3-2-2': { r: 'Các đền tháp được xây bằng gì? Trên tường tháp có những hình gì?', q: 'Đền tháp Mỹ Sơn được xây chủ yếu bằng vật liệu gì?', o: ['Gỗ', 'Gạch nung', 'Bê tông'], a: 1, nho: 'Kiến trúc Mỹ Sơn nổi bật với tháp gạch nung và nghệ thuật điêu khắc tượng thần, linh thú, vũ nữ Apsara.', tv: '3-2-2' },
  '3-2-3': { r: 'Vì sao Mỹ Sơn được cả thế giới biết đến?', q: 'Khi tham quan di tích, việc làm nào là đúng?', o: ['Viết tên lên tường tháp làm kỉ niệm', 'Không chạm, không viết vẽ lên tường tháp, bia đá', 'Leo lên tháp để chụp ảnh'], a: 1, nho: 'Mỹ Sơn được UNESCO công nhận Di sản văn hóa thế giới ngày 04/12/1999; mỗi người cần ứng xử văn minh để bảo tồn di sản.', tv: '3-2-3', tn: 3 },
  '3-3-1': { r: 'Làng đúc đồng Phước Kiều đã có từ bao giờ? Em ghép tranh để tìm hiểu nhé!', q: 'Làng đúc đồng Phước Kiều có lịch sử khoảng bao nhiêu năm?', o: ['Khoảng 50 năm', 'Hơn 400 năm', 'Hơn 1000 năm'], a: 1, nho: 'Làng đúc đồng Phước Kiều có lịch sử hơn 400 năm, lửa lò được gìn giữ qua nhiều thế hệ.', tv: '3-3-1' },
  '3-3-2': { r: 'Để làm ra một chiếc chuông đồng, người thợ cần làm những bước nào?', q: 'Công đoạn nào diễn ra ngay sau khi nấu đồng?', o: ['Tạo mẫu', 'Rót đồng vào khuôn', 'Làm khuôn'], a: 1, nho: 'Đúc đồng gồm 5 công đoạn: tạo mẫu – làm khuôn – nấu đồng – rót đồng – hoàn thiện.', tv: '3-3-2', tn: 3 },
  '3-3-3': { r: 'Làng Phước Kiều làm ra những sản phẩm gì? Cái nào phát ra tiếng ngân?', q: 'Nhạc cụ nào có núm tròn nhô lên ở giữa?', o: ['Chiêng', 'Cồng', 'Chuông đồng'], a: 1, nho: 'Sản phẩm truyền thống là cồng, chiêng, chuông đồng; làng nghề góp phần bảo tồn di sản và phát triển du lịch.', tv: '3-3-3', tn: 3 }
};
