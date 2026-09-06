export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 6) return phone;
  const first2 = digits.slice(0, 2);
  const last4 = digits.slice(-4);
  const maskedCount = digits.length - 6;
  return `+${first2} ${'•'.repeat(Math.max(maskedCount, 4)).slice(0, maskedCount)}${last4}`;
}
