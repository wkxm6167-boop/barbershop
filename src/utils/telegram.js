import { formatMoney } from "./format";
import { TRANSLATIONS } from "../data/translations";

export async function sendTelegramNotification(booking, settings) {
  const text =
    `✂️ *Yangi Buyurtma — IboBarberShop*\n` +
    `👤 Mijoz: ${booking.clientName}\n` +
    `📞 Tel: ${booking.phone}\n` +
    `💈 Usta: ${booking.barberName}\n` +
    `🛠 Xizmat: ${TRANSLATIONS.uz.services[booking.serviceKey]}\n` +
    `📅 Sana / Vaqt: ${booking.date} | ${booking.time}\n` +
    `💰 Narx: ${formatMoney(booking.price)} so'm`;

  if (settings.botToken && settings.chatId) {
    try {
      await fetch(
        `https://api.telegram.org/bot${settings.botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: settings.chatId,
            text,
            parse_mode: "Markdown",
          }),
        }
      );
      return true;
    } catch (err) {
      console.warn("Telegram API xatosi:", err);
      return false;
    }
  }
  return false;
}