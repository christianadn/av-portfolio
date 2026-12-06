# Contact form email setup

The contact form sends messages through `contact.js` using Gmail SMTP.

Add these environment variables in the Vercel project settings:

- `GMAIL_USER`: Gmail account used to send the messages
- `GMAIL_APP_PASSWORD`: a Google App Password for that account, not its regular password
- `CONTACT_TO_EMAIL`: inbox where contact messages should be delivered

The Gmail account must have 2-Step Verification enabled to create an App Password.
Use `.env.example` as a reference for the variable names. Never commit real credentials.
