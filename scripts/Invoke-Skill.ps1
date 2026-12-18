<#
.SYNOPSIS
PowerShell runner for standalone skill repository hr-labor-discipline-dismissal.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/hr-labor-discipline-dismissal'
)

$ErrorActionPreference = 'Stop'
$SkillId = '062'
$SkillSlug = 'hr-labor-discipline-dismissal'
$RepoUrl = 'https://github.com/vbc-official/hr-labor-discipline-dismissal.git'

$RequiredInputs = @(
    @{ Field = 'Chứng cứ hành vi vi phạm'; Detail = 'Biên bản ghi nhận sự việc tại thời điểm xảy ra, dữ liệu camera/hệ thống, bảng chấm công, email xác nhận thiệt hại.' },
    @{ Field = 'Điều khoản NQLĐ bị vi phạm'; Detail = 'Trích dẫn chính xác điều khoản tương ứng trong Nội quy lao động đã đăng ký (hoặc Điều 125 BLLĐ đối với sa thải).' },
    @{ Field = 'Tình trạng cá nhân NLĐ'; Detail = 'Xác nhận NLĐ có đang nghỉ ốm, nghỉ thai sản, nuôi con dưới 12 tháng tuổi, bị tạm giữ/tạm giam hay không.' },
    @{ Field = 'Thành phần bắt buộc tham dự họp'; Detail = 'Người có thẩm quyền xử lý kỷ luật, NLĐ vi phạm, tổ chức đại diện NLĐ tại cơ sở (hoặc Công đoàn cấp trên nếu chưa có CĐCS).' }
)
$Checklist = @(
    'Hồ sơ chứng cứ vi phạm và Biên bản ghi nhận sự việc ban đầu.',
    'Thông báo mời họp xử lý kỷ luật (kèm bằng chứng đã gửi trước >= 05 ngày làm việc).',
    'Biên bản cuộc họp xử lý kỷ luật lao động có chữ ký các bên tham dự.',
    'Quyết định xử lý kỷ luật lao động (Khiển trách / Kéo dài nâng lương / Cách chức / Sa thải) đúng mẫu và thẩm quyền.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Quy trình xử lý kỷ luật lao động và sa thải đúng trình tự pháp luật'
            Category = 'Nhân sự, Lao động, Lương & BHXH 2026'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
