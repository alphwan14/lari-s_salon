// Debug environment variables
console.log('RESEND_API_KEY exists:', !!process.env.RESEND_API_KEY);
console.log('NOTIFY_EMAIL exists:', !!process.env.NOTIFY_EMAIL);

if (process.env.RESEND_API_KEY) {
  console.log('RESEND_API_KEY length:', process.env.RESEND_API_KEY.length);
  console.log('RESEND_API_KEY starts with:', process.env.RESEND_API_KEY.substring(0, 10));
}

if (process.env.NOTIFY_EMAIL) {
  console.log('NOTIFY_EMAIL:', process.env.NOTIFY_EMAIL);
}


