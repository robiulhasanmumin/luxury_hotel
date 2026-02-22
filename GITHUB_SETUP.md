# Create GitHub repo: luxury_hotel

Use one of the methods below. Run commands in **PowerShell** or **Command Prompt** (not Git Bash if you see errors).

---

## Part-by-part commits (recommended)

To push with **9 separate commits** (setup, app, components, each page, assets, docs):

1. Open **PowerShell** and go to the project folder:
   ```powershell
   cd "c:\Users\ACER\OneDrive\Desktop\PH\Milestone_13\project\Luxury_hotel"
   ```
2. Run the script:
   ```powershell
   .\push-parts.ps1
   ```
3. Create the repo on GitHub: [github.com/new](https://github.com/new) → name: **luxury_hotel** → Create.
4. Add remote and push (replace `YOUR_USERNAME`):
   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/luxury_hotel.git
   git push -u origin main
   ```

Commit list: (1) project setup, (2) app entry & styles, (3) Header/Footer/Button, (4) Home, (5) Booking, (6) About, (7) Contact, (8) logo, (9) docs.

---

## Option A: GitHub CLI (if installed)

1. Open PowerShell or Command Prompt.
2. Go to your project:
   ```bash
   cd "c:\Users\ACER\OneDrive\Desktop\PH\Milestone_13\project\Luxury_hotel"
   ```
3. Log in to GitHub (if needed):
   ```bash
   gh auth login
   ```
4. Create the repo and push (creates **luxury_hotel** under your account):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Luxury Hotel website"
   gh repo create luxury_hotel --public --source=. --remote=origin --push
   ```

Done. Repo URL will be: `https://github.com/YOUR_USERNAME/luxury_hotel`

---

## Option B: Create repo on GitHub, then push

1. **Create the repo on GitHub**
   - Go to [https://github.com/new](https://github.com/new)
   - Repository name: **luxury_hotel**
   - Choose Public (or Private)
   - Do **not** add a README, .gitignore, or license (you already have files).
   - Click **Create repository**.

2. **Push your project from your PC**
   - Open **PowerShell** or **Command Prompt**.
   - Go to your project:
     ```bash
     cd "c:\Users\ACER\OneDrive\Desktop\PH\Milestone_13\project\Luxury_hotel"
     ```
   - Init and push (replace `YOUR_USERNAME` with your GitHub username):
     ```bash
     git init
     git add .
     git commit -m "Initial commit: Luxury Hotel website"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/luxury_hotel.git
     git push -u origin main
     ```
   - If GitHub asks for login, use your username and a **Personal Access Token** as the password (not your normal password).

---

## After pushing

- Repo: `https://github.com/YOUR_USERNAME/luxury_hotel`
- To install GitHub CLI: [https://cli.github.com/](https://cli.github.com/)
