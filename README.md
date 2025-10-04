# Glide → Twilio Calling Integration

This application enables drivers in your Glide app to automatically call contacts through a web-based phone interface powered by Twilio.

## 🎯 How It Works

1. **Driver clicks "Call" button in Glide** → Opens web-based phone interface
2. **Phone interface automatically dials** → Uses Twilio Voice to connect the call
3. **Driver speaks directly** → No need to manually dial numbers

## 🚀 Quick Setup

### 1. Twilio Console Configuration

#### Create a TwiML Application
1. Go to [Twilio Console → TwiML Apps](https://console.twilio.com/us1/develop/voice/manage/twiml-apps)
2. Click **"Create new TwiML App"**
3. **Friendly Name**: `Glide Driver Calling App`
4. **Voice Request URL**: `http://your-domain.com/voice-webhook` (or leave blank for now)
5. **Voice Status Callback URL**: `http://your-domain.com/voice-status` (optional)
6. Save and **copy the Application SID** (starts with `AP...`)

#### Create API Key & Secret
1. Go to [Twilio Console → API Keys](https://console.twilio.com/us1/account/keys-credentials/api-keys)
2. Click **"Create API Key"**
3. **Friendly Name**: `Glide App Access Token Generator`
4. **Key Type**: `Standard`
5. Save and **copy both the SID and Secret** (you won't see the secret again!)

#### Get Your Account SID
1. Go to [Twilio Console Dashboard](https://console.twilio.com/)
2. **Copy your Account SID** (starts with `AC...`)

### 2. Server Configuration

1. **Copy environment file**:
   ```powershell
   copy .env.example .env
   ```

2. **Edit `.env` file** with your Twilio credentials:
   ```env
   TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   TWILIO_API_KEY=SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   TWILIO_API_SECRET=your_api_secret_here
   TWILIO_TWIML_APP_SID=APxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   PORT=3000
   ```

### 3. Install & Run

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Or start production server
npm start
```

### 4. Test the Setup

1. **Test API Integration**: `http://localhost:3000/api-demo.html`
2. **Test Direct URL**: `http://localhost:3000/phone.html?to=+1234567890`
3. **Test Examples**: `http://localhost:3000/glide-example.html`
4. **Check console**: For any connection errors

## 🔗 Glide Integration

### Method 1: API Call Integration (Recommended)
Configure your Glide button to send an API call with the contact data:

**Button Configuration:**
- **Action:** Call API
- **Method:** POST
- **Endpoint:** `https://yourdomain.com/initiate-call`
- **Body:** JSON

**JSON Body Template:**
```json
{
  "phoneNumber": "[Phone Number Column]",
  "driverName": "[Driver Name Column]", 
  "contactName": "[Contact Name Column]"
}
```

**API Response:**
```json
{
  "success": true,
  "message": "Call initiated successfully",
  "phoneUrl": "/phone.html?to=+15551234567&driver=Mike&contact=John",
  "sessionId": "call_1696454400000",
  "formattedNumber": "+15551234567"
}
```

### Method 2: Direct Redirect API
For simpler integration that immediately opens the phone interface:

- **Endpoint:** `https://yourdomain.com/call-redirect`
- **Method:** POST
- **Body:** Same JSON as Method 1
- **Behavior:** Directly redirects to phone interface

### Method 3: Direct URL (Alternative)
If you prefer the original URL-based approach:

- **Action:** Open Web URL
- **URL:** `https://yourdomain.com/phone.html?to=[Phone Number Column]`

## 📱 Phone Interface Features

- **Auto-dial**: Automatically starts calling when page loads
- **Visual feedback**: Shows connection status and call progress
- **Hang up button**: End calls when needed
- **Error handling**: Displays helpful error messages
- **Mobile responsive**: Works on mobile devices
- **Auto-close**: Option to close window after call ends

## 🌐 Deployment Options

### Option 1: Heroku (Free Tier Available)
```powershell
# Install Heroku CLI, then:
heroku create your-app-name
heroku config:set TWILIO_ACCOUNT_SID=ACxxxxx...
heroku config:set TWILIO_API_KEY=SKxxxxx...
heroku config:set TWILIO_API_SECRET=your_secret
heroku config:set TWILIO_TWIML_APP_SID=APxxxxx...
git push heroku main
```

### Option 2: Railway
1. Connect your GitHub repo to Railway
2. Add environment variables in Railway dashboard
3. Deploy automatically

### Option 3: Your Own Server
- Deploy to any server with Node.js support
- Ensure HTTPS for production (required by Twilio)
- Update Glide URLs to point to your domain

## 🔧 Troubleshooting

### Common Issues

**❌ "Device error: Cannot connect"**
- Check your Twilio credentials in `.env`
- Verify your API Key has the correct permissions
- Ensure TwiML App SID is correct

**❌ "No phone number provided"**
- Verify Glide is passing the phone number in URL: `?to=+1234567890`
- Check phone number format (include country code: `+1`)

**❌ "Call failed: Forbidden"**
- Your Twilio account may be in trial mode
- Add the destination number to [Verified Caller IDs](https://console.twilio.com/us1/develop/phone-numbers/manage/verified)
- Or upgrade to a paid Twilio account

**❌ "Connection timeout"**
- Check your internet connection
- Verify server is running and accessible
- Check browser console for JavaScript errors

### Testing Checklist

- [ ] Server starts without errors
- [ ] Environment variables are set correctly
- [ ] Phone interface loads at `/phone.html`
- [ ] Twilio token is generated successfully
- [ ] Test call with a verified number
- [ ] Glide button opens the phone interface
- [ ] Phone number is passed correctly in URL

## 🔐 Security Considerations

- **Never commit `.env`** file to version control
- **Use HTTPS** in production
- **Validate phone numbers** before making calls
- **Implement rate limiting** to prevent abuse
- **Monitor Twilio usage** to avoid unexpected charges

## 💰 Twilio Pricing

- **Voice calls**: ~$0.0085 per minute (US)
- **Phone numbers**: ~$1/month per number
- **Trial account**: $15.50 free credit
- **Pay-as-you-go**: No monthly fees

## 📞 Support

If you encounter issues:

1. Check the browser console for errors
2. Review server logs for connection issues
3. Verify Twilio Console configuration
4. Test with a simple phone number first

## 🎉 Ready to Go!

Your drivers can now:
1. **See contact list in Glide**
2. **Tap "Call" button**
3. **Automatically connect** through web phone
4. **Talk to contacts immediately**

No more manual dialing or switching between apps! 🚀