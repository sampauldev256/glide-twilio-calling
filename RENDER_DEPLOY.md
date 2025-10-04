# 🚀 Render Deployment Guide

## 📋 Step-by-Step Render Deployment

### Step 1: Push to GitHub

**First, create a GitHub repository:**

1. Go to **GitHub.com**
2. Click **"New repository"**
3. Repository name: **`glide-twilio-calling`**
4. Make it **Public** (required for Render free tier)
5. **Don't** initialize with README
6. Click **"Create repository"**

**Then push your code:**

```bash
# Add GitHub remote (replace YOURUSERNAME with your GitHub username)
git remote add origin https://github.com/YOURUSERNAME/glide-twilio-calling.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Render

1. **Go to:** https://render.com
2. **Sign up/Login** with your GitHub account
3. **Click "New Web Service"**
4. **Connect your GitHub repository:**
   - Select **"Connect a repository"**
   - Choose **`glide-twilio-calling`**
   - Click **"Connect"**

### Step 3: Configure Your Service

**Basic Settings:**
- **Name:** `glide-twilio-calling` (or your preferred name)
- **Region:** Choose closest to your location
- **Branch:** `main`
- **Runtime:** `Node`

**Build & Deploy Settings:**
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Instance Type:**
- **Free** (select this for free tier)

### Step 4: Add Environment Variables

**Click "Advanced" and add these environment variables:**

| Key | Value |
|-----|-------|
| `TWILIO_ACCOUNT_SID` | Your Twilio Account SID (starts with AC...) |
| `TWILIO_API_KEY` | Your Twilio API Key SID (starts with SK...) |
| `TWILIO_API_SECRET` | Your Twilio API Secret |
| `TWILIO_TWIML_APP_SID` | Your TwiML Application SID (starts with AP...) |
| `NODE_ENV` | `production` |

### Step 5: Deploy!

1. **Click "Create Web Service"**
2. **Wait for deployment** (5-10 minutes)
3. **Your live URL will be:** `https://glide-twilio-calling.onrender.com`

## 🔗 Your Live URLs

Once deployed, you'll have:

- **Health Check:** `https://glide-twilio-calling.onrender.com/health`
- **API Endpoint:** `https://glide-twilio-calling.onrender.com/initiate-call`
- **Phone Interface:** `https://glide-twilio-calling.onrender.com/phone.html`
- **API Demo:** `https://glide-twilio-calling.onrender.com/api-demo.html`

## 📱 Update Your Glide Configuration

**In your Glide API call, change the endpoint to:**

```
https://glide-twilio-calling.onrender.com/initiate-call
```

**Complete Glide setup:**
- **Action:** Call API
- **Method:** POST
- **Endpoint:** `https://glide-twilio-calling.onrender.com/initiate-call`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "phoneNumber": "{{Contact Phone}}",
  "driverName": "{{Driver Name}}",
  "contactName": "{{Contact Name}}"
}
```

## 🧪 Test Your Deployment

**1. Test Health Check:**
Visit: `https://glide-twilio-calling.onrender.com/health`

Should return:
```json
{
  "status": "OK",
  "message": "Twilio calling server is running"
}
```

**2. Test API Demo:**
Visit: `https://glide-twilio-calling.onrender.com/api-demo.html`

**3. Test API Call:**
```javascript
fetch('https://glide-twilio-calling.onrender.com/initiate-call', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    phoneNumber: '+15551234567',
    driverName: 'Test Driver',
    contactName: 'Test Contact'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

## ⚠️ Render Free Tier Notes

**Free Tier Includes:**
- ✅ 750 hours/month
- ✅ Auto-sleep after 15 minutes of inactivity
- ✅ HTTPS included
- ✅ Automatic deployments from GitHub

**Limitations:**
- ⏱️ **Cold starts:** ~30 seconds to wake up from sleep
- 💾 **Memory:** 512 MB RAM
- 🔄 **Auto-deploy:** Every GitHub push triggers new deployment

**For Production:** Consider upgrading to paid tier ($7/month) for:
- No auto-sleep
- Faster performance
- More memory

## 🔧 Troubleshooting

**❌ "Build failed"**
- Check that `package.json` has correct `scripts.start`
- Ensure all dependencies are in `package.json`

**❌ "Service unavailable"**
- Wait 30 seconds for cold start
- Check environment variables are set correctly

**❌ "Twilio errors"**
- Verify all Twilio credentials in environment variables
- Check TwiML App configuration in Twilio Console

## 🎉 Success!

Once deployed, your drivers can:

1. **Click call button in Glide**
2. **Glide sends API call to Render**
3. **Render processes and opens phone interface**
4. **Phone automatically dials the contact**
5. **Driver talks immediately!**

## 🔄 Future Updates

**To update your app:**
1. Make changes to your code
2. Commit and push to GitHub: `git add . && git commit -m "Update" && git push`
3. Render automatically redeploys in 2-3 minutes

Ready to deploy! 🚀