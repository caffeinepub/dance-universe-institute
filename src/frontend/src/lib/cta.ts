const PRIMARY_PHONE = '+918983984999';
const INSTITUTE_NAME = 'Dance Universe Institute';

export function buildWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${PRIMARY_PHONE}?text=${encodedMessage}`;
}

export function buildWhatsAppEnquiryLink(name: string, phone: string, message: string): string {
  const fullMessage = `Hello! I'm ${name}.\n\nPhone: ${phone}\n\nMessage: ${message}\n\nI would like to know more about ${INSTITUTE_NAME}.`;
  return buildWhatsAppLink(fullMessage);
}
