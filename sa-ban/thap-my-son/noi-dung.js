// Nội dung hiện khi bấm vào từng công trình. Sửa chữ ở đây là trang đổi theo.
// nhin: [vị trí máy quay], [điểm nhìn]; đông, bắc, cao (mét). ghim: vị trí nhãn.
window.MO_DAU = {
  vai: 'Di sản văn hóa thế giới', ten: 'Nhóm tháp C và D',
  chu: ['Người Chăm xưa xây các đền tháp ở Mỹ Sơn bằng gạch nung để thờ thần. Ngày nay, nhiều tháp đã đổ hoặc mất mái, nhưng ta vẫn thấy rõ cách sắp xếp của cả khu đền.',
        'Kéo để xoay cảnh. Bấm vào một nhãn như C1 để lại gần công trình đó. Số nhỏ sau câu cho biết câu đó lấy từ nguồn nào.'],
  soi: 'Trong nhóm C, tháp nào cao nhất? Tháp nào không còn mái?'
};
window.CONG_TRINH = [
 {ma:'D2', ten:'Nhà dài D2', vai:'Nơi chuẩn bị trước lễ', nhin:[[20,14,12.6],[34,-.8,2.2]], ghim:[34.6,-.7,6],
  chu:['Trước khi vào đền, người dự lễ dừng ở ngôi nhà dài này để cầu nguyện và chuẩn bị lễ vật.[1][3] Nhà có cửa ở hai đầu và cửa sổ ở hai bên.[1]',
       'Mái ngói xưa không còn.[1] Bên trong nay là nơi trưng bày hiện vật.[4] Mái bây giờ lợp tôn, hai bên cao và trũng xuống ở giữa.[6]'],
  soi:'Cửa sổ có những trụ đá hình con tiện đứng thành hàng. Em đếm xem mỗi bên nhà có mấy ô cửa sổ.'},
 {ma:'C2', ten:'Tháp cổng C2', vai:'Lối vào khu đền', nhin:[[7.6,9.6,5.6],[18.8,0,3.9]], ghim:[18.6,0,8.9],
  chu:['Tháp cổng có hai cửa thông nhau, một cửa nhìn về hướng đông, một cửa nhìn về hướng tây.[1][3] Đi qua đây là vào đền chính C1.[1][4]',
       'D2, C2 và C1 nằm trên cùng một đường thẳng từ đông sang tây.'],
  soi:'Bấm “Nhìn từ trên” để thấy ba công trình thẳng hàng.'},
 {ma:'C1', ten:'Đền thờ chính C1', vai:'Ngôi tháp chính của nhóm C', nhin:[[22.5,13.6,7.4],[2.2,0,5.2]], ghim:[0,0,13.4],
  chu:['Đây là nơi thờ thần Si-va.[1][4] Cửa đền quay về hướng đông, phía mặt trời mọc. Ba mặt còn lại chỉ có cửa giả bằng gạch.[4]',
       'Mái đền dài và cong, trông như chiếc thuyền úp.[1] Tượng thần Si-va từng đứng trong đền được tìm thấy năm 1903, nay ở Bảo tàng Điêu khắc Chăm Đà Nẵng.[2]'],
  soi:'Xoay ra phía sau đền để tìm một cửa giả. Vì sao không ai đi qua được cửa này?'},
 {ma:'C3', ten:'Tháp hỏa C3', vai:'Nơi cất đồ lễ', nhin:[[10.2,6.4,8.6],[14,-8.6,2.9]], ghim:[14.2,-8.9,8.2],
  chu:['Tháp hỏa là nơi cất đồ lễ[1] và nấu thức ăn dâng lên các vị thần.[3] Tháp loại này còn được gọi là tháp Nam.[3]',
       'Cửa tháp quay về hướng bắc.[1] Từ cửa nhìn ra là sân của đền C1.'],
  soi:'Tìm khung cửa bằng đá xám. Người xưa dùng đá ở chỗ này vì đá đỡ được sức nặng của gạch phía trên.'},
 {ma:'C4', ten:'Tháp phụ C4', vai:'Chỉ còn phần chân tháp', nhin:[[20.5,3.6,7.6],[12.3,11.8,.9]], ghim:[12.3,12,3.6],
  chu:['Quanh đền chính có các tháp phụ nhỏ hơn. C4 nằm ở phía bắc đền C1.[1]',
       'Ngày nay C4 chỉ còn phần đế và những đoạn tường thấp.'],
  soi:'Phần đế loe rộng dần xuống đất. Đế rộng giúp tháp đứng vững hơn.'},
 {ma:'C5', ten:'Tháp phụ C5', vai:'Tháp đã mất mái', nhin:[[9,24,9.5],[2.9,11.4,1.2]], ghim:[2.9,11.7,4.3],
  chu:['Mái tháp C5 đã sập, chỉ còn bốn bức tường gạch. Nhìn từ trên cao, em thấy được cả lòng tháp.',
       'Tường của các tháp ở Mỹ Sơn dày từ khoảng 80 cm đến hơn 160 cm.[1]'],
  soi:'So sánh độ dày của tường với độ rộng của lòng tháp.'},
 {ma:'C6', ten:'Tháp phụ C6', vai:'Tháp đã mất mái', nhin:[[3,24.5,9],[-2.2,11.4,1.2]], ghim:[-2.2,11.8,4.3],
  chu:['Ba tháp C4, C5, C6 xếp thành một hàng từ đông sang tây, ở phía bắc đền chính C1.[1]',
       'C6 đứng ngay cạnh C5 và cũng đã mất mái.'],
  soi:'Bấm “Nhìn từ trên” rồi tìm ba tháp C4, C5, C6 đứng thành hàng.'},
 {ma:'C7', ten:'Tháp phụ C7', vai:'Ngôi tháp lâu đời nhất còn lại', nhin:[[-13.6,-2.6,5.8],[-7.9,11,2.2]], ghim:[-8.2,11.2,6.4],
  chu:['C7 được xây vào khoảng thế kỉ VIII – IX, là ngôi tháp cổ nhất còn lại ở Mỹ Sơn.[1] Năm 1903, các nhà khảo cổ tìm thấy một hũ đựng trang sức vàng, bạc chôn ở chân tháp này.[5]',
       'Người Chăm xây mái bằng cách xếp hàng gạch trên nhô ra một chút so với hàng dưới, cho đến khi lòng tháp khép kín.[3]'],
  soi:'Thử xếp những viên gạch đồ chơi nhô dần ra như thế. Em xếp được mấy hàng thì đổ?'},
 {ma:'D1', ten:'Nhà dài D1', vai:'Nhà dài của nhóm tháp B', nhin:[[23.5,-12.6,12],[37,-25,1.8]], ghim:[37.4,-25,6],
  chu:['D1 giống D2 nhưng là nhà dài của đền B1, thuộc nhóm tháp B ở bên cạnh.[1]',
       'Hiện nay D1 cũng là nơi trưng bày hiện vật và tượng tìm thấy ở Mỹ Sơn.[4] Mái tôn của D1 cũng trũng ở giữa như D2.[6]'],
  soi:'Giữa hai nhà dài có những hàng hiện vật bằng đá. Em nhận ra hình gì?'}
];
// Câu có nguồn thì ghi số [1]…[6] ngay sau câu. Câu chưa chắc chắn thì không ghi số.
window.NGUON = {
 1:['Khu đền tháp Chăm Mỹ Sơn','bài tổng hợp, có dẫn Trần Kỳ Phương, Ngô Văn Doanh, Boisselier','https://thuyruby.wordpress.com/2012/02/08/khu-d%E1%BB%81n-thap-cham-m%E1%BB%B9-s%C6%A1n/'],
 2:['Sáu bảo vật quốc gia từ Mỹ Sơn','Ban Quản lý Di sản văn hóa Mỹ Sơn','https://disanvanhoamyson.vn/tin-tuc/chiem-nguong-6-bao-vat-quoc-gia-tu-thanh-dia-my-son.html'],
 3:['Khảo luận về kiến trúc đền tháp Champa','nói về quy tắc chung của đền tháp Chăm','https://vanchuongviet.org/index.php?action=detail&comp=tacpham&id=17622'],
 4:['Temples of My Son Sanctuary','trang du lịch','https://hoiandaytrip.com/temples-of-my-son-sanctuary/'],
 5:['Cuộc khai quật Mỹ Sơn đầu thế kỷ 20','Ban Quản lý Di sản văn hóa Mỹ Sơn','https://disanvanhoamyson.vn/tin-tuc/cuoc-khai-quat-my-son-dau-the-ky-20.html&p=7'],
 6:['Di sản Văn hóa thế giới: Thánh địa Mỹ Sơn','Công nghiệp Môi trường, 2023, ảnh chụp từ trên cao','https://congnghiepmoitruong.vn/di-san-van-hoa-the-gioi-thanh-dia-my-son-9437.html']
};
window.CACH_DUNG = `<details><summary>Mô hình này được dựng thế nào?</summary>
<p>Mô hình được dựng mới từ đầu theo ảnh chụp hiện trạng. Kích thước và hoa văn là ước lượng để học tập, không phải số đo khảo cổ. Vị trí và khoảng cách giữa các tháp được tính từ ảnh chụp trên cao. Nhóm tháp B ở phía nam chỉ dựng đơn giản để thấy đúng toàn cảnh.</p>
<p>Ý tưởng chọn nhóm tháp: <a href="https://sketchfab.com/3d-models/myson-temples-group-c-d-vietman-26a823ede93848d39b01caf64743777c">Myson Temples - group C-D</a> của Arqueomodel3D trên Sketchfab, không dùng dữ liệu của mô hình này.</p></details>`;
