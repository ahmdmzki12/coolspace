import { BRAND_INFO } from "@/data/coolspace";

export function buildWhatsAppUrl(message: string, useSecondary = false): string {
  const phone = useSecondary
    ? BRAND_INFO.whatsappSecondaryNumber
    : BRAND_INFO.whatsappPrimaryNumber;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildQuickBookingMessage(params: {
  service: string;
  units: string;
  location: string;
}): string {
  const cleanLocation = params.location.trim() || "Depok & sekitarnya";
  return [
    "Halo Coolspace, saya ingin booking layanan AC:",
    `- Layanan: ${params.service}`,
    `- Jumlah Unit: ${params.units}`,
    `- Lokasi / Kecamatan: ${cleanLocation}`,
    "",
    "Mohon info jadwal teknisi yang tersedia hari ini/terdekat. Terima kasih!",
  ].join("\n");
}

export function buildPackageBookingMessage(packageName: string, price: string): string {
  return [
    `Halo Coolspace, saya tertarik memilih paket *${packageName}* (${price} / unit).`,
    "Mohon info jadwal kedatangan teknisi yang tersedia. Terima kasih!",
  ].join("\n");
}
