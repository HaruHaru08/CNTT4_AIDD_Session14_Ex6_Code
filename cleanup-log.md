# Nhật ký dọn `src/pricing.js`

| Bước | Nhiệm vụ | Commit | Kết quả test | Mô hình agent | Preset quyền | Hộp hỏi đã thấy | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Đặt tên rõ nghĩa cho biến `k`, `t`, `m`, `s` và đổi `==` thành `===` | `1453e4f` | 15/15 pass | Gemini | `Request Review` | `Không hiện hộp hỏi` | Chỉ sửa `src/pricing.js`, `test/` không đổi |
| 2 | Gom ba khối tính tiền theo kg của `calculatePrice` vào bảng giá `KG_SERVICES` | `80d4aff` | 15/15 pass | Gemini | `Request Review` | `Không hiện hộp hỏi` | Chỉ sửa `src/pricing.js`, `test/` không đổi |
| 3 | Cho `invoiceLine` dùng chung bảng giá `KG_SERVICES` và tách `billableKg` | `7ee95eb` | 15/15 pass | Gemini | `Request Review` | `Không hiện hộp hỏi` | Chỉ sửa `src/pricing.js`, `test/` không đổi |
