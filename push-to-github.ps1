# PowerShell script to push changes to GitHub
# Make sure you're in your project directory before running this

Write-Host "🚀 Pushing changes to GitHub..." -ForegroundColor Green

# Add all changes
git add .

# Check if there are changes to commit
$status = git status --porcelain
if ($status) {
    Write-Host "📝 Changes detected, creating commit..." -ForegroundColor Yellow
    
    # Commit with a descriptive message
    git commit -m "Improve touch interactions and mobile UX

- Fixed clunky touch interactions with better gesture detection
- Made maps always visible without prompts
- Improved image carousel swiping (independent from card swiping)
- Added subtle floating leaf background animation
- Optimized mobile scaling and content visibility
- Enhanced scrolling and touch responsiveness"

    # Push to main branch (change to 'master' if that's your default branch)
    git push origin main
    
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
} else {
    Write-Host "ℹ️ No changes to commit." -ForegroundColor Blue
}

Write-Host "🎉 Done!" -ForegroundColor Magenta