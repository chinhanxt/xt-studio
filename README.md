# xT Studio (v1)

Bộ công cụ sản xuất video AI chạy trực tiếp trên máy tính (Electron + Node.js): tạo video và ảnh đa nền tảng (**Muse, Google Flow, Dola, Seedance**), viết kịch bản nhiều cảnh, đồng bộ nhân vật xuyên suốt, cắt ghép hậu kỳ, lồng giọng đọc TTS và đăng Facebook Reels tự động.

## Giao diện sản phẩm

| Tạo video đa Engine (Giao diện Tối) | Tạo video đa Engine (Giao diện Sáng) |
|---|---|
| ![Tạo video - Chế độ Tối](docs/screenshots/v1-01-tao-video-dark.png) | ![Tạo video - Chế độ Sáng](docs/screenshots/v1-04-tao-video-light.png) |
| **Kịch bản & Đạo diễn phân cảnh AI** | **Quản lý Tài khoản, Hạn mức & Proxy** |
| ![Kịch bản AI](docs/screenshots/v1-02-kich-ban-ai.png) | ![Tài khoản & Proxy](docs/screenshots/v1-03-tai-khoan-proxy.png) |

## Cài đặt & Khởi chạy

```bash
git clone https://github.com/chinhanxt/xt-studio.git
cd xt-studio
npm install
npm start            # hoặc ./scripts/xt-studio.sh trên Linux
```

### Yêu cầu môi trường
- **Google Chrome / Chromium** trong `PATH` (dùng cho hồ sơ trình duyệt riêng của từng tài khoản AI).
- **ffmpeg & ffprobe** trong `PATH` (dùng cho cắt, ghép, xử lý âm thanh và kiểm định file).
- Tuỳ chọn giọng đọc:
  - Giọng Edge TTS: `pip install edge-tts`
  - Giọng VieNeu TTS: Python 3.12+

### Tích hợp biểu tượng ứng dụng (Linux)
```bash
sed "s#@REPO@#$PWD#" packaging/xt-studio.desktop > ~/.local/share/applications/xt-studio.desktop
install -Dm644 packaging/xt-studio.png ~/.local/share/icons/hicolor/512x512/apps/xt-studio.png
```

## Tính năng chính

| Phân hệ | Mô tả |
|---|---|
| **Tạo video** | Nhập prompt tạo ảnh/video hàng loạt, hàng đợi chung, tự điều phối đa engine (Muse, Google Flow, Dola, Seedance) |
| **Kịch bản & Phim ngắn** | Chuyển ý tưởng hoặc truyện chữ thành nhiều phân cảnh có đạo diễn góc máy, tự ghép video và lồng giọng |
| **Đồng bộ cảnh** | Khóa hồ sơ nhân vật và bối cảnh lặp nhất quán xuyên suốt các cảnh quay |
| **Tư liệu** | Quản lý ảnh tham chiếu nhân vật, mẫu prompt và người mẫu cố định |
| **Dựng · Cắt · Giọng đọc** | Trình dựng timeline, tách cảnh thông minh, dịch phụ đề SRT và đọc giọng TTS ngay trên máy |
| **Thư viện & Đăng Reels** | Duyệt kết quả đầu ra, kiểm tra chất lượng và đăng trực tiếp lên Fanpage Facebook Reels |
| **Tài khoản & Proxy** | Mỗi tài khoản chạy trên 1 hồ sơ Chrome độc lập (CDP), hỗ trợ nhập cookie `.json`, proxy và theo dõi hạn mức |

## Cấu trúc thư mục

```text
main.js, preload.js     Tiến trình chính Electron & cầu nối IPC an toàn sang giao diện
engine/                 Điều khiển Chrome (CDP), Muse/Flow/Dola/Seedance, hàng đợi, ffmpeg, TTS
engine/toolkit/         Bộ công cụ cắt cảnh, dịch phụ đề, OCR và tổng hợp giọng đọc
ui/                     Giao diện người dùng (index.html, CSS, các phân hệ JS độc lập, Hỗ trợ Sáng/Tối)
packaging/              Biểu tượng & cấu hình shortcut trên Linux Desktop
test/                   Bộ kiểm thử tự động (node:test, giả lập luồng không cần tài khoản thật)
```

> **Lưu ý bảo mật:** Toàn bộ dữ liệu cá nhân (tài khoản, cookie, hồ sơ Chrome, hàng đợi công việc) được lưu riêng trong thư mục dữ liệu người dùng của hệ điều hành (`~/.config/xT studio` trên Linux hoặc `%APPDATA%/xT studio` trên Windows), hoàn toàn tách biệt khỏi mã nguồn git.

## Kiểm tra mã nguồn

```bash
npm run check        # Kiểm tra cú pháp toàn bộ file JavaScript
npm test             # Chạy bộ kiểm thử tự động
```
