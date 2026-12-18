# Quy trình xử lý kỷ luật lao động và sa thải đúng trình tự pháp luật

> **Nhóm chuyên môn:** Nhân sự, Lao động, Lương & BHXH 2026 | **Kho độc lập:** `vbc-official/hr-labor-discipline-dismissal` | **Giấy phép:** MIT

Hướng dẫn từng bước thực hiện quy trình xử lý kỷ luật lao động (khiển trách, kéo dài nâng lương, cách chức, sa thải) đảm bảo đúng thời hiệu, thành phần tham dự, chứng cứ và trình tự theo Nghị định 145/2020/NĐ-CP tránh rủi ro bị tuyên sa thải trái luật.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Quy trình xử lý kỷ luật lao động và sa thải đúng trình tự pháp luật** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi nhân sự có hành vi vi phạm Nội quy lao động hoặc hành vi thuộc diện bị sa thải theo Điều 125 BLLĐ 2019 (trộm cắp, tham ô, tiết lộ bí mật, tự ý bỏ việc 5 ngày cộng dồn trong 30 ngày...).
- Khi cần tổ chức cuộc họp xử lý kỷ luật lao động hợp pháp để ra Quyết định kỷ luật.
- Khi đánh giá hồ sơ chứng cứ vi phạm trước khi mời họp kỷ luật.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `hr-labor-discipline-dismissal` để thực hiện: Quy trình xử lý kỷ luật lao động và sa thải đúng trình tự pháp luật."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Quy trình xử lý kỷ luật lao động và sa thải đúng trình tự pháp luật."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Quy trình xử lý kỷ luật lao động và sa thải đúng trình tự pháp luật."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Bộ luật Lao động 2019 (Điều 122 đến Điều 131 về nguyên tắc, trình tự, thời hiệu, hình thức xử lý kỷ luật và các trường hợp không được xử lý kỷ luật).
- Nghị định 145/2020/NĐ-CP (Điều 70 trình tự, thủ tục xử lý kỷ luật lao động).
- Bộ luật Tố tụng dân sự 2015 và thực tiễn xét xử án lao động của Tòa án nhân dân tối cao về tính hợp pháp của quyết định sa thải.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Chứng cứ hành vi vi phạm** | Biên bản ghi nhận sự việc tại thời điểm xảy ra, dữ liệu camera/hệ thống, bảng chấm công, email xác nhận thiệt hại. |
| **Điều khoản NQLĐ bị vi phạm** | Trích dẫn chính xác điều khoản tương ứng trong Nội quy lao động đã đăng ký (hoặc Điều 125 BLLĐ đối với sa thải). |
| **Tình trạng cá nhân NLĐ** | Xác nhận NLĐ có đang nghỉ ốm, nghỉ thai sản, nuôi con dưới 12 tháng tuổi, bị tạm giữ/tạm giam hay không. |
| **Thành phần bắt buộc tham dự họp** | Người có thẩm quyền xử lý kỷ luật, NLĐ vi phạm, tổ chức đại diện NLĐ tại cơ sở (hoặc Công đoàn cấp trên nếu chưa có CĐCS). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Chứng cứ hành vi vi phạm": "<Biên bản ghi nhận sự việc tại thời điểm xảy ra, >",
  "Điều khoản NQLĐ bị vi phạm": "<Trích dẫn chính xác điều khoản tương ứng trong N>",
  "Tình trạng cá nhân NLĐ": "<Xác nhận NLĐ có đang nghỉ ốm, nghỉ thai sản, nuô>",
  "Thành phần bắt buộc tham dự họp": "<Người có thẩm quyền xử lý kỷ luật, NLĐ vi phạm, >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra điều kiện tiền đề, thời hiệu và trường hợp cấm xử lý
  - Kiểm tra thời hiệu xử lý kỷ luật: 06 tháng kể từ ngày xảy ra hành vi vi phạm (12 tháng nếu liên quan trực tiếp đến tài chính, tài sản, tiết lộ bí mật kinh doanh/công nghệ).
  - Kiểm tra NLĐ không nằm trong thời gian cấm xử lý kỷ luật (nghỉ ốm đau, điều dưỡng, nghỉ việc được đồng ý, đang bị tạm giữ/tạm giam, lao động nữ mang thai, nghỉ thai sản, nuôi con dưới 12 tháng tuổi).

### Bước 2: Thu thập chứng cứ và lập Biên bản vi phạm
  - Lập biên bản sự việc ngay khi phát hiện vi phạm (hoặc gửi thông báo yêu cầu giải trình đối với trường hợp tự ý bỏ việc 5 ngày cộng dồn trong 30 ngày / 20 ngày trong 365 ngày).
  - Thông báo bằng văn bản cho tổ chức đại diện NLĐ tại cơ sở mà NLĐ đang là thành viên.

### Bước 3: Gửi Thông báo mời họp xử lý kỷ luật trước ít nhất 05 ngày làm việc
  - Gửi Thông báo họp (nêu rõ nội dung, thời gian, địa điểm, họ tên người bị xử lý, hành vi vi phạm) đến tất cả thành phần bắt buộc trước khi họp ít nhất 05 ngày làm việc.
  - Thu thập xác nhận đã nhận thông báo của các bên; nếu có bên không thể tham dự thì thực hiện hoãn họp hoặc tiến hành họp vắng mặt đúng theo khoản 2 Điều 70 NĐ 145/2020/NĐ-CP.

### Bước 4: Tổ chức cuộc họp xử lý kỷ luật và lập Biên bản họp
  - Trình bày chứng cứ, để NLĐ tự bào chữa hoặc nhờ luật sư/tổ chức đại diện NLĐ bào chữa.
  - Lập Biên bản cuộc họp xử lý kỷ luật, đọc lại cho mọi người nghe và ký xác nhận (nếu NLĐ không ký thì ghi rõ lý do vào biên bản).

### Bước 5: Ban hành Quyết định xử lý kỷ luật và hoàn tất thủ tục sau kỷ luật
  - Người có thẩm quyền ký ban hành Quyết định xử lý kỷ luật trong thời hiệu quy định và gửi cho NLĐ, tổ chức đại diện NLĐ.
  - Lưu ý: Không được áp dụng nhiều hình thức kỷ luật cho một hành vi vi phạm; thực hiện chốt sổ BHXH và thanh toán lương đến ngày cuối làm việc (nếu sa thải).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Thời hiệu xử lý kỷ luật: 06 tháng (thông thường) hoặc 12 tháng (tài chính, tài sản, bí mật công nghệ/kinh doanh); kéo dài tối đa 60 ngày nếu hết thời gian cấm xử lý kỷ luật mà thời hiệu đã hết hoặc còn dưới 60 ngày.
- Quy tắc thông báo họp: Phải gửi thông báo trước ít nhất 05 ngày làm việc trước ngày tiến hành cuộc họp.
- Điều kiện sa thải vắng mặt: Chỉ được họp vắng mặt nếu đã thông báo hợp lệ mà một trong các thành phần không xác nhận tham dự hoặc đã xác nhận nhưng không đến họp.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Mời họp kỷ luật gấp (chỉ báo trước 1-2 ngày) hoặc không mời tổ chức đại diện NLĐ tham dự khiến tòa án tuyên hủy quyết định sa thải do vi phạm trình tự.
- [!] Sa thải lao động nữ đang mang thai hoặc nuôi con dưới 12 tháng tuổi (vi phạm điều cấm tuyệt đối trong thời gian bảo vệ).
- [!] Ra quyết định sa thải quá thời hiệu 06 tháng/12 tháng hoặc thiếu chứng cứ chứng minh hành vi vi phạm gây thiệt hại.

### Checklist đầu ra bắt buộc
- [ ] Hồ sơ chứng cứ vi phạm và Biên bản ghi nhận sự việc ban đầu.
- [ ] Thông báo mời họp xử lý kỷ luật (kèm bằng chứng đã gửi trước >= 05 ngày làm việc).
- [ ] Biên bản cuộc họp xử lý kỷ luật lao động có chữ ký các bên tham dự.
- [ ] Quyết định xử lý kỷ luật lao động (Khiển trách / Kéo dài nâng lương / Cách chức / Sa thải) đúng mẫu và thẩm quyền.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/hr-labor-discipline-dismissal.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\hr-labor-discipline-dismissal` (Windows) hoặc `~/.gemini/config/plugins/hr-labor-discipline-dismissal` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/hr-labor-discipline-dismissal/` vào `.agents/skills/hr-labor-discipline-dismissal` hoặc `.claude/skills/hr-labor-discipline-dismissal`.

### Cấu trúc tệp trong Repository
```text
hr-labor-discipline-dismissal/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/hr-labor-discipline-dismissal/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
