const express = require('express');
const twilio = require('twilio');

const router = express.Router();
const VoiceResponse = twilio.twiml.VoiceResponse;

// Handle outgoing calls from Twilio Client
router.post('/voice', (req, res) => {
  const twiml = new VoiceResponse();
  const callTo = req.body.To;
  
  console.log(`Outgoing call to: ${callTo}`);
  
  // Validate phone number format
  if (!callTo || !callTo.startsWith('+')) {
    twiml.say('Sorry, the phone number is invalid. Please check the number and try again.');
    res.type('text/xml');
    res.send(twiml.toString());
    return;
  }
  
  // Make the call
  const dial = twiml.dial({
    callerId: process.env.TWILIO_PHONE_NUMBER || '+15005550006' // Use your Twilio number
  });
  
  dial.number(callTo);
  
  res.type('text/xml');
  res.send(twiml.toString());
});

// Handle call status webhooks
router.post('/status', (req, res) => {
  const {
    CallSid,
    CallStatus,
    From,
    To,
    CallDuration,
    Direction
  } = req.body;
  
  console.log(`Call ${CallSid}: ${CallStatus}`);
  console.log(`From: ${From}, To: ${To}, Duration: ${CallDuration}s, Direction: ${Direction}`);
  
  // You can log call details to a database here
  // or send notifications to Glide via webhook
  
  res.status(200).send('OK');
});

module.exports = router;