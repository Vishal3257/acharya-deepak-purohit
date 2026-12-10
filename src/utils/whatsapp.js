import { SITE_INFO } from "@/data/siteData";

export function getWhatsAppUrl(customMessage = "") {
  const defaultMsg =
    "नमस्ते आचार्य दीपक पुरोहित जी, मुझे वैदिक हवन एवं धार्मिक अनुष्ठान बुकिंग के लिए संपर्क करना है।";
  const text = customMessage || defaultMsg;
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getPackageBookingUrl(packageTitle, price) {
  const msg = `नमस्ते आचार्य दीपक पुरोहित जी, मुझे "${packageTitle}" (${price}) की पूजा/हवन बुकिंग के बारे में जानकारी एवं मुहूर्त चाहिए।`;
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}