# Push Luxury Hotel to GitHub - part by part commits
# Run in PowerShell from this folder: .\push-parts.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

# Init repo if needed
if (-not (Test-Path .git)) {
    git init
    git branch -M main
    Write-Host "Git repo initialized."
}

function Add-AndCommit($files, $message) {
    $files | ForEach-Object { if (Test-Path $_) { git add $_ } }
    $staged = git diff --cached --name-only
    if ($staged) { git commit -m $message } else { Write-Host "  (skip: no files to commit)" }
}

# Part 1: Project setup
Add-AndCommit @("package.json", "package-lock.json", "vite.config.js", "index.html", ".gitignore") "chore: project setup (Vite, React, dependencies)"

# Part 2: App entry and global styles
Add-AndCommit @("src/main.jsx", "src/App.jsx", "src/index.css") "feat: app entry, router and global styles"

# Part 3: Layout components
Add-AndCommit @("src/components/Header.jsx", "src/components/Header.css", "src/components/Footer.jsx", "src/components/Footer.css", "src/components/Button.jsx", "src/components/Button.css") "feat: add Header, Footer and Button components"

# Part 4: Home page
Add-AndCommit @("src/pages/Home.jsx", "src/pages/Home.css") "feat: add Home page with hero, highlights and CTA"

# Part 5: Booking page
Add-AndCommit @("src/pages/Booking.jsx", "src/pages/Booking.css") "feat: add Booking page with form"

# Part 6: About page
Add-AndCommit @("src/pages/About.jsx", "src/pages/About.css") "feat: add About page (story, values, mission)"

# Part 7: Contact page
Add-AndCommit @("src/pages/Contact.jsx", "src/pages/Contact.css") "feat: add Contact page with form and info"

# Part 8: Public assets
Add-AndCommit @("public/logo.svg") "chore: add logo and favicon asset"

# Part 9: Docs and scripts
Add-AndCommit @("README.md", "GITHUB_SETUP.md", "push-parts.ps1") "docs: add README, GitHub setup guide and push script"

Write-Host ""
Write-Host "Done. 9 commits created. Now add your GitHub remote and push:"
Write-Host "  git remote add origin https://github.com/YOUR_USERNAME/luxury_hotel.git"
Write-Host "  git push -u origin main"
Write-Host ""
