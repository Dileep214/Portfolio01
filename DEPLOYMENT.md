# GitHub Pages Deployment Guide

## ✅ Your Portfolio is Ready!

All paths have been updated to work perfectly with GitHub Pages. Here's what's been done:

### Changes Made:
1. ✅ All image paths updated to use `./` prefix
2. ✅ CSS and JavaScript paths updated
3. ✅ Social media links configured (LinkedIn & GitHub)
4. ✅ Contact form configured with Web3Forms API
5. ✅ Missing sections commented out (Resume download, Internships)
6. ✅ All certificate modal paths updated

### 📤 How to Deploy:

#### Step 1: Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial portfolio deployment"
```

#### Step 2: Connect to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git
git branch -M main
git push -u origin main
```

#### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** in the left sidebar
4. Under **Source**, select:
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**

#### Step 4: Access Your Site
Your portfolio will be live at:
```
https://dileep214.github.io/Portfolio01/
```

**Note**: The paths in index.html are hardcoded for `/Portfolio01/`. If you change the repository name, update the paths in index.html accordingly.

### 🔗 Important Links Already Configured:
- ✅ AI Resume Builder: https://dileep214.github.io/AI-Generator/
- ✅ LinkedIn: https://www.linkedin.com/in/dileep-komarthi
- ✅ GitHub: https://github.com/dileep214

### 📝 Optional: Add Later
These sections are commented out and can be re-enabled when you add the files:
1. **Resume Download** - Add `DileepKumarResume.1.1.pdf` to root directory
2. **Internships Section** - Add certificate images to `assets/certifications/`:
   - `cybersecurity-internship.jpg`
   - `employability-skills-internship.jpg`

To re-enable these sections, simply uncomment them in `index.html` (search for the section and remove the `<!-- -->` comments).

### ⚙️ Form Configuration
The contact form is ready! Make sure your Web3Forms API key is valid:
- Current key: `e54faf4c-3996-48bc-b0b2-d7df3cee4717`
- Emails will be sent to: dileepkomarthi@gmail.com

### 🎨 Test Locally
Before deploying, you can test locally by opening `index.html` in your browser.

### 🚨 Common Issues
1. **Images not loading**: Make sure all image files are committed to the repository
2. **CSS not applying**: Verify that the `css/style.css` file exists
3. **JavaScript not working**: Check that `js/main.js` exists

---

**Your portfolio is production-ready!** 🎉

