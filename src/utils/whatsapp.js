import { COMPANY } from '../data/company';

/**
 * Build a WhatsApp URL targeting Frame-X's official number (923404776702)
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encoded}`;
}

export function openWhatsApp(message) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function buildProductQuotationMessage({
  productName,
  category,
  widthFt,
  heightFt,
  quantity,
  finish,
  glass,
  meshIncluded,
  estimatedArea,
  estimatedTotal,
  location,
  notes,
}) {
  const lines = [
    `Hello Frame-X Team,`,
    `I would like to request an official quotation for:`,
    ``,
    `*Product:* ${productName}`,
    `*Category:* ${category === 'upvc' ? 'uPVC Systems' : 'Aluminium Systems'}`,
  ];

  if (widthFt && heightFt) {
    lines.push(`*Dimensions:* ${widthFt} ft (W) × ${heightFt} ft (H)`);
  }
  if (quantity) {
    lines.push(`*Quantity:* ${quantity} unit(s)`);
  }
  if (estimatedArea) {
    lines.push(`*Total Area:* ${estimatedArea.toFixed(1)} sq ft`);
  }
  if (finish) {
    lines.push(`*Profile Finish:* ${finish}`);
  }
  if (glass) {
    lines.push(`*Glazing:* ${glass}`);
  }
  if (meshIncluded !== undefined) {
    lines.push(`*Insect Mesh Screen:* ${meshIncluded ? 'Yes (Included)' : 'No'}`);
  }
  if (estimatedTotal) {
    lines.push(`*Online Estimate:* PKR ${Math.round(estimatedTotal).toLocaleString()}`);
  }
  if (location) {
    lines.push(`*Project Location:* ${location}`);
  }
  if (notes) {
    lines.push(`*Additional Notes:* ${notes}`);
  }

  lines.push(``, `Please share the confirmed quotation & site-visit availability.`);
  return lines.join('\n');
}

export function buildQuoteListMessage(items, customerInfo = {}) {
  const lines = [
    `Hello Frame-X Team,`,
    `I have prepared a multi-item Quotation List on your website:`,
    ``,
  ];

  let grandArea = 0;
  let grandTotal = 0;

  items.forEach((item, idx) => {
    const area = (Number(item.widthFt) || 0) * (Number(item.heightFt) || 0) * (Number(item.quantity) || 1);
    const total = Number(item.estimatedTotal) || 0;
    grandArea += area;
    grandTotal += total;

    lines.push(`${idx + 1}. *${item.productName}* (${item.category === 'upvc' ? 'uPVC' : 'Aluminium'})`);
    lines.push(
      `   Size: ${item.widthFt}ft × ${item.heightFt}ft | Qty: ${item.quantity} | Area: ${area.toFixed(1)} sq ft`
    );
    lines.push(`   Finish: ${item.finish} | Glass: ${item.glass}${item.meshIncluded ? ' | +Mesh' : ''}`);
    if (total > 0) {
      lines.push(`   Est: PKR ${Math.round(total).toLocaleString()}`);
    }
    lines.push('');
  });

  lines.push(`*Total Items:* ${items.length}`);
  lines.push(`*Combined Area:* ${grandArea.toFixed(1)} sq ft`);
  if (grandTotal > 0) {
    lines.push(`*Estimated Grand Total:* PKR ${Math.round(grandTotal).toLocaleString()}`);
  }

  if (customerInfo.name) lines.push(`*Name:* ${customerInfo.name}`);
  if (customerInfo.location) lines.push(`*Site Location:* ${customerInfo.location}`);

  lines.push(``, `Please confirm final rates & schedule a site measurement visit.`);
  return lines.join('\n');
}
