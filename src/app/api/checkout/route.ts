import { NextResponse } from "next/server";

interface CartItemPayload {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  isSubscription: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { items?: CartItemPayload[]; email?: string };
    const items = body.items || [];

    if (items.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const shipping = subtotal >= 75 ? 0 : 8;
    const total = subtotal + shipping;
    const orderNumber = `VLR-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      orderNumber,
      subtotal,
      shipping,
      total,
      estimatedDelivery: "2–3 Business Days (Carbon-Neutral Express)",
      shopifyStorefrontReady: true,
    });
  } catch {
    return NextResponse.json({ error: "Checkout session could not be initialized." }, { status: 500 });
  }
}
