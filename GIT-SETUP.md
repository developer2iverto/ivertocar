# Git setup and push troubleshooting

1. Create a repository on GitHub named `carshowroom-main` (or your preferred name).
   Copy the HTTPS URL shown by GitHub. Example:
   https://github.com/YOUR_GITHUB_USERNAME/carshowroom-main.git

2. Open terminal in `D:\carshowroom-main` (Git Bash, PowerShell, or CMD).

3. Run these commands (copy-paste, replace YOUR_GITHUB_USERNAME exactly — do NOT add <> or a trailing slash):

   git init
   git status
   git add -A
   git commit -m "Initial commit: migrate to Vite"
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/carshowroom-main.git
   git branch -M main
   git push -u origin main

4. If `git remote add origin ...` errors because origin exists, run:
   git remote remove origin
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/carshowroom-main.git

   Or update URL:
   git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/carshowroom-main.git

5. Troubleshooting:
   - "remote: Repository not found" — check the repo URL exactly and that the repo exists under your account or organization.
   - Authentication: for HTTPS, use a Personal Access Token (PAT) instead of your GitHub password when prompted. For SSH, add your public key to GitHub and use the SSH repo URL:
     git remote set-url origin git@github.com:YOUR_GITHUB_USERNAME/carshowroom-main.git
   - To see current remotes:
     git remote -v

6. If you still get errors, run:
   git remote -v
   git status
   and share the exact output (no angle brackets). I'll tell you the precise next step.

# Fix remote URL and push (copy/paste)

The URL you posted is incorrect because it contains `>` and has `@` in the wrong place:
Example of a wrong URL you wrote:
https://github.com/YOUR_GITHUB_DEVELOPER@IVERTO>AI/carshowroom-main.git

Correct URL formats (pick one):

- HTTPS (recommended for beginners):
  https://github.com/YOUR_GITHUB_USERNAME/carshowroom-main.git

- SSH (if you set up SSH keys):
  git@github.com:YOUR_GITHUB_USERNAME/carshowroom-main.git

Commands to fix and push (run inside D:\carshowroom-main):

1. (Optional) remove a bad origin if it exists:
   git remote remove origin

2. Add the correct origin (example uses HTTPS — replace YOUR_GITHUB_USERNAME):
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/carshowroom-main.git

   OR (SSH):
   git remote add origin git@github.com:YOUR_GITHUB_USERNAME/carshowroom-main.git

3. Ensure branch name and push:
   git branch -M main
   git push -u origin main

Checks and troubleshooting:
- See current remotes:
  git remote -v

- Update an existing origin without removing:
  git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/carshowroom-main.git

Notes:
- Do NOT type angle brackets `<` or `>` around the URL.
- Do NOT add a trailing slash at the end of the URL.
- If "repository not found" persists, verify the repo exists under your GitHub account and you have permission.
- For HTTPS authentication on GitHub, use a Personal Access Token (PAT) when prompted for a password.
