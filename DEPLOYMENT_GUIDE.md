# 🚀 EMBERIA Deployment Guide

This guide will help you deploy your EMBERIA restaurant website to the web for free.

## 📋 Pre-Deployment Checklist

Before deploying, ensure:
- ✅ All images are loading correctly
- ✅ Order modal is working
- ✅ Navigation works on all pages
- ✅ Contact form displays success message
- ✅ Website looks good on mobile and desktop

## 🌐 Deployment Options

### Option 1: GitHub Pages (Recommended - Free & Easy)

**Step 1: Create a GitHub Account**
1. Go to [github.com](https://github.com)
2. Click "Sign up" and create a free account

**Step 2: Create a New Repository**
1. Click the "+" icon in the top right
2. Select "New repository"
3. Name it: `emberia-restaurant` (or any name you like)
4. Make it **Public**
5. Click "Create repository"

**Step 3: Upload Your Files**
1. On the repository page, click "uploading an existing file"
2. Drag and drop ALL files from `C:\Users\ADMIN\.gemini\antigravity\scratch\food-website\`:
   - `index.html`
   - `menu.html`
   - `about.html`
   - `gallery.html`
   - `contact.html`
   - `styles.css`
   - `script.js`
   - `README.md`
3. Click "Commit changes"

**Step 4: Enable GitHub Pages**
1. Go to repository "Settings"
2. Click "Pages" in the left sidebar
3. Under "Source", select "main" branch
4. Click "Save"
5. Wait 2-3 minutes

**Step 5: Access Your Website**
Your site will be live at:
```
https://YOUR-USERNAME.github.io/emberia-restaurant/
```

---

### Option 2: Netlify (Free with Drag & Drop)

**Step 1: Create Netlify Account**
1. Go to [netlify.com](https://www.netlify.com)
2. Click "Sign up" (can use GitHub, Google, or Email)

**Step 2: Deploy**
1. Click "Add new site" → "Deploy manually"
2. Drag the entire `food-website` folder into the upload area
3. Wait for deployment (usually 30 seconds)

**Step 3: Access Your Website**
Netlify will give you a URL like:
```
https://random-name-12345.netlify.app
```

**Step 4: (Optional) Custom Domain**
1. Click "Domain settings"
2. Click "Add custom domain"
3. Follow instructions to connect your domain

---

### Option 3: Vercel (Free & Fast)

**Step 1: Create Vercel Account**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub, GitLab, or Email

**Step 2: Deploy**
1. Click "Add New" → "Project"
2. If using GitHub: Import your repository
3. If manual: Drag and drop your folder
4. Click "Deploy"

**Step 3: Access Your Website**
Your site will be at:
```
https://emberia-restaurant.vercel.app
```

---

### Option 4: Render (Free Static Site)

**Step 1: Create Render Account**
1. Go to [render.com](https://render.com)
2. Sign up for free

**Step 2: Deploy**
1. Click "New" → "Static Site"
2. Connect your GitHub repository OR
3. Use "Deploy from Git" with manual upload
4. Click "Create Static Site"

---

## 🎨 Custom Domain (Optional)

If you want a custom domain like `www.emberia-restaurant.com`:

1. **Buy a domain** from:
   - Namecheap (~$10/year)
   - GoDaddy
   - Google Domains

2. **Connect to your hosting**:
   - GitHub Pages: Add CNAME file
   - Netlify/Vercel/Render: Use their domain settings

---

## 🔧 Quick Deploy via Git (For GitHub Pages)

If you have Git installed, run these commands in PowerShell:

```powershell
# Navigate to your project
cd C:\Users\ADMIN\.gemini\antigravity\scratch\food-website

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - EMBERIA Restaurant Website"

# Add your GitHub repository (replace with your URL)
git remote add origin https://github.com/YOUR-USERNAME/emberia-restaurant.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in repository settings.

---

## 📱 Testing Your Deployed Site

After deployment, test:
1. ✅ All 5 pages load correctly
2. ✅ Images appear properly
3. ✅ Order modal works when clicking menu items
4. ✅ Navigation menu works
5. ✅ Contact form shows success message
6. ✅ Mobile responsiveness (test on phone)
7. ✅ All 48 menu items display correctly

---

## 🐛 Common Issues & Fixes

### Images Not Loading
- **Cause**: Unsplash URLs might be blocked
- **Fix**: Download images and host them locally in an `images/` folder

### Modal Not Working
- **Cause**: JavaScript not loading
- **Fix**: Check browser console for errors (F12)

### Pages Not Found
- **Cause**: Case-sensitive URLs
- **Fix**: Ensure all links use lowercase filenames

### Styling Broken
- **Cause**: CSS file path incorrect
- **Fix**: Verify `styles.css` is in the same folder as HTML files

---

## 🎉 You're Live!

Once deployed, share your website:
- 📧 Email the link to friends and family
- 📱 Share on social media
- 💼 Add to your portfolio
- 🔗 Include in your resume

---

## 🔄 Updating Your Website

To make changes after deployment:

**GitHub Pages:**
1. Edit files on GitHub directly, OR
2. Upload new files to replace old ones

**Netlify/Vercel/Render:**
1. Drag and drop updated folder, OR
2. Connect to GitHub for automatic updates

---

## 💡 Next Steps

Consider adding:
- 🔐 Online ordering integration (Stripe, PayPal)
- 📊 Google Analytics for visitor tracking
- 🗺️ Google Maps integration
- 📧 Email newsletter signup
- ⭐ Customer reviews section
- 🎫 Reservation system

---

## 📞 Need Help?

If you encounter issues:
1. Check the browser console (F12) for errors
2. Verify all files are uploaded
3. Clear browser cache and refresh
4. Check hosting platform's documentation

---

**Congratulations on building EMBERIA! 🔥🍽️**

Your restaurant website is ready to serve customers worldwide!
