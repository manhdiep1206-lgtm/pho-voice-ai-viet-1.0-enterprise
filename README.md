# PHỐ VOICE AI VIỆT 1.0 – Enterprise

PWA tạo giọng đọc trên điện thoại, triển khai bằng Netlify.

## Chức năng đã hoạt động

- Giao diện tiếng Việt tối ưu điện thoại.
- Nhập tối đa 5.000 ký tự.
- Chọn giọng, phong cách, tốc độ, MP3/WAV.
- Nghe thử miễn phí bằng giọng có sẵn trên điện thoại.
- Tạo giọng AI qua Netlify Function, API key không lộ ra trình duyệt.
- Nghe, tải file, lưu tối đa 30 dự án trên thiết bị.
- Cài ra màn hình chính như ứng dụng PWA.
- Khung “Phòng giọng cá nhân” và quy tắc đồng ý đã chuẩn bị; chưa bật voice cloning.

## Triển khai nhanh lên Netlify

1. Giải nén và tải toàn bộ thư mục lên một GitHub Repository.
2. Trong Netlify chọn **Add new project → Import an existing project**.
3. Chọn repository vừa tải lên.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Vào **Project configuration → Environment variables**, thêm:
   - `OPENAI_API_KEY`: khóa API của bạn.
   - `OPENAI_TTS_MODEL`: `gpt-4o-mini-tts`
   - `OPENAI_TTS_VOICE`: `alloy`
   - `MAX_TEXT_LENGTH`: `5000`
7. Chọn Deploy hoặc Redeploy.
8. Mở đường dẫn Netlify trên Chrome điện thoại → menu ba chấm → **Thêm vào màn hình chính**.

## Chạy trên máy tính để kiểm tra

```bash
npm install
npm run dev
```

Tạo file `.env` theo `.env.example` trước khi chạy.

## Bảo mật

- Không đặt API key trong `public/app.js` hoặc bất kỳ tệp frontend nào.
- Chỉ sao chép giọng của chính mình hoặc người đã đồng ý rõ ràng.
- Voice cloning chưa được bật mặc định. Khi tích hợp nhà cung cấp, cần thêm xác minh câu đọc ngẫu nhiên, lưu bằng chứng đồng ý, nhật ký và khả năng xóa giọng.

## Cấu trúc

- `public/`: PWA giao diện người dùng.
- `netlify/functions/speech.mjs`: API tạo giọng.
- `netlify/functions/health.mjs`: kiểm tra trạng thái.
- `netlify.toml`: cấu hình triển khai.
