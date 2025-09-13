// import prisma from "@/lib/prisma";
// import { getAuth } from "@clerk/nextjs/server";
// import { NextResponse } from "next/server";

// export async function POST(request) {
//   try {
//     const { userId, has } = getAuth(request);

//     if (!userId) {
//       return NextResponse.json({ error: "Not authorized!" }, { status: 401 });
//     }

//     const { addressId, items, couponCode, paymentMethod } =
//       await request.json();

//     // validation
//     if (
//       !addressId ||
//       !items ||
//       !paymentMethod ||
//       !Array.isArray(items) ||
//       items.length === 0
//     ) {
//       return NextResponse.json(
//         { error: "Missing order details!" },
//         { status: 401 }
//       );
//     }

//     let coupon = null;

//     if (couponCode) {
//       // find coupon with expiration validation
//       coupon = await prisma.coupon.findFirst({
//         where: { code: couponCode },
//       });

//       if (!coupon) {
//         return NextResponse.json(
//           { error: "Coupon not found or expired!" },
//           { status: 404 }
//         );
//       }
//     }

//     // check if coupon is applicable for new users
//     if (couponCode && coupon.forNewUser) {
//       const userOrders = await prisma.order.findMany({
//         where: { userId: userId },
//       });
//       if (userOrders?.length > 0) {
//         return NextResponse.json(
//           { error: "Coupon valid for new users only!" },
//           { status: 400 }
//         );
//       }
//     }

//     const isPlusMember = has({ plan: "plus" });

//     // check if coupon is applicable for members
//     if (couponCode && coupon.forMember) {
//       if (!isPlusMember) {
//         return NextResponse.json(
//           { error: "Coupon is valid for members only!" },
//           { status: 400 }
//         );
//       }
//     }

//     // group orders by storeId using a map
//     const ordersByStore = new Map();

//     for (const item of items) {
//       const product = await prisma.product.findUnique({
//         where: { id: item.id },
//       });
//       const storeId = product.storeId;

//       if (!ordersByStore.has(storeId)) {
//         ordersByStore.set(storeId, []);
//       }
//       ordersByStore.get(storeId).push({ ...item, price: product.price });
//     }

//     let orderIds = [];
//     let fullAmout = 0;

//     let isShippedFeedAdded = false;

//     // create order for each seller
//     for (const [storeId, sellerItems] of ordersByStore.entries()) {
//       let total = sellerItems.reduce(
//         (acc, item) => acc + item.price * item.qantity,
//         0
//       );

//       if (couponCode) total -= (total * coupon.discount) / 100;

//       if (!isPlusMember && !isShippedFeedAdded) {
//         total += 5;
//         isShippedFeedAdded = true;
//       }

//       fullAmout += parseFloat(total.toFixed(2));

//       const order = await prisma.order.create({
//         data: {
//           userId,
//           storeId,
//           addressId,
//           total: parseFloat(total.toFixed(2)),
//           paymentMethod,
//           isCouponUsed: coupon ? true : false,
//           coupon: coupon ? coupon : {},
//           orderItems: {
//             create: sellerItems.map((item) => ({
//               productId: item.id,
//               quantity: item.qantity,
//               price: item.price,
//             })),
//           },
//         },
//       });
//       orderIds.push(order.id);
//     }

//     // clear the cart
//     await prisma.user.update({
//       where: { id: userId },
//       data: { cart: {} },
//     });

//     return NextResponse.json({ message: "Order placed successfully" });
//   } catch (error) {
//     console.log(error);
//     return NextResponse.json(
//       { error: error.message || "Something went wrong" },
//       { status: 400 }
//     );
//   }
// }

// // get all orders for user
// export async function GET(request) {
//   try {
//     const { userId } = getAuth(request);

//     const orders = prisma.order.findMany({
//       where: {
//         userId,
//         OR: [
//           { paymentMethod: paymentMethod.COD },
//           { AND: [{ paymentMethod: paymentMethod.STRIPE }, { isPaid: true }] },
//         ],
//       },
//       include: {
//         orderItems: { include: { product: true } },
//         address: true,
//       },
//       orderBy: { createdAt: "desc" },
//     });

//     return NextResponse.json({ orders });
//   } catch (error) {
//     return NextResponse.json(
//       { error: error.message || "Something went wrong" },
//       { status: 400 }
//     );
//   }
// }

import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Create Order
export async function POST(request) {
  try {
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { storeId, addressId, items, paymentMethod, coupon } = body;

    if (!storeId || !addressId || !items?.length) {
      return NextResponse.json(
        { error: "Store, address, and items are required!" },
        { status: 400 }
      );
    }

    // Calculate total price
    let total = 0;
    for (const item of items) {
      total += item.price * item.quantity;
    }

    // Apply coupon if provided
    if (coupon) {
      total = total - (total * coupon.discount) / 100;
    }

    // Create Order with items
    const order = await prisma.order.create({
      data: {
        userId,
        storeId,
        addressId,
        total: parseFloat(total.toFixed(2)),
        paymentMethod,
        isCouponUsed: !!coupon,
        coupon: coupon
          ? {
              code: coupon.code,
              discount: coupon.discount,
            }
          : {},

        orderItems: {
          create: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity, // ✅ fixed typo
            price: item.price,
          })),
        },
      },
      include: {
        orderItems: true,
        store: true,
        address: true,
      },
    });

    return NextResponse.json({ order });
  } catch (error) {
    console.error("ORDER ERROR:", error);
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 400 }
    );
  }
}

// Get all orders of logged-in user
export async function GET(request) {
  try {
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        store: true,
        address: true,
      },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("FETCH ORDERS ERROR:", error);
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 400 }
    );
  }
}
