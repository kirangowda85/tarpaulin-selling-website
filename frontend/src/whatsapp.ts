import { WHATSAPP_NUMBER } from "./data";
import type { OrderSummary } from "./types";

export function buildWhatsAppUrl(order: OrderSummary) {
  const lines = [
    "New Tarpaulin Order Inquiry",
    `Product Name: ${order.productName}`,
    `GSM: ${order.gsm}`,
    `Color: ${order.color}`,
    `Length: ${order.length} ft`,
    `Width: ${order.width} ft`,
    `Quantity: ${order.quantity}`,
    `Calculated Price: INR ${order.calculatedPrice.toLocaleString("en-IN")}`
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

