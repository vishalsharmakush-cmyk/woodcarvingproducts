import { WHATSAPP_NUMBER } from "./constants";

interface ProductInquiry {
  type: "product";
  productName: string;
  productCategory: string;
}

interface CustomInquiry {
  type: "custom";
  furnitureType: string;
  style: string;
  woodType: string;
  budget: string;
  description?: string;
  name: string;
}

interface GeneralInquiry {
  type: "general";
}

type InquiryContext = ProductInquiry | CustomInquiry | GeneralInquiry;

export function buildWhatsAppUrl(context: InquiryContext): string {
  let message: string;

  switch (context.type) {
    case "product":
      message = [
        `Hello HYS,`,
        ``,
        `I'm interested in: *${context.productName}*`,
        `Category: ${context.productCategory}`,
        ``,
        `I'd love to learn more about availability, customization options, and pricing.`,
        ``,
        `Looking forward to hearing from you.`,
      ].join("\n");
      break;

    case "custom":
      message = [
        `Hello HYS,`,
        ``,
        `I'd like to discuss a custom furniture piece:`,
        ``,
        `• *Type:* ${context.furnitureType}`,
        `• *Style:* ${context.style}`,
        `• *Wood:* ${context.woodType}`,
        `• *Budget:* ${context.budget}`,
        context.description ? `• *Vision:* ${context.description}` : "",
        ``,
        `Submitted by: ${context.name}`,
        ``,
        `Please connect me with a design consultant.`,
      ]
        .filter(Boolean)
        .join("\n");
      break;

    case "general":
      message = [
        `Hello HYS,`,
        ``,
        `I'm interested in your handcrafted furniture collection.`,
        `I'd love to discuss my requirements with your team.`,
      ].join("\n");
      break;
  }

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
