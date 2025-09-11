import prisma from "@/lib/prisma";
import authSeller from "@/middlewares/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// get dashboard data for seller
export async function GET(request) {
  try {
    // get userId from clerk
    const { userId } = getAuth(request);
    const storeId = await authSeller(userId);

    // get orders for seller
    const orders = await prisma.order.findMany({ where: { storeId } });

    // get all products
    const products = await prisma.product.findMany({ where: { storeId } });

    // get product ratings
    const ratings = await prisma.rating.findMany({
      where: { productId: { in: products.map((product) => product.id) } },
      include: { user: true, product: true },
    });

    // dashboard data
    const dashboardData = {
      ratings,
      totalOrders: orders.length,
      totalEarnings: Math.round(
        orders.reduce((acc, order) => acc + order.total, 0)
      ),
      totalProducts: products.length,
    };

    return NextResponse.json({ dashboardData });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
