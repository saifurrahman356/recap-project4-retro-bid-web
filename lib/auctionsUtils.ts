function formatPrice(cents: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

function getTimeRemaining(endsAt: string, now: number) {
  const diff = new Date(endsAt).getTime() - now;

  if (diff <= 0) return "Ended";

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);

  if (days > 0) return `${days}d ${hours}h left`;

  const minutes = Math.floor((diff % 3600000) / 60000);

  return `${hours}h ${minutes}m left`;
}
export { formatPrice, getTimeRemaining };
