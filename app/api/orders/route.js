import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create new order
export async function POST(request) {
  try {
    const { userId } = getAuth(request);
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { storeId, addressId, items, paymentMethod, coupon } =
      await request.json();

    // calculate total
    let total = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    if (coupon) total = total - (coupon.discount / 100) * total;

    // create order in DB
    const order = await prisma.order.create({
      data: {
        userId,
        storeId,
        addressId,
        total,
        paymentMethod,
        isPaid: paymentMethod === "COD" ? false : false, // Always false until paid
        isCouponUsed: !!coupon,
        coupon: coupon || {},
        orderItems: {
          create: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: { orderItems: true },
    });

    if (paymentMethod === "STRIPE") {
      const origin = request.headers.get("origin");

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: items.map((item) => ({
          price_data: {
            currency: "usd", // change to "pkr" if supported in your Stripe account
            product_data: {
              name: item.name,
              images: item.images,
            },
            unit_amount: Math.round(item.price * 100), // in cents
          },
          quantity: item.quantity,
        })),
        expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 minutes
        success_url: `${origin}/loading?nextUrl=orders`,
        cancel_url: `${origin}/cart`,
        metadata: { orderId: order.id, userId },
      });

      return NextResponse.json({ session });
    }

    // Only empty cart for COD orders
    await prisma.user.update({
      where: { id: userId },
      data: { cart: {} },
    });

    return NextResponse.json({ message: "Order placed successfully!", order });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: {
          include: {
            product: true, // include product details for OrderItem
          },
        },
        address: true, // include shipping address
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
