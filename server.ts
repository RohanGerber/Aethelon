import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dns from 'dns/promises';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ORDER_RECIPIENT_EMAIL = 'gerberrohan@gmail.com';
const SHIPPING_COST_CAD = 1;

interface OrderItemPayload {
  id?: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image?: string;
}

interface OrderEmailPayload {
  customer: {
    firstName: string;
    lastName: string;
    email: string;
  };
  paymentMethod?: 'e-transfer' | 'cash';
  cashDetails?: {
    firstName?: string;
    lastName?: string;
    grade?: string;
    email?: string;
  };
  items: OrderItemPayload[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeImageUrl(url?: string): string {
  if (!url || typeof url !== 'string') return '';
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 200 || /[\r\n,;]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildOrderEmail(payload: OrderEmailPayload) {
  const firstName = payload.customer.firstName.trim();
  const lastName = payload.customer.lastName.trim();
  const email = payload.customer.email.trim();
  const paymentMethodLabel = payload.paymentMethod === 'cash' ? 'Cash' : 'E-Transfer';

  const subtotal = payload.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const total = subtotal + SHIPPING_COST_CAD;

  const itemLinesText = payload.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.category}) — Qty: ${item.quantity} — $${(
          item.price * item.quantity
        ).toLocaleString()} CAD`
    )
    .join('\n');

  const cashTextLines =
    payload.paymentMethod === 'cash' && payload.cashDetails
      ? [
          '',
          'Cash Payment Details:',
          `First Name: ${payload.cashDetails.firstName || ''}`,
          `Last Name: ${payload.cashDetails.lastName || ''}`,
          `Grade: ${payload.cashDetails.grade || ''}`,
          `Email: ${payload.cashDetails.email || ''}`,
        ]
      : [];

  const text = [
    'Aethelon — New Order Received',
    '',
    'Customer Information:',
    `First Name: ${firstName}`,
    `Last Name: ${lastName}`,
    `Email: ${email}`,
    `Payment Method: ${paymentMethodLabel}`,
    ...cashTextLines,
    '',
    'Products Ordered:',
    itemLinesText,
    '',
    `Subtotal: $${subtotal.toLocaleString()} CAD`,
    `Shipping: $${SHIPPING_COST_CAD} CAD`,
    `Total: $${total.toLocaleString()} CAD`,
    '',
    'Estimated Arrival: Maximum 21 business days.',
  ].join('\n');

  const itemsHtml = payload.items
    .map((item) => {
      const safeImage = sanitizeImageUrl(item.image);
      const lineTotal = item.price * item.quantity;
      const imageCell = safeImage
        ? `<img src="${escapeHtml(safeImage)}" alt="${escapeHtml(item.name)}" width="64" height="64" style="width:64px;height:64px;object-fit:contain;background:#f8f8f8;border:1px solid #e5e7eb;display:block;" />`
        : `<div style="width:64px;height:64px;background:#f8f8f8;border:1px solid #e5e7eb;"></div>`;

      return `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #ececec;width:76px;vertical-align:top;">
            ${imageCell}
          </td>
          <td style="padding:14px 12px;border-bottom:1px solid #ececec;vertical-align:middle;">
            <div style="font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#6b7280;margin-bottom:4px;">
              ${escapeHtml(item.category)}
            </div>
            <div style="font-size:15px;font-weight:600;color:#111111;margin-bottom:4px;">
              ${escapeHtml(item.name)}
            </div>
            <div style="font-size:12px;color:#6b7280;">
              Qty: ${item.quantity} &times; $${item.price.toLocaleString()} CAD
            </div>
          </td>
          <td style="padding:14px 0;border-bottom:1px solid #ececec;text-align:right;vertical-align:middle;white-space:nowrap;font-size:14px;font-weight:600;color:#111111;">
            $${lineTotal.toLocaleString()} CAD
          </td>
        </tr>
      `;
    })
    .join('');

  const cashHtmlSection =
    payload.paymentMethod === 'cash' && payload.cashDetails
      ? `
        <div style="margin-top:14px;padding:12px 14px;background:#f9fafb;border:1px solid #e5e7eb;font-size:13px;color:#374151;line-height:1.6;">
          <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:6px;">
            Cash Payment Details
          </div>
          <div><strong>First Name:</strong> ${escapeHtml(payload.cashDetails.firstName || '')}</div>
          <div><strong>Last Name:</strong> ${escapeHtml(payload.cashDetails.lastName || '')}</div>
          <div><strong>Grade:</strong> ${escapeHtml(payload.cashDetails.grade || '')}</div>
          <div><strong>Email:</strong> ${escapeHtml(payload.cashDetails.email || '')}</div>
        </div>
      `
      : '';

  const html = `
    <div style="margin:0;padding:32px 16px;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111111;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;padding:32px;">
        <div style="border-bottom:1px solid #111111;padding-bottom:16px;margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#6b7280;margin-bottom:6px;">
            Aethelon
          </div>
          <h1 style="margin:0;font-size:24px;font-weight:500;color:#111111;">
            New Checkout Order
          </h1>
        </div>

        <div style="margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:10px;">
            Customer Information
          </div>
          <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.7;">
            <tr>
              <td style="color:#6b7280;width:140px;">First Name:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(firstName)}</td>
            </tr>
            <tr>
              <td style="color:#6b7280;">Last Name:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(lastName)}</td>
            </tr>
            <tr>
              <td style="color:#6b7280;">Email:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(email)}</td>
            </tr>
            <tr>
              <td style="color:#6b7280;">Payment Method:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(paymentMethodLabel)}</td>
            </tr>
          </table>
          ${cashHtmlSection}
        </div>

        <div style="margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:8px;">
            Order Layout
          </div>
          <table role="presentation" style="width:100%;border-collapse:collapse;">
            ${itemsHtml}
          </table>
        </div>

        <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:6px 0;color:#6b7280;">Subtotal</td>
            <td style="padding:6px 0;text-align:right;color:#111111;">$${subtotal.toLocaleString()} CAD</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#6b7280;">Shipping</td>
            <td style="padding:6px 0;text-align:right;color:#111111;">$${SHIPPING_COST_CAD} CAD</td>
          </tr>
          <tr>
            <td style="padding:14px 0 0;border-top:1px solid #e5e7eb;font-size:18px;font-weight:600;color:#111111;">Total</td>
            <td style="padding:14px 0 0;border-top:1px solid #e5e7eb;text-align:right;font-size:18px;font-weight:600;color:#111111;">$${total.toLocaleString()} CAD</td>
          </tr>
        </table>

        <div style="margin-top:20px;padding:12px 14px;background:#f9fafb;border:1px solid #e5e7eb;font-size:13px;color:#374151;line-height:1.6;">
          <strong>Estimated Arrival:</strong> Maximum 21 business days.
        </div>
      </div>
    </div>
  `;

  return {
    subject: `New Order from ${firstName} ${lastName} ($${total.toLocaleString()} CAD)`,
    text,
    html,
  };
}

function buildCustomerReceiptEmail(payload: OrderEmailPayload) {
  const firstName = payload.customer.firstName.trim();
  const lastName = payload.customer.lastName.trim();
  const email = payload.customer.email.trim();
  const paymentMethodLabel = payload.paymentMethod === 'cash' ? 'Cash' : 'E-Transfer';
  const orderDate = new Date().toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const subtotal = payload.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const total = subtotal + SHIPPING_COST_CAD;

  const itemLinesText = payload.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.category}) — Qty: ${item.quantity} — $${(
          item.price * item.quantity
        ).toLocaleString()} CAD`
    )
    .join('\n');

  const paymentInstructionsText =
    payload.paymentMethod === 'e-transfer'
      ? `Interac E-Transfer Instructions: Send $${total.toLocaleString()} CAD to ${ORDER_RECIPIENT_EMAIL} and include your first and last name and email in the transfer memo (auto-deposit enabled).`
      : `Payment Method: Cash on delivery.`;

  const text = [
    'Aethelon — Order Receipt',
    `Thank you for your purchase, ${firstName}!`,
    '',
    `Order Date: ${orderDate}`,
    `Customer: ${firstName} ${lastName}`,
    `Email: ${email}`,
    `Payment Method: ${paymentMethodLabel}`,
    '',
    'Items Purchased:',
    itemLinesText,
    '',
    `Subtotal: $${subtotal.toLocaleString()} CAD`,
    `Shipping: $${SHIPPING_COST_CAD} CAD`,
    `Total: $${total.toLocaleString()} CAD`,
    '',
    paymentInstructionsText,
    'Arrival Timeframe: Please allow a maximum of 21 business days for the arrival of your product.',
    'Delivery Reminder: Provide ID or student card when delivered. You will be emailed to let you know where and what time at break to meet in W-O to get the product you bought. If you don\'t show up to the meet up spot, be ready for a follow up email regarding the next meet up spot.',
  ].join('\n');

  const itemsHtml = payload.items
    .map((item) => {
      const safeImage = sanitizeImageUrl(item.image);
      const lineTotal = item.price * item.quantity;
      const imageCell = safeImage
        ? `<img src="${escapeHtml(safeImage)}" alt="${escapeHtml(item.name)}" width="64" height="64" style="width:64px;height:64px;object-fit:contain;background:#f8f8f8;border:1px solid #e5e7eb;display:block;" />`
        : `<div style="width:64px;height:64px;background:#f8f8f8;border:1px solid #e5e7eb;"></div>`;

      return `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #ececec;width:76px;vertical-align:top;">
            ${imageCell}
          </td>
          <td style="padding:14px 12px;border-bottom:1px solid #ececec;vertical-align:middle;">
            <div style="font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#6b7280;margin-bottom:4px;">
              ${escapeHtml(item.category)}
            </div>
            <div style="font-size:15px;font-weight:600;color:#111111;margin-bottom:4px;">
              ${escapeHtml(item.name)}
            </div>
            <div style="font-size:12px;color:#6b7280;">
              Qty: ${item.quantity} &times; $${item.price.toLocaleString()} CAD
            </div>
          </td>
          <td style="padding:14px 0;border-bottom:1px solid #ececec;text-align:right;vertical-align:middle;white-space:nowrap;font-size:14px;font-weight:600;color:#111111;">
            $${lineTotal.toLocaleString()} CAD
          </td>
        </tr>
      `;
    })
    .join('');

  const paymentNoteHtml =
    payload.paymentMethod === 'e-transfer'
      ? `
        <div style="margin-top:20px;padding:14px 16px;background:#f9fafb;border:1px solid #e5e7eb;font-size:13px;color:#374151;line-height:1.6;">
          <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:6px;">
            Interac E-Transfer Instructions
          </div>
          <div>
            Send <strong>$${total.toLocaleString()} CAD</strong> via Interac e-Transfer to <strong>${escapeHtml(ORDER_RECIPIENT_EMAIL)}</strong> and include your <strong>first and last name and email</strong> in the transfer memo. Auto-deposit is enabled.
          </div>
        </div>
      `
      : '';

  const html = `
    <div style="margin:0;padding:32px 16px;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111111;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;padding:32px;">
        <div style="border-bottom:1px solid #111111;padding-bottom:16px;margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#6b7280;margin-bottom:6px;">
            Aethelon
          </div>
          <h1 style="margin:0;font-size:24px;font-weight:500;color:#111111;">
            Order Receipt
          </h1>
          <p style="margin:8px 0 0;font-size:14px;color:#4b5563;">
            Thank you for your purchase, ${escapeHtml(firstName)}. Here is a copy of your receipt.
          </p>
        </div>

        <div style="margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:10px;">
            Receipt Details
          </div>
          <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.7;">
            <tr>
              <td style="color:#6b7280;width:140px;">Date:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(orderDate)}</td>
            </tr>
            <tr>
              <td style="color:#6b7280;">Name:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(firstName)} ${escapeHtml(lastName)}</td>
            </tr>
            <tr>
              <td style="color:#6b7280;">Email:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(email)}</td>
            </tr>
            <tr>
              <td style="color:#6b7280;">Payment Method:</td>
              <td style="font-weight:600;color:#111111;">${escapeHtml(paymentMethodLabel)}</td>
            </tr>
          </table>
        </div>

        <div style="margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:8px;">
            Items Purchased
          </div>
          <table role="presentation" style="width:100%;border-collapse:collapse;">
            ${itemsHtml}
          </table>
        </div>

        <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:6px 0;color:#6b7280;">Subtotal</td>
            <td style="padding:6px 0;text-align:right;color:#111111;">$${subtotal.toLocaleString()} CAD</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#6b7280;">Shipping</td>
            <td style="padding:6px 0;text-align:right;color:#111111;">$${SHIPPING_COST_CAD} CAD</td>
          </tr>
          <tr>
            <td style="padding:14px 0 0;border-top:1px solid #e5e7eb;font-size:18px;font-weight:600;color:#111111;">Total</td>
            <td style="padding:14px 0 0;border-top:1px solid #e5e7eb;text-align:right;font-size:18px;font-weight:600;color:#111111;">$${total.toLocaleString()} CAD</td>
          </tr>
        </table>

        ${paymentNoteHtml}

        <div style="margin-top:20px;padding:14px 16px;background:#f9fafb;border:1px solid #e5e7eb;font-size:13px;color:#111111;line-height:1.6;">
          <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:6px;">
            Estimated Arrival
          </div>
          <div>
            Please allow a maximum of <strong>21 business days</strong> for the arrival of your product.
          </div>
        </div>

        <div style="margin-top:14px;padding:14px 16px;border:1px solid #111111;font-size:13px;font-weight:600;color:#111111;line-height:1.6;">
          Provide ID or student card when delivered. You will be emailed to let you know where and what time at break to meet in W-O to get the product you bought. If you don't show up to the meet up spot, be ready for a follow up email regarding the next meet up spot.
        </div>
      </div>
    </div>
  `;

  return {
    subject: `Your Aethelon Receipt ($${total.toLocaleString()} CAD)`,
    text,
    html,
  };
}

interface ContactEmailPayload {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

function buildContactEmail(payload: ContactEmailPayload) {
  const fullName = [payload.firstName, payload.lastName].filter(Boolean).join(' ') || 'Website Visitor';
  const cleanSubjectHeader = payload.subject.replace(/[\r\n]+/g, ' ').trim();
  const emailSubject = cleanSubjectHeader
    ? `Contact Inquiry: ${cleanSubjectHeader}`
    : `New Contact Message from ${fullName.replace(/[\r\n]+/g, ' ')}`;

  const text = [
    'Aethelon — New Contact Message',
    '',
    `First Name: ${payload.firstName || 'Not provided'}`,
    `Last Name: ${payload.lastName || 'Not provided'}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject || 'Not provided'}`,
    '',
    'Message:',
    payload.message,
  ].join('\n');

  const html = `
    <div style="margin:0;padding:32px 16px;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111111;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;padding:32px;">
        <div style="border-bottom:1px solid #111111;padding-bottom:16px;margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#6b7280;margin-bottom:6px;">
            Aethelon
          </div>
          <h1 style="margin:0;font-size:24px;font-weight:500;color:#111111;">
            New Contact Message
          </h1>
        </div>

        <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.7;margin-bottom:24px;">
          <tr>
            <td style="color:#6b7280;width:120px;">Name:</td>
            <td style="font-weight:600;color:#111111;">${escapeHtml(fullName)}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;">Email:</td>
            <td style="font-weight:600;color:#111111;">${escapeHtml(payload.email)}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;">Subject:</td>
            <td style="font-weight:600;color:#111111;">${escapeHtml(payload.subject || 'Not provided')}</td>
          </tr>
        </table>

        <div style="padding:16px;background:#f9fafb;border:1px solid #e5e7eb;">
          <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:8px;">
            Message
          </div>
          <div style="font-size:14px;color:#111111;line-height:1.6;">
            ${escapeHtml(payload.message).replace(/\r?\n/g, '<br />')}
          </div>
        </div>
      </div>
    </div>
  `;

  return {
    subject: emailSubject,
    text,
    html,
  };
}

interface ReturnReceiptFile {
  name: string;
  type: string;
  size: number;
  buffer: Buffer;
}

interface ReturnEmailPayload {
  fullName: string;
  email: string;
  itemPurchased: string;
  reason: string;
  receiptFile: ReturnReceiptFile;
  notes: string;
}

const ALLOWED_RECEIPT_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

function inferReceiptMimeType(rawType: string, safeName: string): string {
  const normalizedType = rawType.trim().toLowerCase().split(';')[0];
  if (normalizedType === 'image/jpg') return 'image/jpeg';
  if (ALLOWED_RECEIPT_MIME_TYPES.has(normalizedType)) return normalizedType;

  const lowerName = safeName.toLowerCase();
  if (lowerName.endsWith('.png')) return 'image/png';
  if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) return 'image/jpeg';
  if (lowerName.endsWith('.webp')) return 'image/webp';
  if (lowerName.endsWith('.gif')) return 'image/gif';
  if (lowerName.endsWith('.pdf')) return 'application/pdf';
  return '';
}

function matchesReceiptMagicBytes(mime: string, buf: Buffer): boolean {
  if (buf.length < 4) return false;
  if (mime === 'image/png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (mime === 'image/jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === 'image/gif') {
    return buf.subarray(0, 4).toString('ascii') === 'GIF8';
  }
  if (mime === 'image/webp') {
    return (
      buf.length >= 12 &&
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (mime === 'application/pdf') {
    return buf.subarray(0, 1024).toString('latin1').includes('%PDF-');
  }
  return false;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function buildReturnEmail(payload: ReturnEmailPayload) {
  const cleanItemHeader = payload.itemPurchased.replace(/[\r\n]+/g, ' ').trim();
  const cleanNameHeader = payload.fullName.replace(/[\r\n]+/g, ' ').trim();
  const emailSubject = `Return Request: ${cleanItemHeader} (${cleanNameHeader})`;
  const formattedSize = formatFileSize(payload.receiptFile.size);

  const text = [
    'Aethelon — New Return Request',
    '',
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Product Purchased: ${payload.itemPurchased}`,
    `Reason for Return: ${payload.reason}`,
    `Digital Receipt File: ${payload.receiptFile.name} (${formattedSize}, attached)`,
    '',
    'Additional Notes:',
    payload.notes || 'None provided',
  ].join('\n');

  const html = `
    <div style="margin:0;padding:32px 16px;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111111;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;padding:32px;">
        <div style="border-bottom:1px solid #111111;padding-bottom:16px;margin-bottom:24px;">
          <div style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#6b7280;margin-bottom:6px;">
            Aethelon
          </div>
          <h1 style="margin:0;font-size:24px;font-weight:500;color:#111111;">
            Return Request
          </h1>
        </div>

        <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.7;margin-bottom:24px;">
          <tr>
            <td style="color:#6b7280;width:150px;">Customer Name:</td>
            <td style="font-weight:600;color:#111111;">${escapeHtml(payload.fullName)}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;">Email:</td>
            <td style="font-weight:600;color:#111111;">${escapeHtml(payload.email)}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;">Product Purchased:</td>
            <td style="font-weight:600;color:#111111;">${escapeHtml(payload.itemPurchased)}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;">Reason:</td>
            <td style="font-weight:600;color:#111111;">${escapeHtml(payload.reason)}</td>
          </tr>
        </table>

        <div style="padding:16px;background:#f9fafb;border:1px solid #e5e7eb;margin-bottom:16px;">
          <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:8px;">
            Uploaded Digital Receipt (Attached)
          </div>
          <div style="font-size:13px;color:#111111;font-weight:600;">
            ${escapeHtml(payload.receiptFile.name)}
          </div>
          <div style="font-size:12px;color:#6b7280;margin-top:2px;">
            ${escapeHtml(payload.receiptFile.type)} &bull; ${escapeHtml(formattedSize)}
          </div>
        </div>

        <div style="padding:16px;background:#f9fafb;border:1px solid #e5e7eb;">
          <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:#111111;margin-bottom:8px;">
            Additional Details
          </div>
          <div style="font-size:14px;color:#111111;line-height:1.6;">
            ${escapeHtml(payload.notes || 'None provided').replace(/\r?\n/g, '<br />')}
          </div>
        </div>
      </div>
    </div>
  `;

  return {
    subject: emailSubject,
    text,
    html,
  };
}

function cleanEnv(val?: string): string {
  return val ? val.trim().replace(/^["']|["']$/g, '') : '';
}

function normalizeSmtpHost(rawHost: string): string {
  let host = rawHost.trim();
  if (!host) return 'smtp.gmail.com';
  if (/^https?:\/\//i.test(host)) {
    try {
      host = new URL(host).hostname;
    } catch {
      host = host.replace(/^https?:\/\//i, '').split('/')[0];
    }
  }
  const lower = host.toLowerCase();
  if (
    host.includes('@') ||
    lower === 'gmail' ||
    lower === 'gmail.com' ||
    lower.startsWith('my_') ||
    lower.startsWith('your_')
  ) {
    return 'smtp.gmail.com';
  }
  return host;
}

async function resolveSmtpConfig() {
  const smtpUser = cleanEnv(process.env.SMTP_USER);
  let smtpPass = cleanEnv(process.env.SMTP_PASS);
  let smtpHost = normalizeSmtpHost(cleanEnv(process.env.SMTP_HOST));
  let didFallbackHost = false;

  if (smtpHost !== 'smtp.gmail.com') {
    try {
      await dns.lookup(smtpHost);
    } catch {
      smtpHost = 'smtp.gmail.com';
      didFallbackHost = true;
    }
  }

  const rawPort = cleanEnv(process.env.SMTP_PORT);
  const parsedPort = rawPort && Number.isFinite(Number(rawPort)) ? Number(rawPort) : 465;
  const smtpPort = didFallbackHost ? 465 : parsedPort;
  const rawSecure = cleanEnv(process.env.SMTP_SECURE).toLowerCase();
  const smtpSecure = didFallbackHost
    ? true
    : rawSecure
    ? rawSecure === 'true'
    : smtpPort === 465;
  const rawFrom = cleanEnv(process.env.SMTP_FROM);
  const angleMatch = rawFrom.match(/<([^>]+)>/);
  const candidateFrom = angleMatch ? angleMatch[1].trim() : rawFrom;
  const smtpFromAddress =
    candidateFrom && isValidEmail(candidateFrom) ? candidateFrom : smtpUser;

  if (smtpHost.includes('gmail.com')) {
    smtpPass = smtpPass.replace(/\s+/g, '');
  }

  return {
    smtpUser,
    smtpPass,
    smtpHost,
    smtpPort,
    smtpSecure,
    smtpFromAddress,
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  const standardJsonParser = express.json({ limit: '256kb' });
  const returnUploadJsonParser = express.json({ limit: '8mb' });
  app.use((req, res, next) => {
    if (req.path === '/api/returns/email') {
      return returnUploadJsonParser(req, res, next);
    }
    return standardJsonParser(req, res, next);
  });
  app.use(
    (
      err: { status?: number; type?: string } | null,
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (err && (err.type === 'entity.parse.failed' || err.status === 400)) {
        return res.status(400).json({ ok: false, error: 'Invalid JSON request payload.' });
      }
      if (err && err.type === 'entity.too.large') {
        return res.status(413).json({ ok: false, error: 'Uploaded file or payload is too large (max 5 MB).' });
      }
      return next(err);
    }
  );

  app.post('/api/orders/email', async (req, res) => {
    const body = req.body as Partial<OrderEmailPayload> | undefined;

    if (
      !body ||
      !body.customer ||
      typeof body.customer.firstName !== 'string' ||
      typeof body.customer.lastName !== 'string' ||
      typeof body.customer.email !== 'string' ||
      !body.customer.firstName.trim() ||
      !body.customer.lastName.trim() ||
      !isValidEmail(body.customer.email.trim())
    ) {
      return res.status(400).json({
        ok: false,
        error: 'Valid customer first name, last name, and email are required.',
      });
    }

    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
      return res.status(400).json({
        ok: false,
        error: 'Order must contain at least one valid product.',
      });
    }

    const sanitizedItems: OrderItemPayload[] = [];
    for (const rawItem of body.items) {
      if (
        !rawItem ||
        typeof rawItem.name !== 'string' ||
        typeof rawItem.category !== 'string' ||
        typeof rawItem.price !== 'number' ||
        !Number.isFinite(rawItem.price) ||
        rawItem.price < 0 ||
        typeof rawItem.quantity !== 'number' ||
        !Number.isInteger(rawItem.quantity) ||
        rawItem.quantity <= 0
      ) {
        return res.status(400).json({
          ok: false,
          error: 'Invalid product item in order payload.',
        });
      }

      sanitizedItems.push({
        id: typeof rawItem.id === 'string' ? rawItem.id.slice(0, 120) : undefined,
        name: rawItem.name.slice(0, 200),
        category: rawItem.category.slice(0, 100),
        price: rawItem.price,
        quantity: rawItem.quantity,
        image: typeof rawItem.image === 'string' ? rawItem.image : undefined,
      });
    }

    const normalizedPayload: OrderEmailPayload = {
      customer: {
        firstName: body.customer.firstName.trim().slice(0, 100),
        lastName: body.customer.lastName.trim().slice(0, 100),
        email: body.customer.email.trim().slice(0, 200),
      },
      paymentMethod: body.paymentMethod === 'cash' ? 'cash' : 'e-transfer',
      cashDetails:
        body.paymentMethod === 'cash' &&
        body.cashDetails &&
        typeof body.cashDetails === 'object'
          ? {
              firstName: String(body.cashDetails.firstName || '').trim().slice(0, 100),
              lastName: String(body.cashDetails.lastName || '').trim().slice(0, 100),
              grade: String(body.cashDetails.grade || '').trim().slice(0, 50),
              email: String(body.cashDetails.email || '').trim().slice(0, 200),
            }
          : undefined,
      items: sanitizedItems,
    };

    const { subject, text, html } = buildOrderEmail(normalizedPayload);
    let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

    try {
      const smtpConfig = await resolveSmtpConfig();

      if (!smtpConfig.smtpUser || !smtpConfig.smtpPass) {
        return res.status(503).json({
          ok: false,
          delivered: false,
          error: 'Email delivery requires SMTP_USER and SMTP_PASS environment variables.',
        });
      }

      transporter = nodemailer.createTransport({
        host: smtpConfig.smtpHost,
        port: smtpConfig.smtpPort,
        secure: smtpConfig.smtpSecure,
        auth: {
          user: smtpConfig.smtpUser,
          pass: smtpConfig.smtpPass,
        },
      });

      const sender = {
        name: 'Aethelon',
        address: smtpConfig.smtpFromAddress,
      };

      await transporter.sendMail({
        from: sender,
        to: ORDER_RECIPIENT_EMAIL,
        replyTo: normalizedPayload.customer.email,
        subject,
        text,
        html,
      });

      let receiptDelivered = true;
      let receiptWarning: string | undefined;
      try {
        const receipt = buildCustomerReceiptEmail(normalizedPayload);
        await transporter.sendMail({
          from: sender,
          to: normalizedPayload.customer.email,
          replyTo: ORDER_RECIPIENT_EMAIL,
          subject: receipt.subject,
          text: receipt.text,
          html: receipt.html,
        });
      } catch (receiptError) {
        receiptDelivered = false;
        const errCode = (receiptError as { code?: string })?.code;
        receiptWarning = errCode
          ? `Order received, but customer receipt could not be delivered (${errCode}).`
          : 'Order received, but customer receipt could not be delivered.';
        console.error('Customer receipt delivery warning:', errCode || 'unknown_error');
      }

      return res.status(200).json({
        ok: true,
        delivered: true,
        receiptDelivered,
        ...(receiptWarning ? { receiptWarning } : {}),
      });
    } catch (error) {
      const errObj = error as { code?: string; responseCode?: number; message?: string };
      let friendlyError = 'Failed to send order confirmation email.';
      if (errObj?.code === 'EAUTH' || errObj?.responseCode === 535) {
        friendlyError =
          'Email login failed. Set SMTP_USER to your Gmail address and SMTP_PASS to a 16-character Google App Password.';
      } else if (errObj?.code === 'EDNS') {
        friendlyError =
          'Email server hostname could not be resolved. Set SMTP_HOST to smtp.gmail.com (or leave it empty).';
      } else if (errObj?.code === 'ESOCKET' || errObj?.code === 'ECONNREFUSED' || errObj?.code === 'ETIMEDOUT') {
        friendlyError = 'Could not connect to the email server. Check SMTP_HOST and SMTP_PORT.';
      }

      return res.status(502).json({
        ok: false,
        error: friendlyError,
        code: errObj?.code || undefined,
      });
    } finally {
      transporter?.close();
    }
  });

  app.get('/api/orders/email/verify', async (_req, res) => {
    const smtpConfig = await resolveSmtpConfig();
    if (!smtpConfig.smtpUser || !smtpConfig.smtpPass) {
      return res.status(200).json({ configured: false, verified: false });
    }

    let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;
    try {
      transporter = nodemailer.createTransport({
        host: smtpConfig.smtpHost,
        port: smtpConfig.smtpPort,
        secure: smtpConfig.smtpSecure,
        auth: {
          user: smtpConfig.smtpUser,
          pass: smtpConfig.smtpPass,
        },
      });
      await transporter.verify();
      return res.status(200).json({ configured: true, verified: true });
    } catch (error) {
      const errObj = error as { code?: string; responseCode?: number };
      return res.status(200).json({
        configured: true,
        verified: false,
        code: errObj?.code || undefined,
        responseCode: errObj?.responseCode || undefined,
      });
    } finally {
      transporter?.close();
    }
  });

  app.post('/api/contact/email', async (req, res) => {
    const body = req.body as Partial<ContactEmailPayload> | undefined;

    if (
      !body ||
      typeof body.email !== 'string' ||
      !isValidEmail(body.email.trim()) ||
      typeof body.message !== 'string' ||
      !body.message.trim()
    ) {
      return res.status(400).json({
        ok: false,
        error: 'A valid email address and message are required.',
      });
    }

    const normalizedPayload: ContactEmailPayload = {
      firstName: typeof body.firstName === 'string' ? body.firstName.trim().slice(0, 100) : '',
      lastName: typeof body.lastName === 'string' ? body.lastName.trim().slice(0, 100) : '',
      email: body.email.trim().slice(0, 200),
      subject: typeof body.subject === 'string' ? body.subject.trim().slice(0, 200) : '',
      message: body.message.trim().slice(0, 5000),
    };

    const { subject, text, html } = buildContactEmail(normalizedPayload);
    let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

    try {
      const smtpConfig = await resolveSmtpConfig();

      if (!smtpConfig.smtpUser || !smtpConfig.smtpPass) {
        return res.status(503).json({
          ok: false,
          error: 'Email delivery requires SMTP_USER and SMTP_PASS environment variables.',
        });
      }

      transporter = nodemailer.createTransport({
        host: smtpConfig.smtpHost,
        port: smtpConfig.smtpPort,
        secure: smtpConfig.smtpSecure,
        auth: {
          user: smtpConfig.smtpUser,
          pass: smtpConfig.smtpPass,
        },
      });

      await transporter.sendMail({
        from: {
          name: 'Aethelon',
          address: smtpConfig.smtpFromAddress,
        },
        to: ORDER_RECIPIENT_EMAIL,
        replyTo: normalizedPayload.email,
        subject,
        text,
        html,
      });

      return res.status(200).json({ ok: true, delivered: true });
    } catch (error) {
      const errObj = error as { code?: string; responseCode?: number };
      let friendlyError = 'Failed to send message email.';
      if (errObj?.code === 'EAUTH' || errObj?.responseCode === 535) {
        friendlyError =
          'Email login failed. Set SMTP_USER to your Gmail address and SMTP_PASS to a 16-character Google App Password.';
      } else if (errObj?.code === 'EDNS') {
        friendlyError =
          'Email server hostname could not be resolved. Set SMTP_HOST to smtp.gmail.com (or leave it empty).';
      } else if (errObj?.code === 'ESOCKET' || errObj?.code === 'ECONNREFUSED' || errObj?.code === 'ETIMEDOUT') {
        friendlyError = 'Could not connect to the email server. Check SMTP_HOST and SMTP_PORT.';
      }

      return res.status(502).json({
        ok: false,
        error: friendlyError,
        code: errObj?.code || undefined,
      });
    } finally {
      transporter?.close();
    }
  });

  app.post('/api/returns/email', async (req, res) => {
    const body = req.body as
      | {
          fullName?: unknown;
          email?: unknown;
          itemPurchased?: unknown;
          reason?: unknown;
          notes?: unknown;
          receiptFile?: {
            name?: unknown;
            type?: unknown;
            dataBase64?: unknown;
          };
        }
      | undefined;

    if (
      !body ||
      typeof body.fullName !== 'string' ||
      !body.fullName.trim() ||
      typeof body.email !== 'string' ||
      !isValidEmail(body.email.trim()) ||
      typeof body.itemPurchased !== 'string' ||
      !body.itemPurchased.trim() ||
      typeof body.reason !== 'string' ||
      !body.reason.trim()
    ) {
      return res.status(400).json({
        ok: false,
        error: 'Full name, valid email address, product purchased, and return reason are required.',
      });
    }

    const rawFile = body.receiptFile;
    if (
      !rawFile ||
      typeof rawFile.name !== 'string' ||
      !rawFile.name.trim() ||
      typeof rawFile.dataBase64 !== 'string' ||
      !rawFile.dataBase64.trim()
    ) {
      return res.status(400).json({
        ok: false,
        error: 'Please upload your digital receipt file (PNG, JPG, WEBP, GIF, or PDF).',
      });
    }

    const safeFileName = path
      .basename(rawFile.name.trim())
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .slice(0, 120) || 'receipt';
    const rawMime = typeof rawFile.type === 'string' ? rawFile.type : '';
    const validatedMime = inferReceiptMimeType(rawMime, safeFileName);
    if (!validatedMime) {
      return res.status(400).json({
        ok: false,
        error: 'Unsupported file type. Please upload a PNG, JPG, WEBP, GIF, or PDF receipt.',
      });
    }

    const cleanedBase64 = rawFile.dataBase64
      .trim()
      .replace(/^data:[^;]+;base64,/i, '')
      .replace(/\s+/g, '');
    if (!/^[A-Za-z0-9+/]+=*$/.test(cleanedBase64)) {
      return res.status(400).json({
        ok: false,
        error: 'Invalid uploaded receipt file data.',
      });
    }

    const fileBuffer = Buffer.from(cleanedBase64, 'base64');
    if (fileBuffer.length === 0 || fileBuffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({
        ok: false,
        error: 'Receipt file must be between 1 byte and 5 MB.',
      });
    }

    if (!matchesReceiptMagicBytes(validatedMime, fileBuffer)) {
      return res.status(400).json({
        ok: false,
        error: 'Uploaded file contents do not match an allowed image or PDF receipt.',
      });
    }

    const normalizedPayload: ReturnEmailPayload = {
      fullName: body.fullName.trim().slice(0, 150),
      email: body.email.trim().slice(0, 200),
      itemPurchased: body.itemPurchased.trim().slice(0, 300),
      reason: body.reason.trim().slice(0, 200),
      receiptFile: {
        name: safeFileName,
        type: validatedMime,
        size: fileBuffer.length,
        buffer: fileBuffer,
      },
      notes: typeof body.notes === 'string' ? body.notes.trim().slice(0, 3000) : '',
    };

    const { subject, text, html } = buildReturnEmail(normalizedPayload);
    let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

    try {
      const smtpConfig = await resolveSmtpConfig();

      if (!smtpConfig.smtpUser || !smtpConfig.smtpPass) {
        return res.status(503).json({
          ok: false,
          error: 'Email delivery requires SMTP_USER and SMTP_PASS environment variables.',
        });
      }

      transporter = nodemailer.createTransport({
        host: smtpConfig.smtpHost,
        port: smtpConfig.smtpPort,
        secure: smtpConfig.smtpSecure,
        auth: {
          user: smtpConfig.smtpUser,
          pass: smtpConfig.smtpPass,
        },
      });

      await transporter.sendMail({
        from: {
          name: 'Aethelon',
          address: smtpConfig.smtpFromAddress,
        },
        to: ORDER_RECIPIENT_EMAIL,
        replyTo: normalizedPayload.email,
        subject,
        text,
        html,
        attachments: [
          {
            filename: normalizedPayload.receiptFile.name,
            content: normalizedPayload.receiptFile.buffer,
            contentType: normalizedPayload.receiptFile.type,
          },
        ],
      });

      return res.status(200).json({ ok: true, delivered: true });
    } catch (error) {
      const errObj = error as { code?: string; responseCode?: number };
      let friendlyError = 'Failed to send return request email.';
      if (errObj?.code === 'EAUTH' || errObj?.responseCode === 535) {
        friendlyError =
          'Email login failed. Set SMTP_USER to your Gmail address and SMTP_PASS to a 16-character Google App Password.';
      } else if (errObj?.code === 'EDNS') {
        friendlyError =
          'Email server hostname could not be resolved. Set SMTP_HOST to smtp.gmail.com (or leave it empty).';
      } else if (errObj?.code === 'ESOCKET' || errObj?.code === 'ECONNREFUSED' || errObj?.code === 'ETIMEDOUT') {
        friendlyError = 'Could not connect to the email server. Check SMTP_HOST and SMTP_PORT.';
      }

      return res.status(502).json({
        ok: false,
        error: friendlyError,
        code: errObj?.code || undefined,
      });
    } finally {
      transporter?.close();
    }
  });

  app.all('/api/*', (_req, res) => {
    return res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
