# 🧪 Complete Testing Guide

## 📋 Testing Checklist

### ✅ Server Status
- [x] Dependencies installed (`npm install`)
- [x] Server running on port 3001
- [ ] Twilio credentials configured
- [ ] API endpoints responding
- [ ] Phone interface loading

### 🔧 Step 1: Basic Server Testing

**1. Check if server is running:**
Visit: http://localhost:3001/health

Expected response:
```json
{
  "status": "OK",
  "message": "Twilio calling server is running"
}
```

**2. Test token endpoint:**
Visit: http://localhost:3001/get-token

Expected: JSON response with Twilio token (will show error if credentials not configured)

### 🌐 Step 2: Interface Testing

**1. API Demo Page:**
Visit: http://localhost:3001/api-demo.html
- Test the "Test API Call" buttons
- Check browser console for any errors
- Verify API responses are returning

**2. Phone Interface:**
Visit: http://localhost:3001/phone.html?to=+15551234567
- Should show phone interface
- Will show "Device error" until Twilio is configured
- Interface should load without JavaScript errors

**3. Original Example:**
Visit: http://localhost:3001/glide-example.html
- Shows the URL-based integration examples
- Click "Call Now" buttons to test direct links

### 📞 Step 3: API Endpoint Testing

**Test the API calls manually using browser console or a tool like Postman:**

**1. Test initiate-call endpoint:**
```javascript
fetch('http://localhost:3001/initiate-call', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    phoneNumber: '+15551234567',
    driverName: 'Test Driver',
    contactName: 'Test Contact'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

Expected response:
```json
{
  "success": true,
  "message": "Call initiated successfully",
  "phoneUrl": "/phone.html?to=%2B15551234567&driver=Test%20Driver&contact=Test%20Contact&session=call_1696454400000",
  "sessionId": "call_1696454400000",
  "formattedNumber": "+15551234567"
}
```

**2. Test call-redirect endpoint:**
```javascript
// This will redirect to the phone interface
window.open('http://localhost:3001/call-redirect', '_blank');
// Send POST data...
```

### 🔐 Step 4: Twilio Configuration (For Full Testing)

**1. Create .env file:**
```bash
copy .env.example .env
```

**2. Get Twilio credentials:**
- Account SID from https://console.twilio.com
- API Key from https://console.twilio.com/us1/account/keys-credentials/api-keys
- TwiML App from https://console.twilio.com/us1/develop/voice/manage/twiml-apps

**3. Edit .env file:**
```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_API_KEY=SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_API_SECRET=your_api_secret_here
TWILIO_TWIML_APP_SID=APxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
PORT=3001
```

**4. Restart server:**
```bash
npm start
```

### 📱 Step 5: Full End-to-End Testing

**1. With Twilio configured, test actual calling:**
- Visit: http://localhost:3001/phone.html?to=+your_verified_number
- Should connect and make real call

**2. Test API with real number:**
```javascript
fetch('http://localhost:3001/initiate-call', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    phoneNumber: '+your_verified_number',
    driverName: 'Your Name',
    contactName: 'Test Contact'
  })
})
.then(response => response.json())
.then(data => {
  console.log(data);
  if(data.success) {
    window.open(data.phoneUrl, '_blank');
  }
});
```

### 🐛 Common Issues & Solutions

**❌ "EADDRINUSE: address already in use"**
- Solution: Use different port: `$env:PORT=3002; npm start`

**❌ "Device error: Cannot connect"**
- Solution: Configure Twilio credentials in .env file

**❌ "No phone number provided"**
- Solution: Check URL has ?to=+1234567890 parameter

**❌ "Call failed: Forbidden"**
- Solution: Add number to Twilio verified caller IDs (trial accounts)

**❌ "Fetch failed" in browser**
- Solution: Check server is running and CORS is enabled

### 🎯 Current Test Status

**✅ Working Now:**
- Server running on http://localhost:3001
- API endpoints responding
- Interface pages loading
- JSON responses from /initiate-call

**⚠️ Needs Twilio Setup:**
- Actual phone calls
- Twilio Device connection
- Voice authentication

**📋 Next Steps:**
1. Test the API demo page buttons
2. Configure Twilio credentials for full functionality
3. Test with verified phone numbers
4. Set up Glide integration

### 🚀 Quick Test Commands

Open these URLs to test:

1. **API Demo:** http://localhost:3001/api-demo.html
2. **Phone Interface:** http://localhost:3001/phone.html?to=+15551234567
3. **Health Check:** http://localhost:3001/health
4. **Token Test:** http://localhost:3001/get-token

The system is ready for testing! 🎉