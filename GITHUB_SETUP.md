# Create GitHub repo: luxury_hotel

Your project already has **9 part-by-part commits** on branch `main`. Create the repo on GitHub, then push.

---

## Push (commits are ready)

1. **Create the repo on GitHub**
   - Open: [https://github.com/new](https://github.com/new)
   - Repository name: **luxury_hotel**
   - Public → **Create repository** (do not add README, .gitignore, or license).

2. **Push from your project folder** (PowerShell or Command Prompt):
   ```powershell
   cd "c:\Users\ACER\OneDrive\Desktop\PH\Milestone_13\project\Luxury_hotel"
   git remote add origin https://github.com/YOUR_USERNAME/luxury_hotel.git
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` with your GitHub username.

3. If GitHub asks for a password, use a **Personal Access Token** (Settings → Developer settings → Personal access tokens), not your account password.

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
