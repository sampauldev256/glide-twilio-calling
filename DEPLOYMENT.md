# 🚀 Deployment Guide

## 🌐 Hosting Options

### Option 1: Railway (Recommended - Free & Easy)

**Steps:**
1. Push code to GitHub
2. Connect Railway to your GitHub repo
3. Auto-deploy with environment variables

**Railway Deploy Button:**
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template?template=https://github.com/yourusername/glide-twilio-calling)

### Option 2: Render (Free Tier Available)

**Steps:**
1. Push to GitHub
2. Connect Render to your repo
3. Configure environment variables

### Option 3: Heroku (Simple but Paid)

**Quick Deploy:**
```bash
# Install Heroku CLI
# Login and create app
heroku create your-app-name
heroku config:set TWILIO_ACCOUNT_SID=ACxxxxx...
heroku config:set TWILIO_API_KEY=SKxxxxx...
heroku config:set TWILIO_API_SECRET=your_secret
heroku config:set TWILIO_TWIML_APP_SID=APxxxxx...
git push heroku main
```

### Option 4: Vercel (For Frontend + Serverless)

**Note:** Requires slight modification for serverless functions

## 🔧 Current Setup for Railway

### 1. GitHub Repository

**Create repository and push:**
```bash
git add .
git commit -m "Initial commit: Glide Twilio calling integration"
git branch -M main
git remote add origin https://github.com/yourusername/glide-twilio-calling.git
git push -u origin main
```

### 2. Railway Configuration

**railway.json** (auto-deployment config):
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

### 3. Environment Variables for Production

**Required variables to set in Railway/Render/Heroku:**
- `TWILIO_ACCOUNT_SID`
- `TWILIO_API_KEY` 
- `TWILIO_API_SECRET`
- `TWILIO_TWIML_APP_SID`
- `PORT` (auto-set by platforms)

## 🌍 Live URLs

**Once deployed, your URLs will be:**

- **Health Check:** `https://your-app.railway.app/health`
- **API Endpoint:** `https://your-app.railway.app/initiate-call`
- **Phone Interface:** `https://your-app.railway.app/phone.html`
- **API Demo:** `https://your-app.railway.app/api-demo.html`

## 📱 Update Glide Configuration

**After deployment, update your Glide API endpoint:**

**From:** `http://localhost:3001/initiate-call`
**To:** `https://your-app.railway.app/initiate-call`

## 🧪 Testing Live Deployment

**1. Test API health:**
```bash
curl https://your-app.railway.app/health
```

**2. Test API call:**
```javascript
fetch('https://your-app.railway.app/initiate-call', {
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

**3. Test phone interface:**
Visit: `https://your-app.railway.app/phone.html?to=+15551234567`

## 🔒 Security for Production

**Additional considerations:**
- Enable HTTPS (automatic on Railway/Render)
- Add rate limiting for API endpoints
- Validate phone numbers before processing
- Monitor Twilio usage and costs
- Set up error logging and monitoring

## 💰 Cost Estimates

**Railway:** Free tier available, then $5/month
**Render:** Free tier available, then $7/month  
**Heroku:** $7/month minimum
**Vercel:** Free tier available

**Twilio costs:** ~$0.0085 per minute for calls

Ready to deploy! 🚀