# 🚀 QUICK START GUIDE

## Simple Retail Shop Manager - Get Running in 5 Minutes

### 📋 Prerequisites
- Node.js 16+ installed
- npm or yarn
- Git (optional, for GitHub deployment)
- Google Account (for Apps Script)

---

## ⚡ STEP 1: Setup (2 minutes)

### 1.1 Install Dependencies
```bash
npm install
```

### 1.2 Setup Environment
```bash
cp .env.example .env.local
```

### 1.3 Add Your Google Apps Script URL
Edit `.env.local`:
```
REACT_APP_APPSCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

---

## 🧪 STEP 2: Test Locally (2 minutes)

### 2.1 Start Development Server
```bash
npm start
```
Opens: http://localhost:3000

### 2.2 Test the Form
1. Go to Home page
2. Fill in the form (Name, Email, Phone)
3. Click "Get My Shop System"
4. Check your Google Sheet for the data ✓

### 2.3 Run Tests (Optional)
```bash
npm test
```

---

## 🚀 STEP 3: Deploy (1 minute)

### Option A: Deploy to Vercel (Recommended)

**Via GitHub (Easiest):**

1. Push to GitHub
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/simple-retail-shop-manager
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repo
4. Add environment variables:
   - `REACT_APP_APPSCRIPT_URL`: Your Apps Script URL
5. Click "Deploy"

**Via Vercel CLI:**

```bash
npm i -g vercel
vercel --prod
```

### Option B: Deploy to Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=build
```

---

## 📁 Project Structure

```
simple-retail-shop-manager/
├── src/
│   ├── components/          # Navigation, ErrorBoundary
│   ├── pages/               # Home, Features, FAQ, etc.
│   ├── services/            # API calls (api.js)
│   ├── tests/               # Unit tests
│   ├── App.jsx              # Main app component
│   ├── index.js             # Entry point
│   └── index.css            # Global styles
├── public/
│   └── index.html           # HTML template
├── scripts/
│   └── Code.gs              # Google Apps Script backend
├── docs/
│   ├── README.md            # Full documentation
│   ├── API.md               # API reference
│   ├── DEPLOYMENT.md        # Deployment guide
│   └── PROJECT_SUMMARY.md   # Architecture overview
├── .github/workflows/
│   └── deploy.yml           # GitHub Actions CI/CD
├── package.json             # Dependencies
├── .env.example             # Environment template
└── LICENSE                  # MIT License
```

---

## 🔗 Key Files

| File | Purpose |
|------|---------|
| `src/pages/Home.jsx` | Landing page + signup form |
| `src/pages/Features.jsx` | Feature showcase |
| `src/pages/Dashboard.jsx` | User dashboard |
| `src/services/api.js` | API integration |
| `scripts/Code.gs` | Google Apps Script backend |
| `.github/workflows/deploy.yml` | Auto deployment |

---

## 🆘 Troubleshooting

### Issue: Form not submitting
- Check `REACT_APP_APPSCRIPT_URL` in `.env.local`
- Ensure Google Apps Script is deployed as Web App
- Check browser console for errors (F12)

### Issue: Data not appearing in Google Sheet
- Verify sheet permissions
- Check Google Apps Script execution logs
- Ensure script is deployed correctly

### Issue: Build fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Documentation

- **README.md** - Complete setup and development guide
- **docs/API.md** - API endpoints and examples
- **docs/DEPLOYMENT.md** - Detailed deployment instructions
- **docs/PROJECT_SUMMARY.md** - Architecture overview

---

## 🎯 Next Steps

1. ✅ Setup local environment
2. ✅ Test form submission
3. ✅ Deploy Google Apps Script
4. ✅ Push to GitHub
5. ✅ Deploy to Vercel/Netlify
6. ✅ Monitor production

---

## 📞 Support

- Check **README.md** for detailed instructions
- See **docs/DEPLOYMENT.md** for deployment help
- Review **docs/API.md** for API reference
- Check GitHub Issues for common problems

---

## ✨ You're Ready!

Your Micro-SaaS product is ready to launch. 

**Happy coding! 🚀**

---

**Need more help?** See the full documentation in `docs/` folder.
