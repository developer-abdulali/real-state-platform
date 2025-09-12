import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// toggle stock of a product
export async function GET(request) {
  try {
    let products = await prisma.product.findMany({
      where: { inStock: true },
      include: {
        rating: {
          select: {
            createdAt: true,
            rating: true,
            review: true,
            user: { select: { name: true, image: true } },
          },
        },
        store: true,
      },
      orderBy: { createdAt: "desc" },
    });

    // remove products from in active store
    products = products.filter((product) => product.store.isActive);

    return NextResponse.json({ products });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
