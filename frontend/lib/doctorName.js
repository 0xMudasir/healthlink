// Doctor names are stored without a title, but a name typed as "Dr. Sana Akhtar"
// must not render as "Dr. Dr. Sana Akhtar".
export function doctorName(name) {
  return `Dr. ${(name || '').replace(/^dr(\.\s*|\s+)/i, '')}`;
}
