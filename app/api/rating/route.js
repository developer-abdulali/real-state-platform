import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// add rating
export async function POST(request) {
  try {
    const { userId } = getAuth(request);
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { orderId, productId, review, rating } = await request.json();

    const order = await prisma.order.findFirst({
      where: { id: orderId, userId },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found!" }, { status: 404 });
    }

    const isAlreadyRated = await prisma.rating.findFirst({
      where: { productId, orderId },
    });

    if (isAlreadyRated) {
      return NextResponse.json(
        { error: "Product already rated!" },
        { status: 400 }
      );
    }

    const res = await prisma.rating.create({
      data: { userId, productId, rating, review, orderId },
    });

    return NextResponse.json({
      message: "Rating added successfully",
      rating: res,
    });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

// get all ratings
export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ratings = await prisma.rating.findMany({ where: { userId } });

    return NextResponse.json({ ratings });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
