#!/usr/bin/env python3
"""Python runner and input validator for hr-labor-discipline-dismissal."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "062",
  "slug": "hr-labor-discipline-dismissal",
  "title": "Quy trình xử lý kỷ luật lao động và sa thải đúng trình tự pháp luật",
  "description": "Hướng dẫn từng bước thực hiện quy trình xử lý kỷ luật lao động (khiển trách, kéo dài nâng lương, cách chức, sa thải) đảm bảo đúng thời hiệu, thành phần tham dự, chứng cứ và trình tự theo Nghị định 145/2020/NĐ-CP tránh rủi ro bị tuyên sa thải trái luật.",
  "category": "Nhân sự, Lao động, Lương & BHXH 2026",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Chứng cứ hành vi vi phạm",
      "detail": "Biên bản ghi nhận sự việc tại thời điểm xảy ra, dữ liệu camera/hệ thống, bảng chấm công, email xác nhận thiệt hại."
    },
    {
      "field": "Điều khoản NQLĐ bị vi phạm",
      "detail": "Trích dẫn chính xác điều khoản tương ứng trong Nội quy lao động đã đăng ký (hoặc Điều 125 BLLĐ đối với sa thải)."
    },
    {
      "field": "Tình trạng cá nhân NLĐ",
      "detail": "Xác nhận NLĐ có đang nghỉ ốm, nghỉ thai sản, nuôi con dưới 12 tháng tuổi, bị tạm giữ/tạm giam hay không."
    },
    {
      "field": "Thành phần bắt buộc tham dự họp",
      "detail": "Người có thẩm quyền xử lý kỷ luật, NLĐ vi phạm, tổ chức đại diện NLĐ tại cơ sở (hoặc Công đoàn cấp trên nếu chưa có CĐCS)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện tiền đề, thời hiệu và trường hợp cấm xử lý",
      "actions": [
        "Kiểm tra thời hiệu xử lý kỷ luật: 06 tháng kể từ ngày xảy ra hành vi vi phạm (12 tháng nếu liên quan trực tiếp đến tài chính, tài sản, tiết lộ bí mật kinh doanh/công nghệ).",
        "Kiểm tra NLĐ không nằm trong thời gian cấm xử lý kỷ luật (nghỉ ốm đau, điều dưỡng, nghỉ việc được đồng ý, đang bị tạm giữ/tạm giam, lao động nữ mang thai, nghỉ thai sản, nuôi con dưới 12 tháng tuổi)."
      ]
    },
    {
      "stepTitle": "Thu thập chứng cứ và lập Biên bản vi phạm",
      "actions": [
        "Lập biên bản sự việc ngay khi phát hiện vi phạm (hoặc gửi thông báo yêu cầu giải trình đối với trường hợp tự ý bỏ việc 5 ngày cộng dồn trong 30 ngày / 20 ngày trong 365 ngày).",
        "Thông báo bằng văn bản cho tổ chức đại diện NLĐ tại cơ sở mà NLĐ đang là thành viên."
      ]
    },
    {
      "stepTitle": "Gửi Thông báo mời họp xử lý kỷ luật trước ít nhất 05 ngày làm việc",
      "actions": [
        "Gửi Thông báo họp (nêu rõ nội dung, thời gian, địa điểm, họ tên người bị xử lý, hành vi vi phạm) đến tất cả thành phần bắt buộc trước khi họp ít nhất 05 ngày làm việc.",
        "Thu thập xác nhận đã nhận thông báo của các bên; nếu có bên không thể tham dự thì thực hiện hoãn họp hoặc tiến hành họp vắng mặt đúng theo khoản 2 Điều 70 NĐ 145/2020/NĐ-CP."
      ]
    },
    {
      "stepTitle": "Tổ chức cuộc họp xử lý kỷ luật và lập Biên bản họp",
      "actions": [
        "Trình bày chứng cứ, để NLĐ tự bào chữa hoặc nhờ luật sư/tổ chức đại diện NLĐ bào chữa.",
        "Lập Biên bản cuộc họp xử lý kỷ luật, đọc lại cho mọi người nghe và ký xác nhận (nếu NLĐ không ký thì ghi rõ lý do vào biên bản)."
      ]
    },
    {
      "stepTitle": "Ban hành Quyết định xử lý kỷ luật và hoàn tất thủ tục sau kỷ luật",
      "actions": [
        "Người có thẩm quyền ký ban hành Quyết định xử lý kỷ luật trong thời hiệu quy định và gửi cho NLĐ, tổ chức đại diện NLĐ.",
        "Lưu ý: Không được áp dụng nhiều hình thức kỷ luật cho một hành vi vi phạm; thực hiện chốt sổ BHXH và thanh toán lương đến ngày cuối làm việc (nếu sa thải)."
      ]
    }
  ],
  "rules": [
    "Thời hiệu xử lý kỷ luật: 06 tháng (thông thường) hoặc 12 tháng (tài chính, tài sản, bí mật công nghệ/kinh doanh); kéo dài tối đa 60 ngày nếu hết thời gian cấm xử lý kỷ luật mà thời hiệu đã hết hoặc còn dưới 60 ngày.",
    "Quy tắc thông báo họp: Phải gửi thông báo trước ít nhất 05 ngày làm việc trước ngày tiến hành cuộc họp.",
    "Điều kiện sa thải vắng mặt: Chỉ được họp vắng mặt nếu đã thông báo hợp lệ mà một trong các thành phần không xác nhận tham dự hoặc đã xác nhận nhưng không đến họp."
  ],
  "pitfalls": [
    "Mời họp kỷ luật gấp (chỉ báo trước 1-2 ngày) hoặc không mời tổ chức đại diện NLĐ tham dự khiến tòa án tuyên hủy quyết định sa thải do vi phạm trình tự.",
    "Sa thải lao động nữ đang mang thai hoặc nuôi con dưới 12 tháng tuổi (vi phạm điều cấm tuyệt đối trong thời gian bảo vệ).",
    "Ra quyết định sa thải quá thời hiệu 06 tháng/12 tháng hoặc thiếu chứng cứ chứng minh hành vi vi phạm gây thiệt hại."
  ],
  "checklist": [
    "Hồ sơ chứng cứ vi phạm và Biên bản ghi nhận sự việc ban đầu.",
    "Thông báo mời họp xử lý kỷ luật (kèm bằng chứng đã gửi trước >= 05 ngày làm việc).",
    "Biên bản cuộc họp xử lý kỷ luật lao động có chữ ký các bên tham dự.",
    "Quyết định xử lý kỷ luật lao động (Khiển trách / Kéo dài nâng lương / Cách chức / Sa thải) đúng mẫu và thẩm quyền."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
