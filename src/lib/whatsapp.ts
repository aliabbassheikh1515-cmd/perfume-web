import { CartItem } from "@/src/types";

export const WHATSAPP_NUMBER = "923104949177";

export interface WhatsAppOrderParams {
  name: string;
  price: string;
  quantity?: number;
  collection?: string;
  variant?: string;
  url?: string;
  sku?: string;
}

/**
 * Build a WhatsApp click-to-chat URL with a safely encoded pre-written order message.
 * Works on both mobile (WhatsApp app) and desktop (WhatsApp Web).
 */
export function getWhatsAppOrderUrl(params: WhatsAppOrderParams): string {
  const lines: string[] = [
    "Hello! I'd like to order:",
    "",
    `Product: ${params.name}`,
    `Price: ${params.price}`,
  ];

  if (params.quantity && params.quantity > 0) {
    lines.push(`Quantity: ${params.quantity}`);
  }
  if (params.collection) {
    lines.push(`Collection: ${params.collection}`);
  }
  if (params.variant) {
    lines.push(`Variant: ${params.variant}`);
  }
  if (params.sku) {
    lines.push(`SKU: ${params.sku}`);
  }
  if (params.url) {
    lines.push(`Product URL: ${params.url}`);
  }

  lines.push("", "Please confirm availability and order details.");

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

/**
 * Build a WhatsApp click-to-chat URL for all items currently in the shopping cart.
 */
export function getWhatsAppCartOrderUrl(items: CartItem[], total: number): string {
  const lines: string[] = ["Hello! I'd like to place an order for:", ""];

  items.forEach((item, index) => {
    const subtotal = item.priceNum * item.qty;
    lines.push(`${index + 1}. ${item.title}`);
    lines.push(`   Price: ${item.price}`);
    lines.push(`   Quantity: ${item.qty}`);
    if (items.length > 1) {
      lines.push(`   Subtotal: Rs ${subtotal.toLocaleString()}`);
    }
    lines.push("");
  });

  lines.push(`Total: Rs ${total.toLocaleString()}`);
  lines.push("", "Please confirm availability and order details.");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Build a WhatsApp click-to-chat URL for a generic chat inquiry.
 */
export function getWhatsAppChatUrl(
  text: string = "Hello! I'm interested in your perfume collection."
): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
