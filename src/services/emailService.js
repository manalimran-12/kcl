import emailjs from '@emailjs/browser';

// EmailJS Configuration
// IMPORTANT: Replace these placeholders with your actual EmailJS credentials
// You can get these from your EmailJS dashboard: https://dashboard.emailjs.com/
export const EMAIL_CONFIG = {
  SERVICE_ID: "YOUR_SERVICE_ID", // e.g., "service_xyz123"
  TEMPLATE_ID: "YOUR_TEMPLATE_ID", // e.g., "template_abc456"
  PUBLIC_KEY: "YOUR_PUBLIC_KEY"    // e.g., "user_1234567890abcdef"
};

/**
 * Initializes the EmailJS service
 * Call this once at the root of your application if using global init
 */
export const initEmailService = () => {
  if (EMAIL_CONFIG.PUBLIC_KEY && EMAIL_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAIL_CONFIG.PUBLIC_KEY);
  } else {
    console.warn("EmailJS Public Key not configured. Emails will not send.");
  }
};