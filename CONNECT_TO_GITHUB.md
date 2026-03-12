# Connect this project to GitHub

Your repo: **https://github.com/MikeWhite29/MLBStartingLineupMemory**

**One-time setup (if you haven’t already):** Tell Git who you are (use your name and the email tied to your GitHub account):

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Then run these in **Git Bash** (or any terminal where `git` works):

```bash
cd "c:/Users/mikew/OneDrive/Desktop/MyCursorProjects/MLBStartingLineupMemory"
git init
git add .
git commit -m "Initial commit: MLB Starting Lineup Memory app"
git branch -M main
git remote add origin https://github.com/MikeWhite29/MLBStartingLineupMemory.git
git push -u origin main
```

If you're prompted for credentials, use a [Personal Access Token](https://github.com/settings/tokens) as the password (GitHub no longer accepts account passwords for git over HTTPS).
