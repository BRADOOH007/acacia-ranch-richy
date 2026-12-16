export const KES_PER_USD = 128;

const kesFormatter = new Intl.NumberFormat('en-KE', {
  maximumFractionDigits: 0,
});

export function kes(amount: number): string {
  return `KES ${kesFormatter.format(amount)}`;
}

export function usd(amount: number): string {
  return `≈ $${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(
    Math.round(amount / KES_PER_USD),
  )}`;
}

export function price(amount: number): string {
  return `${kes(amount)} <span class="approx">${usd(amount)}</span>`;
}

export function shortDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function readingTime(text: string): number {
  return Math.max(3, Math.round(text.split(/\s+/).length / 210));
}
