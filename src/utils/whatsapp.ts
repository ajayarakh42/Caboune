export function cleanPhoneNumber(phone: string): string {
  // Remove spaces, +, dashes, brackets
  return phone.replace(/[^0-9]/g, '');
}

export function createWhatsAppUrl(whatsappNumber: string, message: string): string {
  const cleaned = cleanPhoneNumber(whatsappNumber);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleaned}?text=${encodedMessage}`;
}

export interface QuickBookingPayload {
  tripType: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  vehicleType: string;
  passengers: number;
  estimatedFare?: number;
  additionalNotes?: string;
}

export function buildWhatsAppBookingMessage(
  companyName: string,
  payload: QuickBookingPayload
): string {
  let msg = `🚕 *NEW CAB BOOKING REQUEST - ${companyName.toUpperCase()}*\n\n`;
  msg += `📍 *Trip Type:* ${payload.tripType}\n`;
  msg += `🚩 *Pickup Location:* ${payload.pickupLocation || 'Not specified'}\n`;
  msg += `🎯 *Drop Location:* ${payload.dropLocation || 'Not specified'}\n`;
  msg += `📅 *Pickup Date:* ${payload.pickupDate || 'Today'}\n`;
  msg += `⏰ *Pickup Time:* ${payload.pickupTime || 'ASAP'}\n`;
  msg += `🚘 *Vehicle Choice:* ${payload.vehicleType}\n`;
  msg += `👥 *Passengers:* ${payload.passengers || 1}\n`;

  if (payload.estimatedFare && payload.estimatedFare > 0) {
    msg += `💰 *Est. Base Fare:* ₹${payload.estimatedFare.toLocaleString('en-IN')}\n`;
  }

  if (payload.additionalNotes && payload.additionalNotes.trim()) {
    msg += `📝 *Notes:* ${payload.additionalNotes}\n`;
  }

  msg += `\nPlease confirm vehicle availability and final fare. Thank you!`;
  return msg;
}

export function buildWhatsAppRouteMessage(
  companyName: string,
  routeName: string,
  price: number,
  vehicleName: string
): string {
  return `Hello ${companyName}! 🚖\nI want to book the *${routeName}* package starting at ₹${price.toLocaleString('en-IN')} (${vehicleName}). Please send availability & booking details.`;
}

export function buildWhatsAppGeneralQueryMessage(
  companyName: string,
  queryTopic: string
): string {
  return `Hello ${companyName}! 🚖\nI have a query regarding: *${queryTopic}*. Please assist me with options & rates.`;
}
