import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
