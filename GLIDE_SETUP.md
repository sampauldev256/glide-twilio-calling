# 🎯 Glide API Configuration Guide

## 📋 Glide Button Setup

Based on your Glide interface, here's the exact configuration:

### 🔧 API Call Configuration

**Action Type:** `Call API` ✅ (you have this selected)

**Method:** `POST` ✅ (you have this selected)

**Endpoint:** 
```
https://yourdomain.com/initiate-call
```
*Replace `yourdomain.com` with your actual domain when deployed*

For testing locally:
```
http://localhost:3001/initiate-call
```

### 📝 Request Body Configuration

**Body Type:** JSON

Click on the **Body** field and enter this JSON structure:

```json
{
  "phoneNumber": "{{Phone Number Column}}",
  "driverName": "{{Driver Name Column}}",
  "contactName": "{{Contact Name Column}}"
}
```

### 🗂️ Column Mapping Examples

Replace the column references with your actual Glide column names:

- `{{Phone Number Column}}` → Your actual phone column (e.g., `{{Contact Phone}}`)
- `{{Driver Name Column}}` → Your driver column (e.g., `{{Current User.Name}}`)
- `{{Contact Name Column}}` → Your contact name column (e.g., `{{Contact Name}}`)

### 📋 Complete Example

If your Glide table has these columns:
- Phone: `Contact Phone`
- Driver: `Driver Name`
- Contact: `Company Name`

Your JSON body would be:
```json
{
  "phoneNumber": "{{Contact Phone}}",
  "driverName": "{{Driver Name}}",
  "contactName": "{{Company Name}}"
}
```

### 🌐 Headers Configuration

Click **HEADERS** and add:

**Header Name:** `Content-Type`
**Header Value:** `application/json`

### 📊 Response Handling

In the **RESULTS** section, you can map the response:

**Response Body:** Map to a column to store the response
**Response Status Code:** Map to a column to track success/failure

Expected response structure:
```json
{
  "success": true,
  "message": "Call initiated successfully",
  "phoneUrl": "/phone.html?to=+15551234567&driver=Mike&contact=John",
  "sessionId": "call_1696454400000",
  "formattedNumber": "+15551234567"
}
```

### 🚀 Testing Steps

1. **Start your server:**
   ```powershell
   cd c:\Users\USER\Documents\twilioapp
   npm start
   ```

2. **Test endpoint manually:**
   Open browser and go to: `http://localhost:3001/health`
   Should return: `{"status":"OK","message":"Twilio calling server is running"}`

3. **Test API call:**
   Use your browser console or Postman to test:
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

4. **Configure Glide:** Use the settings above in your Glide interface

5. **Test in Glide:** Click the button and check if it calls your API

### 🔧 Alternative: Direct Redirect Method

If you want simpler behavior (direct redirect to phone interface), use:

**Endpoint:** `http://localhost:3001/call-redirect`
**Same JSON body as above**

This will immediately redirect to the phone interface instead of returning JSON.

### 🌍 Production Deployment

When you deploy to production:

1. **Update endpoint URL** in Glide from `localhost:3001` to your domain
2. **Ensure HTTPS** is enabled
3. **Configure Twilio credentials** in your production environment

Would you like me to help you test this configuration or set up the server for testing?