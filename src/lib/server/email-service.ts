
import 'server-only';
/**
 * @fileOverview Utsavs Central Email Service
 * Handles transactional acknowledgements and owner notifications.
 * Currently supports a Fail-Soft mode for use when no provider is configured.
 */

import { BUSINESS_EMAIL, BUSINESS_NAME, SITE_URL } from '../constants';

export type EmailStatus = 'none' | 'pending' | 'sent' | 'failed' | 'not_configured';

interface EmailPayload {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

/**
 * Attempts to send a transactional email.
 * This function is an abstraction that can be connected to Resend, Postmark, etc.
 */
async function sendEmail(payload: EmailPayload): Promise<{ success: boolean; status: EmailStatus; error?: string }> {
  // Check for environment variables for a supported provider (e.g., RESEND_API_KEY)
  const providerKey = process.env.RESEND_API_KEY || process.env.POSTMARK_API_KEY;

  if (!providerKey) {
    console.warn(`EMAIL_SERVICE: No transport configured. Skipping delivery to ${payload.to}`);
    return { success: false, status: 'not_configured' };
  }

  try {
    // Placeholder for actual provider API call
    // const res = await fetch('...', { method: 'POST', body: JSON.stringify(payload) });
    return { success: true, status: 'sent' };
  } catch (err: any) {
    console.error(`EMAIL_SERVICE_FAILURE: ${err.message}`);
    return { success: false, status: 'failed', error: err.message };
  }
}

/**
 * Sends a standard acknowledgement to a visitor.
 */
export async function sendCustomerAcknowledgement(email: string, name: string) {
  const subject = `We have received your enquiry | Utsavs`;
  const text = `Hello ${name},

Thank you for contacting Utsavs.

We have successfully received your enquiry. Our team will review the details and get in touch with you shortly.

We appreciate your interest in Utsavs.

Warm regards,

${BUSINESS_NAME}
${BUSINESS_EMAIL}
${SITE_URL}

This is an acknowledgement of receipt, not a confirmation of a booking, insurance coverage, policy or partnership approval.`;

  return sendEmail({
    to: email,
    subject,
    text,
    replyTo: BUSINESS_EMAIL
  });
}

/**
 * Sends a notification to the business owner.
 */
export async function sendOwnerNotification(category: string, company: string, summary: string, leadId: string) {
  const subject = `[New Lead] ${category}: ${company}`;
  const text = `New Commercial Enquiry Received

Category: ${category}
Company: ${company}
Summary: ${summary}

View in Management: ${SITE_URL}/management?lead=${leadId}

---
Utsavs Operations Engine`;

  return sendEmail({
    to: BUSINESS_EMAIL,
    subject,
    text
  });
}
