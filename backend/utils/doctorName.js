// Doctor names are stored without a title, but a name typed as "Dr. Sana Akhtar"
// must not render as "Dr. Dr. Sana Akhtar". Mirrors frontend/lib/doctorName.js.
const doctorName = (name) => `Dr. ${(name || '').replace(/^dr(\.\s*|\s+)/i, '')}`;

module.exports = doctorName;
