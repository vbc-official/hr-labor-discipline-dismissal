#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="062"
SKILL_SLUG="hr-labor-discipline-dismissal"
REPO_URL="https://github.com/vbc-official/hr-labor-discipline-dismissal.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Chứng cứ hành vi vi phạm" "Biên bản ghi nhận sự việc tại thời điểm xảy ra, dữ liệu camera/hệ thống, bảng chấm công, email xác nhận thiệt hại."
  printf '  - %s: %s\n' "Điều khoản NQLĐ bị vi phạm" "Trích dẫn chính xác điều khoản tương ứng trong Nội quy lao động đã đăng ký (hoặc Điều 125 BLLĐ đối với sa thải)."
  printf '  - %s: %s\n' "Tình trạng cá nhân NLĐ" "Xác nhận NLĐ có đang nghỉ ốm, nghỉ thai sản, nuôi con dưới 12 tháng tuổi, bị tạm giữ/tạm giam hay không."
  printf '  - %s: %s\n' "Thành phần bắt buộc tham dự họp" "Người có thẩm quyền xử lý kỷ luật, NLĐ vi phạm, tổ chức đại diện NLĐ tại cơ sở (hoặc Công đoàn cấp trên nếu chưa có CĐCS)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Hồ sơ chứng cứ vi phạm và Biên bản ghi nhận sự việc ban đầu."
  printf '%s\n' "2. [ ] Thông báo mời họp xử lý kỷ luật (kèm bằng chứng đã gửi trước >= 05 ngày làm việc)."
  printf '%s\n' "3. [ ] Biên bản cuộc họp xử lý kỷ luật lao động có chữ ký các bên tham dự."
  printf '%s\n' "4. [ ] Quyết định xử lý kỷ luật lao động (Khiển trách / Kéo dài nâng lương / Cách chức / Sa thải) đúng mẫu và thẩm quyền."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
