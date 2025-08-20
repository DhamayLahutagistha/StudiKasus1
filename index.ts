// file: orders.ts

// Definisi interface Order
interface Order {
  id: number;
  customer: string;
  menu: string;
  qty: number;
  price: number;
}

// Data pesanan
const orders: Order[] = [
  { id: 1, customer: "Andi", menu: "Nasi Goreng", qty: 2, price: 20000 },
  { id: 2, customer: "Budi", menu: "Mie Ayam", qty: 1, price: 15000 },
  { id: 3, customer: "Citra", menu: "Es Teh", qty: 3, price: 5000 },
  { id: 4, customer: "Andi", menu: "Es Jeruk", qty: 1, price: 8000 },
];

// 1. Hitung total harga untuk setiap pesanan (qty * price)
const ordersWithTotal = orders.map(order => ({
  ...order,
  total: order.qty * order.price
}));

console.log("Total harga setiap pesanan:");
ordersWithTotal.forEach(order => {
  console.log(`${order.customer} - ${order.menu}: Rp${order.total}`);
});

// 2. Buat array baru hanya berisi nama pelanggan dan total harga pesanannya
const customerTotals = ordersWithTotal.map(order => ({
  customer: order.customer,
  total: order.total
}));

console.log("\nArray nama pelanggan dan total harga:");
console.log(customerTotals);

// 3. Tampilkan daftar pesanan yang memiliki qty lebih dari 1
const pesananQtyLebihDari1 = orders.filter(order => order.qty > 1);

console.log("Pesanan dengan qty lebih dari 1:");
pesananQtyLebihDari1.forEach(order => {
  console.log(`${order.customer} - ${order.menu} (qty: ${order.qty})`);
});