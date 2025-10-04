const express = require('express');
const twilio = require('twilio');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (for the phone.html page)
app.use(express.static('public'));

// Import TwiML routes
const twimlRoutes = require('./routes/twiml');
app.use('/twiml', twimlRoutes);

// Twilio configuration - replace with your actual credentials
const accountSid = process.env.TWILIO_ACCOUNT_SID || 'YOUR_TWILIO_ACCOUNT_SID';
const apiKey = process.env.TWILIO_API_KEY || 'YOUR_TWILIO_API_KEY';
const apiSecret = process.env.TWILIO_API_SECRET || 'YOUR_TWILIO_API_SECRET';
const twimlAppSid = process.env.TWILIO_TWIML_APP_SID || 'YOUR_TWIML_APP_SID';

// Endpoint to generate Twilio Access Token for voice calls
app.get('/get-token', (req, res) => {
  try {
    const AccessToken = twilio.jwt.AccessToken;
    const VoiceGrant = AccessToken.VoiceGrant;

    // Create a unique identity for the driver
    const identity = req.query.user || `driver_${Math.floor(Math.random() * 10000)}`;

    // Create a Voice Grant for outgoing calls
    const voiceGrant = new VoiceGrant({
      outgoingApplicationSid: twimlAppSid,
      incomingAllow: true
    });

    // Create Access Token and add the grant
    const token = new AccessToken(accountSid, apiKey, apiSecret, { 
      identity: identity,
      ttl: 3600 // Token valid for 1 hour
    });
    token.addGrant(voiceGrant);

    console.log(`Generated token for identity: ${identity}`);
    
    res.json({ 
      token: token.toJwt(),
      identity: identity 
    });
  } catch (error) {
    console.error('Error generating token:', error);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

// API endpoint for Glide to initiate calls
app.post('/initiate-call', (req, res) => {
  try {
    const { phoneNumber, driverName, contactName } = req.body;
    
    // Validate phone number
    if (!phoneNumber) {
      return res.status(400).json({ 
        error: 'Phone number is required',
        success: false 
      });
    }
    
    // Log the call request
    console.log(`📞 Call request from ${driverName || 'Unknown Driver'} to ${contactName || phoneNumber}`);
    
    // Format phone number (ensure it starts with +)
    let formattedNumber = phoneNumber.toString().trim();
    if (!formattedNumber.startsWith('+')) {
      // Assume US number if no country code
      formattedNumber = '+1' + formattedNumber.replace(/\D/g, '');
    }
    
    // Generate unique call session ID
    const callSessionId = 'call_' + Date.now();
    
    // Create the phone interface URL with parameters
    const phoneUrl = `/phone.html?to=${encodeURIComponent(formattedNumber)}&driver=${encodeURIComponent(driverName || 'Driver')}&contact=${encodeURIComponent(contactName || 'Contact')}&session=${callSessionId}`;
    
    // Return success response with redirect URL
    res.json({
      success: true,
      message: 'Call initiated successfully',
      phoneUrl: phoneUrl,
      sessionId: callSessionId,
      formattedNumber: formattedNumber
    });
    
  } catch (error) {
    console.error('Error initiating call:', error);
    res.status(500).json({ 
      error: 'Failed to initiate call',
      success: false 
    });
  }
});

// Alternative endpoint that directly redirects (for simple integration)
app.post('/call-redirect', (req, res) => {
  try {
    const { phoneNumber, driverName, contactName } = req.body;
    
    if (!phoneNumber) {
      return res.status(400).send('Phone number is required');
    }
    
    let formattedNumber = phoneNumber.toString().trim();
    if (!formattedNumber.startsWith('+')) {
      formattedNumber = '+1' + formattedNumber.replace(/\D/g, '');
    }
    
    console.log(`📞 Redirecting to call ${formattedNumber}`);
    
    // Redirect directly to phone interface
    const redirectUrl = `/phone.html?to=${encodeURIComponent(formattedNumber)}&driver=${encodeURIComponent(driverName || 'Driver')}&contact=${encodeURIComponent(contactName || 'Contact')}`;
    res.redirect(302, redirectUrl);
    
  } catch (error) {
    console.error('Error in call redirect:', error);
    res.status(500).send('Failed to initiate call');
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Twilio calling server is running' });
});

// Webhook endpoint for call status updates (optional)
app.post('/voice-status', (req, res) => {
  const callSid = req.body.CallSid;
  const callStatus = req.body.CallStatus;
  
  console.log(`Call ${callSid} status: ${callStatus}`);
  
  res.status(200).send('OK');
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Twilio calling server running on port ${PORT}`);
  console.log(`📞 Phone interface available at: http://localhost:${PORT}/phone.html`);
  console.log(`🔗 Token endpoint: http://localhost:${PORT}/get-token`);
  
  // Display configuration status
  if (accountSid.includes('YOUR_TWILIO')) {
    console.log('⚠️  Warning: Please configure your Twilio credentials in .env file');
  } else {
    console.log('✅ Twilio credentials configured');
  }
});

module.exports = app;