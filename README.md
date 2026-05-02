# 🎂 Birthday Celebration Website

Trang web chúc mừng sinh nhật phong cách Trung Quốc cổ điển.

## 📁 Cấu trúc files cần chuẩn bị

```
birthday-thu-trang/
├── index.html       ✅ (đã có)
├── style.css        ✅ (đã có)
├── lanterns.js      ✅ (đã có)
├── fireworks.js     ✅ (đã có)
├── petals.js        ✅ (đã có)
├── main.js          ✅ (đã có)
├── video.mp4        ← THÊM: Video nền của bạn (đổi tên thành video.mp4)
├── photo.jpg        ← THÊM: Ảnh người cần chúc mừng
└── music.mp3        ← THÊM: Nhạc nền
```

## 🚀 Cách deploy lên GitHub Pages

1. **Tạo repo mới** trên GitHub (ví dụ: `birthday-party`)

2. **Upload toàn bộ folder** `birthday-thu-trang/` lên repo

3. Vào **Settings → Pages → Source**: chọn `main` branch, thư mục `/root`

4. GitHub sẽ cho bạn link dạng: `https://username.github.io/birthday-party/`

## 📝 Tùy chỉnh nội dung

Mở file `index.html`, tìm phần:

```html
<div class="msg-line" id="msg2">
  <span class="msg-vi">🌸 Chúc bạn sinh nhật thật vui vẻ 🌸</span>
</div>
```

Thay toàn bộ lời chúc theo ý muốn.

## ✅ Tính năng

- 🎬 Video nền tự phát, tắt tiếng, lặp vô hạn
- 🌸 Hoa anh đào rơi liên tục (intro + celebration)
- 🏮 Đèn hoa đăng 3D bay từ đáy màn hình lên
- 🎆 Pháo hoa đỏ vàng kiểu Trung Quốc
- 🎵 Nhạc nền fade in khi nhấn nút
- 📸 Ảnh nhân vật với viền vàng circular
- ✨ Lời chúc xuất hiện lần lượt với animation
