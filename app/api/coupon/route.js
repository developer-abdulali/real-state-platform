// import prisma from "@/lib/prisma";
// import { getAuth } from "@clerk/nextjs/server";
// import { NextResponse } from "next/server";

// // verify coupon code
// export async function POST(request) {
//   try {
//     const { userId } = getAuth(request);

//     if (!userId) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const { code } = await request.json();

//     // find coupon with expiration validation
//     const coupon = await prisma.coupon.findFirst({
//       where: {
//         code: code.toUpperCase(),
//         expiresAt: { gt: new Date() },
//       },
//     });

//     console.log("COUPON", coupon);

//     if (!coupon) {
//       return NextResponse.json(
//         { error: "Coupon not found or expired!" },
//         { status: 404 }
//       );
//     }

//     // new user restriction
//     if (coupon.forNewUser) {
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

//     // member restriction
//     if (coupon.forMember) {
//       const user = await prisma.user.findUnique({ where: { id: userId } });
//       if (!user?.isMember) {
//         return NextResponse.json(
//           { error: "Coupon valid for members only!" },
//           { status: 400 }
//         );
//       }
//     }

//     return NextResponse.json({ coupon });
//   } catch (error) {
//     console.log(error);
//     return NextResponse.json(
//       { error: error.message || "Something went wrong" },
//       { status: 400 }
//     );
//   }
// }

import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// verify coupon code
export async function POST(request) {
  try {
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { code } = await request.json();

    // find coupon with expiration validation
    const coupon = await prisma.coupon.findFirst({
      where: {
        code: code.toUpperCase(),
        expiresAt: { gt: new Date() },
      },
    });

    if (!coupon) {
      return NextResponse.json(
        { error: "Coupon not found or expired!" },
        { status: 404 }
      );
    }

    // new user restriction
    if (coupon.forNewUser) {
      const userOrders = await prisma.order.findMany({
        where: { userId: userId },
      });
      if (userOrders?.length > 0) {
        return NextResponse.json(
          { error: "Coupon valid for new users only!" },
          { status: 400 }
        );
      }
    }

    return NextResponse.json({ coupon });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 400 }
    );
  }
}
