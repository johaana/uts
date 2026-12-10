import 'server-only';
/**
 * @fileOverview Utsavs Central Email Service (Resend Implementation)
 * Handles transactional acknowledgements and owner notifications.
 * Implements Phase 2G.3.3: Resend Idempotency protection.
 */

import { BUSINESS_EMAIL, BUSINESS_NAME, SITE_URL } from '../constants';

export type EmailStatus = 'none' | 'pending' | 'sent' | 'failed' | 'not_configured';

interface EmailPayload {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  idempotencyKey?: string;
}

/**
 * Sends a transactional email using the Resend API.
 * Implements deterministic Idempotency-Key for exactly-once delivery attempts.
 */
async function sendEmail(payload: EmailPayload): Promise<{ success: boolean; status: EmailStatus; messageId?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.EMAIL_FROM;

  if (!apiKey || !fromEmail) {
    return { success: false, status: 'not_configured' };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const headers: Record<string, string> = {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    };

    // Add Resend Idempotency-Key if provided
    if (payload.idempotencyKey) {
      headers['Idempotency-Key'] = payload.idempotencyKey;
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        from: fromEmail,
        to: [payload.to],
        subject: payload.subject,
        text: payload.text,
        reply_to: payload.replyTo || BUSINESS_EMAIL,
      }),
      signal: controller.signal,
    });

    const data = await res.json();

    if (res.ok && data.id) {
      return { success: true, status: 'sent', messageId: data.id };
    } else {
      console.error('RESEND_API_ERROR:', data);
      return { success: false, status: 'failed', error: data.message || 'Unknown provider error' };
    }
  } catch (err: any) {
    if (err.name === 'AbortError') {
      console.error('EMAIL_TIMEOUT:', payload.subject);
      return { success: false, status: 'failed', error: 'Request timed out' };
    }
    console.error('EMAIL_TRANSPORT_EXCEPTION:', err.message);
    return { success: false, status: 'failed', error: err.message };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Standard Customer Acknowledgement
 */
export async function sendCustomerAcknowledgement(email: string, name: string, idempotencyKey: string) {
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
    replyTo: BUSINESS_EMAIL,
    idempotencyKey
  });
}

/**
 * Standard Owner Notification
 */
export async function sendOwnerNotification(category: string, company: string, summary: string, leadId: string, idempotencyKey: string) {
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
    text,
    idempotencyKey
  });
}
