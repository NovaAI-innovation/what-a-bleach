# EmailJS Setup Guide for What a Bleach Website

This guide will walk you through setting up EmailJS to enable the contact form on your website to send emails directly from the browser.

## Table of Contents
1. [What is EmailJS?](#what-is-emailjs)
2. [Creating an EmailJS Account](#creating-an-emailjs-account)
3. [Setting Up an Email Service](#setting-up-an-email-service)
4. [Creating an Email Template](#creating-an-email-template)
5. [Getting Your Public Key](#getting-your-public-key)
6. [Configuring the Website](#configuring-the-website)
7. [Testing the Contact Form](#testing-the-contact-form)
8. [Troubleshooting](#troubleshooting)

---

## What is EmailJS?

EmailJS is a service that allows you to send emails directly from client-side JavaScript without needing a backend server. It's perfect for static websites like this one.

**Key Benefits:**
- No server required
- Free tier available (200 emails/month)
- Easy to set up
- Secure and reliable

---

## Step 1: Creating an EmailJS Account

1. **Visit EmailJS Website**
   - Go to [https://www.emailjs.com/](https://www.emailjs.com/)
   - Click the **"Sign Up"** button in the top right corner

2. **Sign Up Options**
   - You can sign up using:
     - Google account
     - GitHub account
     - Email and password

3. **Verify Your Email** (if using email/password)
   - Check your email inbox for a verification link
   - Click the link to verify your account

4. **Complete Registration**
   - Once verified, you'll be taken to your EmailJS dashboard

---

## Step 2: Setting Up an Email Service

An email service connects EmailJS to your email provider (Gmail, Outlook, etc.).

### Option A: Using Gmail (Recommended for Beginners)

1. **Navigate to Email Services**
   - In your EmailJS dashboard, click on **"Email Services"** in the left sidebar
   - Click the **"Add New Service"** button

2. **Choose Gmail**
   - Select **"Gmail"** from the list of providers
   - Click **"Connect Account"**

3. **Authorize EmailJS**
   - You'll be redirected to Google's authorization page
   - Sign in with the Gmail account you want to receive emails
   - Click **"Allow"** to grant EmailJS permission to send emails on your behalf

4. **Service Created**
   - You'll be redirected back to EmailJS
   - Your Gmail service is now connected
   - **Copy the Service ID** (you'll need this later)
     - It will look something like: `service_abc123`

### Option B: Using Other Email Providers

If you prefer to use Outlook, Yahoo, or another provider:

1. Click **"Add New Service"**
2. Select your email provider
3. Follow the provider-specific authorization steps
4. Copy the Service ID when complete

---

## Step 3: Creating an Email Template

The email template defines what the email will look like and which form fields to use.

1. **Navigate to Email Templates**
   - In your EmailJS dashboard, click on **"Email Templates"** in the left sidebar
   - Click the **"Create New Template"** button

2. **Template Settings**
   - **Template Name**: Give it a name like "What a Bleach Contact Form"
   - **Service**: Select the email service you created in Step 2
   - **To Email**: Enter the email address where you want to receive contact form submissions
     - Example: `yourname@example.com`
   - **From Name**: Enter a name that will appear as the sender
     - Example: `What a Bleach Website`
   - **From Email**: This will be automatically filled based on your service
   - **Subject**: Enter the email subject line
     - Example: `New Contact Form Submission from What a Bleach`

3. **Email Content**
   - In the **Content** field, you'll create the email body
   - Use the following template:

   ```
   New contact form submission from What a Bleach website:

   Name: {{name}}
   Email: {{email}}
   Phone: {{phone}}
   
   Message:
   {{message}}

   ---
   This email was sent from the What a Bleach contact form.
   ```

   **Important:** The variables in double curly braces (`{{name}}`, `{{email}}`, etc.) must match the form field names exactly.

4. **Save the Template**
   - Click **"Save"** at the bottom
   - **Copy the Template ID** (you'll need this later)
     - It will look something like: `template_xyz789`

---

## Step 4: Getting Your Public Key

The Public Key is required to authenticate your requests.

1. **Navigate to Account Settings**
   - Click on **"Account"** in the left sidebar
   - Click on **"General"** tab

2. **Find Your Public Key**
   - Scroll down to find the **"Public Key"** section
   - **Copy the Public Key**
     - It will look something like: `abcdefghijklmnop`

---

## Step 5: Configuring the Website

Now you need to add your EmailJS credentials to the website code.

1. **Open the Script File**
   - Navigate to your website project folder
   - Open the file: `script.js`

2. **Locate the EmailJS Configuration**
   - Find the section that looks like this (around line 48):

   ```javascript
   const EMAILJS_CONFIG = {
       SERVICE_ID: 'YOUR_SERVICE_ID',      // Your EmailJS Service ID
       TEMPLATE_ID: 'YOUR_TEMPLATE_ID',    // Your EmailJS Template ID
       PUBLIC_KEY: 'YOUR_PUBLIC_KEY'       // Your EmailJS Public Key
   };
   ```

3. **Replace the Placeholder Values**
   - Replace `YOUR_SERVICE_ID` with the Service ID you copied in Step 2
   - Replace `YOUR_TEMPLATE_ID` with the Template ID you copied in Step 3
   - Replace `YOUR_PUBLIC_KEY` with the Public Key you copied in Step 4

   **Example:**
   ```javascript
   const EMAILJS_CONFIG = {
       SERVICE_ID: 'service_abc123',
       TEMPLATE_ID: 'template_xyz789',
       PUBLIC_KEY: 'abcdefghijklmnop'
   };
   ```

4. **Save the File**
   - Save `script.js` with your changes

---

## Step 6: Testing the Contact Form

1. **Open Your Website**
   - Open `index.html` in a web browser
   - Navigate to the Contact page

2. **Fill Out the Form**
   - Enter your name
   - Enter your email address
   - (Optional) Enter a phone number
   - Enter a test message

3. **Submit the Form**
   - Click the **"Send Message"** button
   - You should see a success message: "Thank you for your message! We will get back to you soon."

4. **Check Your Email**
   - Check the email inbox you specified in the template
   - You should receive an email with the form submission details

5. **Check Browser Console (if there are issues)**
   - Press `F12` to open Developer Tools
   - Click on the **"Console"** tab
   - Look for any error messages

---

## Troubleshooting

### Problem: Form shows "Email service is not configured"

**Solution:**
- Make sure you've replaced all three placeholder values in `script.js`
- Check that there are no extra spaces or quotes around your credentials
- Verify the file was saved correctly

### Problem: Form shows "Email service is not available"

**Solution:**
- Make sure the EmailJS script is loading correctly
- Check your internet connection
- Verify the EmailJS CDN link is present in `contact.html`

### Problem: Email not received

**Solutions:**
1. **Check Spam Folder**
   - Sometimes emails end up in spam/junk folder

2. **Verify Email Address**
   - Double-check the "To Email" in your EmailJS template
   - Make sure it's spelled correctly

3. **Check EmailJS Dashboard**
   - Go to your EmailJS dashboard
   - Click on **"Logs"** in the left sidebar
   - Check if there are any error messages

4. **Verify Service Connection**
   - Go to **"Email Services"** in your dashboard
   - Make sure your service shows as "Connected"
   - If not, reconnect it

5. **Check Template Variables**
   - Make sure the template variables (`{{name}}`, `{{email}}`, etc.) match exactly
   - Variable names are case-sensitive

### Problem: "Rate limit exceeded" error

**Solution:**
- The free tier allows 200 emails per month
- If you've exceeded this, you'll need to wait until next month or upgrade to a paid plan
- Check your usage in the EmailJS dashboard under **"Account"** → **"Usage"**

### Problem: "Invalid public key" error

**Solution:**
- Double-check that you copied the entire Public Key
- Make sure there are no extra spaces
- The Public Key should be in the **"Account"** → **"General"** section

### Problem: Form validation errors

**Solution:**
- Make sure all required fields (Name, Email, Message) are filled out
- Verify the email address is in a valid format (e.g., `name@example.com`)

---

## Security Best Practices

1. **Public Key is Safe**
   - The Public Key is designed to be used in client-side code
   - It's safe to include in your website files
   - However, never share your Private Key (if you have one)

2. **Rate Limiting**
   - EmailJS has built-in rate limiting to prevent abuse
   - The free tier has reasonable limits

3. **Email Validation**
   - The contact form already includes email validation
   - This helps prevent spam submissions

---

## Upgrading Your Plan (Optional)

If you need to send more than 200 emails per month:

1. Go to **"Account"** → **"Billing"** in your EmailJS dashboard
2. Choose a plan that fits your needs
3. Plans start at $15/month for 1,000 emails

---

## Additional Resources

- **EmailJS Documentation**: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- **EmailJS Support**: [https://www.emailjs.com/support/](https://www.emailjs.com/support/)
- **EmailJS Community**: Check their support forums for additional help

---

## Quick Reference Checklist

- [ ] Created EmailJS account
- [ ] Set up email service (Gmail, Outlook, etc.)
- [ ] Copied Service ID
- [ ] Created email template
- [ ] Added template variables (`{{name}}`, `{{email}}`, `{{phone}}`, `{{message}}`)
- [ ] Copied Template ID
- [ ] Copied Public Key from Account settings
- [ ] Updated `script.js` with all three credentials
- [ ] Tested the contact form
- [ ] Received test email successfully

---

## Need Help?

If you encounter any issues not covered in this guide:

1. Check the EmailJS documentation
2. Review the troubleshooting section above
3. Check the browser console for error messages
4. Contact EmailJS support if needed

---

**Last Updated:** 2024
**Website:** What a Bleach - Hair Aesthetic Services

