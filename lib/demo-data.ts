// Demonstration data only. Phase 2 replaces this with Prisma queries.
const row = (id: string, name: string, price: number, was: number, tone: string, trending = false) => ({ id, name, price, was, tone, trending });
export const products = [
  row("p1","Linen Resort Shirt",1899,2499,"#D8C7B2"), row("p2","Pleated Midi Dress",3299,3999,"#49382E"),
  row("p3","Tailored Trousers",2799,2799,"#242321"), row("p4","Chanderi Kurta Set",3999,4999,"#EAE7E1"),
  row("p5","Leather Penny Loafers",4499,5499,"#49382E",true), row("p6","Structured Tote",3499,3499,"#D8C7B2",true),
  row("p7","Oxford Cotton Shirt",1699,2199,"#EAE7E1",true), row("p8","Straight Indigo Jeans",2299,2999,"#242321",true),
];
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
