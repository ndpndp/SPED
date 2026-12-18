# AAC Lớp Em

Web app thẻ hình giao tiếp (AAC) cho lớp giáo dục đặc biệt, làm theo sổ tay **“AAC cho lớp học”** (nhóm PAAC, 2014) và bộ thẻ PECS của lớp.

Chạy trên điện thoại, máy tính bảng và máy tính. Là trang web tĩnh, không cần máy chủ, dùng được khi không có mạng sau lần mở đầu tiên.

## Có gì trong app

| Công cụ | Dùng để |
|---|---|
| Bảng lựa chọn | Cháu chọn 1 trong 2–6 hình; có hình trắng, tự đổi chỗ hình |
| Đầu tiên – Sau đó | Việc cần làm trước → việc cháu thích |
| Thời gian biểu | Hoạt động trong ngày, đánh dấu xong, che hoạt động bị huỷ bằng biểu tượng “không” |
| Thanh câu “Tôi muốn” | Ghép thẻ thành câu, đọc to và tô sáng từng thẻ (PECS giai đoạn IV, mở rộng màu/số/“và”) |
| Bảng từ giao tiếp (ALD) | Các từ chính: muốn, nữa, giúp, không, khác, xong… |
| Lịch tháng | Đánh dấu ngày đặc biệt; bé xem hôm nay là ngày gì, còn mấy ngày nữa đến sự kiện |
| Chuỗi hoạt động | Rửa tay, đánh răng, mặc đồ… làm theo từng bước hình; ẩn dần hình bước bé đã thuộc; phần thưởng cuối chuỗi |
| Câu chuyện xã hội | Truyện ngắn có hình (lớp mới, cắt tóc, khám bác sĩ, chờ đến lượt), soạn truyện riêng, tự thay tên bé, đọc to |
| Học khái niệm | Trên–dưới, trong–ngoài, to–nhỏ, nhiều–ít, vui–buồn; 4 bước: xem, chọn hình, có/không, ở đâu |
| Hướng dẫn | Chọn công cụ theo khó khăn của bé, cách cài app, khoá máy, giữ dữ liệu |
| Thư viện thẻ | Chụp ảnh đồ vật thật làm thẻ, đổi tên, ẩn thẻ, **ghi âm giọng cô** |
| In thẻ | In thẻ 3/4/5/7 cm để ép nhựa, dán velcro |
| Cài đặt | Cỡ thẻ, chữ in hoa, giọng đọc, sao lưu/chuyển sang máy khác |

**Chế độ của cháu:** khi bấm “Cho cháu dùng”, thanh điều khiển ẩn đi và nút Quay lại của máy không thoát được. Muốn thoát, **giữ nút ⏏ ở góc trên bên phải 1 giây**.

Lần đầu mở app có màn hình chào: nhập tên bé, nghe thử giọng đọc, hướng dẫn cài app.

## Ẩn / mở tính năng

Tệp [js/features.js](js/features.js) quyết định công cụ nào hiện trên giao diện (`true` = hiện, `false` = ẩn). Công cụ bị ẩn không hiện ở trang chính, và ai gõ thẳng địa chỉ cũng được đưa về trang chính. Code vẫn nằm trong repository, chỉ ẩn khỏi giao diện.

Hiện đang ẩn: Bảng lựa chọn, Thời gian biểu, Lịch tháng, Chuỗi hoạt động, Câu chuyện xã hội, Thanh câu “Tôi muốn”, Thư viện thẻ, In thẻ, Hướng dẫn. Muốn mở lại: đổi `false` thành `true`, chạy `python tools/build-sw.py`, commit rồi Push origin. Máy đã cài sẽ tự có tính năng ở lần mở app kế tiếp; dữ liệu đã tạo không bị ảnh hưởng.

## Mật mã khi mở app

Trước khi dùng app phải nhập mật mã 6 số (cấu hình trong [js/lock.js](js/lock.js)). Nhập đúng một lần thì máy đó nhớ, lần sau không hỏi nữa (`remember: true`). Đổi mật mã: chạy `node tools/pass-hash.mjs <6 số>` và dán kết quả vào `hash`. Tắt màn hình này: đặt `enabled: false`.

Đây chỉ là lớp chặn nhẹ cho bản gửi khách hàng xem thử: code nằm công khai trên GitHub nên người rành kỹ thuật vẫn vượt qua được.

## Dữ liệu và quyền riêng tư

Mọi thứ cô tạo ra (ảnh, giọng ghi âm, các bảng) chỉ lưu trong trình duyệt của máy đó, không gửi lên mạng. Muốn chuyển sang máy khác thì vào **Cài đặt › Xuất sao lưu**, rồi nhập tệp đó ở máy kia.

## Chạy thử trên máy

```powershell
python tools/dev-server.py
```

Sau đó mở http://127.0.0.1:5173. Khi chạy trên `localhost`, chế độ offline tắt để luôn thấy code mới. Thêm `?sw` vào địa chỉ nếu muốn thử chế độ offline.

**Thử trên điện thoại (cùng mạng wifi):**

```powershell
python tools/dev-server.py --lan
```

Mở trên điện thoại địa chỉ `http://192.168.x.x:5173` mà lệnh in ra. Cách này thử được giao diện, chạm, giọng đọc của máy và chụp ảnh. **Ghi âm và chế độ offline không chạy** vì trình duyệt chỉ cho phép hai việc này trên địa chỉ `https://` hoặc `localhost`; hãy thử chúng sau khi đưa lên GitHub Pages.

## Đưa lên GitHub Pages

1. Tạo một repository mới trên GitHub (ví dụ `aac-lop-em`).
2. Đẩy code lên:
   ```powershell
   git remote add origin https://github.com/<tên-tài-khoản>/aac-lop-em.git
   git push -u origin main
   ```
3. Trên GitHub: **Settings › Pages › Source: Deploy from a branch › Branch: `main` / `(root)`** › Save.
4. Vài phút sau, app có ở `https://<tên-tài-khoản>.github.io/aac-lop-em/`.

**Mỗi lần sửa code**, trước khi đẩy lên, chạy `python tools/build-sw.py`. Lệnh này cập nhật danh sách tệp cho chế độ offline và đổi số phiên bản, để máy của cô tự tải bản mới.

## Cài lên màn hình chính

Mở trang bằng Chrome (Android) hoặc Safari (iPhone/iPad) › menu › **Thêm vào Màn hình chính**. App sẽ mở toàn màn hình như một ứng dụng.

Để khoá cháu trong app: iPhone/iPad dùng **Truy cập được hướng dẫn** (Guided Access); Android dùng **Ghim ứng dụng**.

## Nguồn hình

- `img/cards/*.webp`: ký hiệu **ARASAAC**, tác giả Sergio Palao, thuộc sở hữu của Chính phủ Aragón (Tây Ban Nha), giấy phép [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.vi). Hình đã được thu nhỏ và đổi sang WebP. Được dùng và in miễn phí, cần ghi nguồn, **không dùng để bán**. Danh sách mã hình của từng thẻ nằm ở [img/cards/NGUON-HINH.md](img/cards/NGUON-HINH.md).
- Thẻ màu, số và chữ "và" do app tự vẽ.
- Thư mục `Doc/` (tài liệu gốc) không đưa lên GitHub.

## Cấu trúc

```
index.html, css/app.css, manifest.webmanifest, sw.js
js/app.js        – điều hướng giữa các màn hình
js/data.js       – danh sách thẻ có sẵn, nhóm màu, bảng mặc định
js/store.js      – lưu trữ trên máy (localStorage + IndexedDB), sao lưu
js/speech.js     – đọc to (giọng ghi âm hoặc giọng tiếng Việt của máy)
js/ui.js         – thẻ hình, hộp chọn thẻ, chế độ của cháu
js/views/*.js    – từng màn hình
```

## Dự kiến tiếp theo

- Cô soạn sẵn bộ bảng cho từng cháu, gửi tệp qua Zalo để phụ huynh nhập vào app.
- Tờ hướng dẫn in kèm mã QR để phát cho phụ huynh.
- Hồ sơ nhiều cháu trên cùng một máy, theo dõi giai đoạn PECS.
