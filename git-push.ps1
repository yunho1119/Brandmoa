# BrandMoa Git Push 스크립트
# 사용법: .\git-push.ps1 "커밋 메시지"

param(
    [string]$message = "코드 업데이트"
)

Write-Host "🔄 Git Push 시작..." -ForegroundColor Cyan
Write-Host ""

# 변경사항 추가
Write-Host "📦 변경사항 추가 중..." -ForegroundColor Yellow
git add .

# 상태 확인
$status = git status --short
if ($status) {
    Write-Host "변경된 파일:" -ForegroundColor Green
    git status --short
    Write-Host ""
    
    # 커밋
    Write-Host "💾 커밋 중: $message" -ForegroundColor Yellow
    git commit -m $message
    
    # 푸시
    Write-Host "🚀 GitHub에 업로드 중..." -ForegroundColor Yellow
    git push
    
    Write-Host ""
    Write-Host "✅ 완료! GitHub에 업로드되었습니다." -ForegroundColor Green
} else {
    Write-Host "ℹ️  변경사항이 없습니다." -ForegroundColor Cyan
}

Write-Host ""
Write-Host "🔗 GitHub: https://github.com/yunho1119/Brandmoa" -ForegroundColor Blue

