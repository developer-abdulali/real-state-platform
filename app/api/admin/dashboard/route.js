import prisma from "@/lib/prisma";
import authAdmin from "@/middlewares/authAdmin";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// get dashboard data for admin
export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    const isAdmin = await authAdmin(userId);

    if (!isAdmin) {
      return NextResponse.json(
        { error: "Invalid credentials!" },
        { status: 401 }
      );
    }

    // get total orders
    const orders = await prisma.order.count();

    // get total users
    const totalUsers = await prisma.user.count();

    // get total approved stores
    const stores = await prisma.store.count();

    // get all orders include only createdAt and total & calculate total ravenue
    const allOrders = await prisma.order.findMany({
      select: { createdAt: true, total: true },
    });

    let totalRevenue = 0;
    allOrders.forEach((order) => {
      totalRevenue += order.total;
    });

    const revenue = totalRevenue.toFixed(2);

    // get total products
    const products = await prisma.product.count();

    // creating dashboard data
    const dashboardData = {
      orders,
      stores,
      products,
      users: totalUsers,
      revenue,
      allOrders,
    };

    return NextResponse.json({ dashboardData });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
