export function generateRequestId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'REISE-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatVehicleCategory(category: string): string {
  const map: Record<string, string> = {
    '4-8': 'Kleinbus (4–8 Plätze)',
    '15-18': 'Minibus (15–18 Plätze)',
    '49-63': 'Reisebus (49–63 Plätze)',
    '65-78': 'Großbus (65–78 Plätze)',
  };
  return map[category] || category;
}

export function formatTripFormat(format: string): string {
  const map: Record<string, string> = {
    transfer: 'Transfer',
    excursion: 'Exkursion',
    corporate: 'Firmenevent',
    'multi-stop': 'Mehrstopp-Route',
  };
  return map[format] || format;
}
