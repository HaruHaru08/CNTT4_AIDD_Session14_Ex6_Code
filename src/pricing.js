// Tính tiền đơn giặt và dòng hóa đơn in ở quầy.
// Viết từ 2024, sửa nhiều lần theo bảng giá dán ở quầy. Chưa có test.
// d = { service, kg, item_count, rush, member }
const { vnd } = require('./utils/money');

const KG_SERVICES = {
  wash_dry: { label: 'Giặt sấy', minKg: 3, unitPrice: 15000, rushPercent: 50 },
  wash_iron: { label: 'Giặt ủi', minKg: 3, unitPrice: 25000, rushPercent: 50 },
  iron: { label: 'Ủi', minKg: 2, unitPrice: 12000, rushPercent: 30 },
};

function billableKg(rawKg, minKg) {
  let kg = rawKg;
  if (kg < minKg) kg = minKg;
  return Math.ceil(kg * 2) / 2;
}

function calculatePrice(d) {
  if (Object.hasOwn(KG_SERVICES, d.service)) {
    const service = KG_SERVICES[d.service];
    const kg = billableKg(d.kg, service.minKg);
    let total = kg * service.unitPrice;
    if (d.member && kg > 5) total = total - total * 10 / 100;
    if (d.rush) total = total + total * service.rushPercent / 100;
    return Math.round(total / 1000) * 1000;
  }
  if (d.service === 'dry_clean') {
    let itemCount = d.item_count;
    if (!itemCount) itemCount = 0;
    let total = itemCount * 60000;
    if (d.member && itemCount > 5) total = total - total * 10 / 100;
    if (d.rush) total = total + total * 50 / 100;
    return Math.round(total / 1000) * 1000;
  }
  return -1;
}

function invoiceLine(d) {
  if (Object.hasOwn(KG_SERVICES, d.service)) {
    const service = KG_SERVICES[d.service];
    const kg = billableKg(d.kg, service.minKg);
    let line = service.label + ' ' + String(kg).replace('.', ',') + ' kg x ' + vnd(service.unitPrice);
    if (d.member && kg > 5) line += ', thành viên -10%';
    if (d.rush) line += ', gấp +' + service.rushPercent + '%';
    return line + ' = ' + vnd(calculatePrice(d));
  }
  if (d.service === 'dry_clean') {
    let itemCount = d.item_count;
    if (!itemCount) itemCount = 0;
    let line = 'Giặt khô ' + itemCount + ' món x ' + vnd(60000);
    if (d.member && itemCount > 5) line += ', thành viên -10%';
    if (d.rush) line += ', gấp +50%';
    return line + ' = ' + vnd(calculatePrice(d));
  }
  return 'Dịch vụ không rõ: ' + d.service;
}

module.exports = { calculatePrice, invoiceLine };
